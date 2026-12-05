/**
 * NAYZORA BEAUTY — Admin Sales, Customer & Inventory Analytics Reports (Pure JS)
 */
(function (window, document) {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    if (document.body.getAttribute('data-admin-page') !== 'reports') return;
    var Admin = window.NayzoraAdmin;
    var Storage = window.NayzoraStorage;
    var Logic = window.NayzoraLogic;

    if (!Admin.renderAdminShell('admin-reports.html', 'Business Reports & Analytics')) return;

    var orders = Storage.getData(Storage.KEYS.ORDERS, []);
    var products = Storage.getData(Storage.KEYS.PRODUCTS, []);
    var users = Storage.getData(Storage.KEYS.USERS, []);
    var validOrders = orders.filter(function (o) { return o.status !== 'Cancelled'; });
    var metrics = Logic.calculateDashboardMetrics(orders, products, users);
    var avgOrderValue = validOrders.length ? Math.round(metrics.totalRevenue / validOrders.length) : 0;

    // 1. Report KPIs
    var kpiEl = document.getElementById('reportsKpiGrid');
    if (kpiEl) {
      kpiEl.innerHTML =
        '<div class="kpi-card"><div class="kpi-label">Total Revenue</div><div class="kpi-value">' + Admin.formatMoney(metrics.totalRevenue) + '</div><div class="kpi-sub">Excludes cancelled orders</div></div>' +
        '<div class="kpi-card"><div class="kpi-label">Average Order Value</div><div class="kpi-value">' + Admin.formatMoney(avgOrderValue) + '</div><div class="kpi-sub">Across ' + validOrders.length + ' completed/active orders</div></div>' +
        '<div class="kpi-card"><div class="kpi-label">Products Sold</div><div class="kpi-value">' + metrics.totalUnitsSold + '</div><div class="kpi-sub">Total units fulfilled</div></div>';
    }

    // 2. Monthly Sales Bar Chart (Pure HTML/CSS/JS)
    var monthlyEl = document.getElementById('monthlySalesChart');
    if (monthlyEl) {
      var monthNames = ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
      var monthTotals = { Jul: 0, Aug: 0, Sep: 0, Oct: 0, Nov: 0, Dec: 0 };
      validOrders.forEach(function (o) {
        var d = new Date(o.createdAt);
        var label = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][d.getMonth()];
        if (monthTotals[label] !== undefined) {
          monthTotals[label] += Number(o.total) || 0;
        }
      });
      var maxM = Math.max.apply(null, monthNames.map(function (m) { return monthTotals[m]; }).concat([1000]));
      monthlyEl.innerHTML = '<div class="chart-bars">' + monthNames.map(function (m) {
        var v = monthTotals[m];
        var pct = Math.max(6, Math.round((v / maxM) * 100));
        return (
          '<div class="chart-col">' +
            '<div class="chart-bar-value">' + Admin.formatMoney(v) + '</div>' +
            '<div class="chart-bar" style="height:' + pct + '%"></div>' +
            '<div class="chart-bar-label">' + m + '</div>' +
          '</div>'
        );
      }).join('') + '</div>';
    }

    // 3. Best Sellers Revenue Table
    var bestEl = document.getElementById('bestSellersReport');
    if (bestEl) {
      var agg = {};
      validOrders.forEach(function (o) {
        (o.items || []).forEach(function (it) {
          if (!agg[it.productId]) agg[it.productId] = { name: it.name, qty: 0, revenue: 0 };
          agg[it.productId].qty += Number(it.quantity) || 0;
          agg[it.productId].revenue += Number(it.lineTotal) || 0;
        });
      });
      var rows = Object.keys(agg).map(function (k) { return agg[k]; }).sort(function (a, b) { return b.revenue - a.revenue; });
      if (rows.length === 0) {
        bestEl.innerHTML = '<p style="color:var(--espresso-muted)">No sales recorded yet.</p>';
      } else {
        bestEl.innerHTML =
          '<table class="admin-table"><thead><tr><th>Product</th><th>Units Sold</th><th>Revenue</th></tr></thead><tbody>' +
          rows.map(function (r) {
            return '<tr><td><strong>' + Admin.esc(r.name) + '</strong></td><td class="tabular-nums">' + r.qty + '</td><td class="tabular-nums"><strong>' + Admin.formatMoney(r.revenue) + '</strong></td></tr>';
          }).join('') +
          '</tbody></table>';
      }
    }

    // 4. Inventory Valuation & Health Report
    var invEl = document.getElementById('inventoryReportBox');
    if (invEl) {
      var totalStockUnits = products.reduce(function (s, p) { return s + (Number(p.stock) || 0); }, 0);
      var totalStockValue = products.reduce(function (s, p) { return s + ((Number(p.stock) || 0) * (Number(p.price) || 0)); }, 0);
      var repeatCustomers = users.filter(function (u) {
        return orders.filter(function (o) { return o.userId === u.id || (o.customer && o.customer.email.toLowerCase() === u.email.toLowerCase()); }).length > 1;
      }).length;

      invEl.innerHTML =
        '<div class="h-bar-list">' +
          '<div class="h-bar-row"><div class="h-bar-head"><span>Total Inventory Units</span><strong class="tabular-nums">' + totalStockUnits + ' units</strong></div></div>' +
          '<div class="h-bar-row"><div class="h-bar-head"><span>Catalog Retail Value</span><strong class="tabular-nums">' + Admin.formatMoney(totalStockValue) + '</strong></div></div>' +
          '<div class="h-bar-row"><div class="h-bar-head"><span>Registered Customers</span><strong class="tabular-nums">' + users.length + '</strong></div></div>' +
          '<div class="h-bar-row"><div class="h-bar-head"><span>Repeat Customers</span><strong class="tabular-nums">' + repeatCustomers + '</strong></div></div>' +
          '<div class="h-bar-row"><div class="h-bar-head"><span>Low / Out of Stock SKUs</span><strong class="tabular-nums">' + metrics.lowStockProducts + '</strong></div></div>' +
        '</div>';
    }
  });
})(window, document);
