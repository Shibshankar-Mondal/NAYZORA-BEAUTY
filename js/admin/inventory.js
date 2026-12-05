/**
 * NAYZORA BEAUTY — Admin Inventory & Stock Management
 */
(function (window, document) {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    if (document.body.getAttribute('data-admin-page') !== 'inventory') return;
    var Admin = window.NayzoraAdmin;
    var Storage = window.NayzoraStorage;
    var Logic = window.NayzoraLogic;

    if (!Admin.renderAdminShell('admin-inventory.html', 'Inventory Management')) return;

    var tbody = document.getElementById('adminInventoryBody');
    var filterEl = document.getElementById('invStatusFilter');
    var searchEl = document.getElementById('invSearch');
    var summaryEl = document.getElementById('inventorySummaryKpis');

    function render() {
      var products = Storage.getData(Storage.KEYS.PRODUCTS, []);
      var inStock = products.filter(function (p) { return p.stock > Logic.LOW_STOCK_THRESHOLD; }).length;
      var lowStock = products.filter(function (p) { return p.stock > 0 && p.stock <= Logic.LOW_STOCK_THRESHOLD; }).length;
      var outStock = products.filter(function (p) { return p.stock <= 0; }).length;

      if (summaryEl) {
        summaryEl.innerHTML =
          '<div class="kpi-card"><div class="kpi-label">In Stock (&gt; 10)</div><div class="kpi-value" style="color:var(--success)">' + inStock + '</div></div>' +
          '<div class="kpi-card"><div class="kpi-label">Low Stock (1–10)</div><div class="kpi-value" style="color:var(--warning)">' + lowStock + '</div></div>' +
          '<div class="kpi-card"><div class="kpi-label">Out of Stock (0)</div><div class="kpi-value" style="color:var(--danger)">' + outStock + '</div></div>';
      }

      var q = (searchEl ? searchEl.value : '').trim().toLowerCase();
      var f = filterEl ? filterEl.value : 'All';

      var list = products.filter(function (p) {
        var st = Logic.getInventoryStatus(p.stock);
        if (f !== 'All' && st !== f) return false;
        if (q && (p.name + ' ' + (p.sku || p.id)).toLowerCase().indexOf(q) === -1) return false;
        return true;
      });

      tbody.innerHTML = list.map(function (p) {
        var st = Logic.getInventoryStatus(p.stock);
        var cls = 'status-' + st.toLowerCase().replace(/\s+/g, '-');
        return (
          '<tr>' +
            '<td><div class="table-product-cell"><img class="table-thumb" src="' + Admin.esc(p.image) + '" alt="' + Admin.esc(p.name) + '" onerror="window.NayzoraAdmin.handleImgError(this)"><strong>' + Admin.esc(p.name) + '</strong></div></td>' +
            '<td class="tabular-nums">' + Admin.esc(p.sku || p.id) + '</td>' +
            '<td class="tabular-nums">' + Admin.formatMoney(p.price) + '</td>' +
            '<td><span class="status-label ' + cls + '">' + st + '</span></td>' +
            '<td>' +
              '<div style="display:flex;align-items:center;gap:8px">' +
                '<input type="number" min="0" value="' + p.stock + '" class="form-control tabular-nums" style="width:90px;min-height:36px;padding:4px 8px" data-stock-input="' + Admin.esc(p.id) + '" aria-label="Stock for ' + Admin.esc(p.name) + '">' +
                '<button type="button" class="btn btn-primary btn-sm" data-save-stock="' + Admin.esc(p.id) + '">Update</button>' +
              '</div>' +
            '</td>' +
          '</tr>'
        );
      }).join('');
    }

    tbody.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-save-stock]');
      if (!btn) return;
      var pid = btn.getAttribute('data-save-stock');
      var input = tbody.querySelector('[data-stock-input="' + pid + '"]');
      var nextStock = Math.max(0, parseInt(input.value, 10) || 0);
      var products = Storage.getData(Storage.KEYS.PRODUCTS, []).map(function (p) {
        if (p.id === pid) p.stock = nextStock;
        return p;
      });
      Storage.saveData(Storage.KEYS.PRODUCTS, products);
      Admin.showToast('Inventory updated to ' + nextStock + ' units.');
      render();
    });

    if (filterEl) filterEl.addEventListener('change', render);
    if (searchEl) searchEl.addEventListener('input', render);
    render();
  });
})(window, document);
