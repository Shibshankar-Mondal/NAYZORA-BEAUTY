/**
 * NAYZORA BEAUTY — Admin Dashboard KPIs & Pure HTML/CSS/JS Charts
 */
(function (window, document) {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    if (document.body.getAttribute('data-admin-page') !== 'dashboard') return;
    var Admin = window.NayzoraAdmin;
    var Storage = window.NayzoraStorage;
    var Logic = window.NayzoraLogic;

    if (!Admin.renderAdminShell('admin-dashboard.html', 'Dashboard Overview', '<a href="admin-add-product.html" class="btn btn-primary btn-sm">+ Add Product</a>')) return;

    var orders = Storage.getData(Storage.KEYS.ORDERS, []);
    var products = Storage.getData(Storage.KEYS.PRODUCTS, []);
    var users = Storage.getData(Storage.KEYS.USERS, []);
    var metrics = Logic.calculateDashboardMetrics(orders, products, users);

    // 1. KPI Cards
    var kpiEl = document.getElementById('dashboardKpis');
    if (kpiEl) {
      kpiEl.innerHTML =
        '<div class="kpi-card"><div class="kpi-label">Total Revenue</div><div class="kpi-value">' + Admin.formatMoney(metrics.totalRevenue) + '</div><div class="kpi-sub">' + metrics.totalUnitsSold + ' units sold</div></div>' +
        '<div class="kpi-card"><div class="kpi-label">Total Orders</div><div class="kpi-value">' + metrics.totalOrders + '</div><div class="kpi-sub">' + metrics.pendingOrders + ' active / pending</div></div>' +
        '<div class="kpi-card"><div class="kpi-label">Total Products</div><div class="kpi-value">' + metrics.totalProducts + '</div><div class="kpi-sub">Active beauty catalog</div></div>' +
        '<div class="kpi-card"><div class="kpi-label">Total Customers</div><div class="kpi-value">' + metrics.totalCustomers + '</div><div class="kpi-sub">Registered &amp; guest buyers</div></div>' +
        '<div class="kpi-card"><div class="kpi-label">Pending Orders</div><div class="kpi-value">' + metrics.pendingOrders + '</div><div class="kpi-sub">Awaiting fulfillment</div></div>' +
        '<div class="kpi-card"><div class="kpi-label">Low Stock Alerts</div><div class="kpi-value" style="color:' + (metrics.lowStockProducts > 0 ? 'var(--warning)' : 'var(--success)') + '">' + metrics.lowStockProducts + '</div><div class="kpi-sub">Threshold ≤ 10 units</div></div>';
    }

    // 2. Pure HTML/CSS/JS Sales Overview Bar Chart (Revenue by Category)
    var salesChartEl = document.getElementById('salesOverviewChart');
    if (salesChartEl) {
      var catRevenue = {};
      Storage.getData(Storage.KEYS.CATEGORIES, []).forEach(function (c) { catRevenue[c.name] = 0; });
      orders.filter(function (o) { return o.status !== 'Cancelled'; }).forEach(function (o) {
        (o.items || []).forEach(function (it) {
          var p = products.find(function (pr) { return pr.id === it.productId; });
          var cat = p ? p.category : 'Skincare';
          catRevenue[cat] = (catRevenue[cat] || 0) + (Number(it.lineTotal) || 0);
        });
      });

      var entries = Object.keys(catRevenue).map(function (k) { return { label: k, value: catRevenue[k] }; });
      var maxVal = Math.max.apply(null, entries.map(function (e) { return e.value; }).concat([1000]));

      salesChartEl.innerHTML =
        '<div class="chart-bars">' +
          entries.map(function (e) {
            var isZero = e.value <= 0;
            var pct = isZero ? 3 : Math.max(10, Math.round((e.value / maxVal) * 100));
            var barStyle = isZero
              ? 'height:4px;background:var(--nude-beige)'
              : 'height:' + pct + '%';
            return (
              '<div class="chart-col">' +
                '<div class="chart-bar-value">' + Admin.formatMoney(e.value) + '</div>' +
                '<div class="chart-bar" style="' + barStyle + '" title="' + Admin.esc(e.label) + ': ' + Admin.formatMoney(e.value) + '"></div>' +
                '<div class="chart-bar-label">' + Admin.esc(e.label) + '</div>' +
              '</div>'
            );
          }).join('') +
        '</div>';
    }

    // 3. Order Status Overview (Pure HTML/CSS Horizontal Bars)
    var statusEl = document.getElementById('orderStatusOverview');
    if (statusEl) {
      var totalOrd = Math.max(1, orders.length);
      statusEl.innerHTML = '<div class="h-bar-list">' + Logic.ORDER_STATUSES.map(function (st) {
        var count = metrics.statusBreakdown[st] || 0;
        var pct = Math.round((count / totalOrd) * 100);
        var colorCls = st === 'Delivered' ? 'gold' : (st === 'Cancelled' ? 'rose' : '');
        return (
          '<div class="h-bar-row">' +
            '<div class="h-bar-head"><span>' + Admin.esc(st) + '</span><strong class="tabular-nums">' + count + ' (' + pct + '%)</strong></div>' +
            '<div class="h-bar-track"><div class="h-bar-fill ' + colorCls + '" style="width:' + pct + '%"></div></div>' +
          '</div>'
        );
      }).join('') + '</div>';
    }

    // 4. Recent Orders Table
    var recentEl = document.getElementById('recentOrdersTable');
    if (recentEl) {
      if (orders.length === 0) {
        recentEl.innerHTML = '<p style="color:var(--espresso-muted)">No orders recorded yet.</p>';
      } else {
        recentEl.innerHTML =
          '<table class="admin-table"><thead><tr><th>Order ID</th><th>Customer</th><th>Total</th><th>Status</th></tr></thead><tbody>' +
          orders.slice(0, 5).map(function (o) {
            var cls = 'status-' + o.status.toLowerCase().replace(/\s+/g, '-');
            return (
              '<tr>' +
                '<td class="tabular-nums"><strong>' + Admin.esc(o.id) + '</strong></td>' +
                '<td>' + Admin.esc(o.customer.name) + '</td>' +
                '<td class="tabular-nums">' + Admin.formatMoney(o.total) + '</td>' +
                '<td><span class="status-label ' + cls + '">' + Admin.esc(o.status) + '</span></td>' +
              '</tr>'
            );
          }).join('') +
          '</tbody></table>';
      }
    }

    // 5. Top Selling Products
    var topEl = document.getElementById('topSellingProducts');
    if (topEl) {
      var soldMap = {};
      orders.filter(function (o) { return o.status !== 'Cancelled'; }).forEach(function (o) {
        (o.items || []).forEach(function (it) {
          soldMap[it.productId] = (soldMap[it.productId] || 0) + (Number(it.quantity) || 0);
        });
      });
      var ranked = products.slice().sort(function (a, b) {
        return (soldMap[b.id] || 0) - (soldMap[a.id] || 0) || (b.reviewCount || 0) - (a.reviewCount || 0);
      }).slice(0, 5);

      topEl.innerHTML =
        '<table class="admin-table"><thead><tr><th>Product</th><th>Price</th><th>Sold</th></tr></thead><tbody>' +
        ranked.map(function (p) {
          return (
            '<tr>' +
              '<td><div class="table-product-cell"><img class="table-thumb" src="' + Admin.esc(p.image) + '" alt="' + Admin.esc(p.name) + '" onerror="window.NayzoraAdmin.handleImgError(this)"><span>' + Admin.esc(p.name) + '</span></div></td>' +
              '<td class="tabular-nums">' + Admin.formatMoney(p.price) + '</td>' +
              '<td class="tabular-nums"><strong>' + (soldMap[p.id] || 0) + '</strong></td>' +
            '</tr>'
          );
        }).join('') +
        '</tbody></table>';
    }

    // 6. Low Stock Alerts
    var lowEl = document.getElementById('lowStockAlerts');
    if (lowEl) {
      var lowList = products.filter(function (p) { return Number(p.stock) <= Logic.LOW_STOCK_THRESHOLD; });
      if (lowList.length === 0) {
        lowEl.innerHTML = '<p style="color:var(--success)">All products are healthy and above the 10-unit threshold.</p>';
      } else {
        lowEl.innerHTML =
          '<table class="admin-table"><thead><tr><th>Product</th><th>SKU</th><th>Stock</th><th>Status</th><th>Action</th></tr></thead><tbody>' +
          lowList.map(function (p) {
            var st = Logic.getInventoryStatus(p.stock);
            var cls = 'status-' + st.toLowerCase().replace(/\s+/g, '-');
            return (
              '<tr>' +
                '<td><strong>' + Admin.esc(p.name) + '</strong></td>' +
                '<td class="tabular-nums">' + Admin.esc(p.sku || p.id) + '</td>' +
                '<td class="tabular-nums">' + p.stock + '</td>' +
                '<td><span class="status-label ' + cls + '">' + st + '</span></td>' +
                '<td><a href="admin-inventory.html" class="btn btn-outline btn-sm">Restock</a></td>' +
              '</tr>'
            );
          }).join('') +
          '</tbody></table>';
      }
    }
  });
})(window, document);
