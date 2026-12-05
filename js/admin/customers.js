/**
 * NAYZORA BEAUTY — Admin Customer Management
 */
(function (window, document) {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    if (document.body.getAttribute('data-admin-page') !== 'customers') return;
    var Admin = window.NayzoraAdmin;
    var Storage = window.NayzoraStorage;

    if (!Admin.renderAdminShell('admin-customers.html', 'Customer Directory')) return;

    var tbody = document.getElementById('adminCustomersBody');
    var searchEl = document.getElementById('adminCustomerSearch');
    var modal = document.getElementById('adminCustomerModal');
    var modalBody = document.getElementById('adminCustomerModalBody');

    function getCustomerStats(user, orders) {
      var userOrders = orders.filter(function (o) {
        return o.userId === user.id || (o.customer && o.customer.email.toLowerCase() === user.email.toLowerCase());
      });
      var spending = userOrders
        .filter(function (o) { return o.status !== 'Cancelled'; })
        .reduce(function (s, o) { return s + (Number(o.total) || 0); }, 0);
      return { orders: userOrders, spending: spending };
    }

    function renderTable() {
      var users = Storage.getData(Storage.KEYS.USERS, []);
      var orders = Storage.getData(Storage.KEYS.ORDERS, []);
      var q = (searchEl ? searchEl.value : '').trim().toLowerCase();

      var list = users.filter(function (u) {
        if (!q) return true;
        return (u.id + ' ' + u.name + ' ' + u.email + ' ' + (u.phone || '')).toLowerCase().indexOf(q) !== -1;
      });

      if (list.length === 0) {
        tbody.innerHTML = '<tr><td colspan="8" style="text-align:center;padding:32px;color:var(--espresso-muted)">No customers found.</td></tr>';
        return;
      }

      tbody.innerHTML = list.map(function (u) {
        var stats = getCustomerStats(u, orders);
        var isSeller = u.accountType === 'seller';
        var roleTag = isSeller
          ? '<span style="display:inline-block;margin-left:6px;padding:2px 7px;border-radius:4px;font-size:0.68rem;font-weight:600;text-transform:uppercase;letter-spacing:0.06em;background:var(--espresso);color:#F2DFB8">Seller</span>'
          : '<span style="display:inline-block;margin-left:6px;padding:2px 7px;border-radius:4px;font-size:0.68rem;font-weight:600;text-transform:uppercase;letter-spacing:0.06em;background:var(--nude-beige);color:var(--espresso)">Buyer</span>';
        return (
          '<tr>' +
            '<td class="tabular-nums">' + Admin.esc(u.id) + '</td>' +
            '<td><strong>' + Admin.esc(u.name) + '</strong>' + roleTag + (isSeller && u.shopName ? '<div style="font-size:0.76rem;color:var(--gold-deep)">' + Admin.esc(u.shopName) + '</div>' : '') + '</td>' +
            '<td>' + Admin.esc(u.email) + '</td>' +
            '<td class="tabular-nums">' + Admin.esc(u.phone || '—') + '</td>' +
            '<td>' + Admin.esc(u.createdAt || '—') + '</td>' +
            '<td class="tabular-nums">' + stats.orders.length + '</td>' +
            '<td class="tabular-nums"><strong>' + Admin.formatMoney(stats.spending) + '</strong></td>' +
            '<td><button type="button" class="btn btn-outline btn-sm" data-view-customer="' + Admin.esc(u.id) + '">View Profile</button></td>' +
          '</tr>'
        );
      }).join('');
    }

    tbody.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-view-customer]');
      if (!btn || !modal || !modalBody) return;
      var uid = btn.getAttribute('data-view-customer');
      var users = Storage.getData(Storage.KEYS.USERS, []);
      var orders = Storage.getData(Storage.KEYS.ORDERS, []);
      var products = Storage.getData(Storage.KEYS.PRODUCTS, []);
      var user = users.find(function (u) { return u.id === uid; });
      if (!user) return;
      var stats = getCustomerStats(user, orders);
      var isSeller = user.accountType === 'seller';
      var sellerListedCount = isSeller ? products.filter(function (p) { return p.sellerId === user.id; }).length : 0;

      modalBody.innerHTML =
        '<h2 style="font-size:1.5rem;margin-bottom:4px">' + Admin.esc(user.name) + ' <span style="font-size:0.72rem;vertical-align:middle;padding:3px 8px;border-radius:4px;text-transform:uppercase;letter-spacing:0.06em;background:' + (isSeller ? 'var(--espresso);color:#F2DFB8' : 'var(--nude-beige);color:var(--espresso)') + '">' + (isSeller ? 'Seller Account' : 'Buyer Account') + '</span></h2>' +
        '<p style="color:var(--espresso-muted);font-size:0.86rem;margin-bottom:18px">' + Admin.esc(user.email) + ' · ' + Admin.esc(user.phone || 'No phone') + (isSeller && user.shopName ? ' · Store: <strong>' + Admin.esc(user.shopName) + '</strong>' : '') + ' · Joined ' + Admin.esc(user.createdAt || 'N/A') + '</p>' +
        '<div style="display:grid;grid-template-columns:repeat(' + (isSeller ? 3 : 2) + ', 1fr);gap:12px;margin-bottom:20px">' +
          '<div style="background:var(--ivory);padding:14px;border-radius:6px"><div style="font-size:0.75rem;color:var(--espresso-muted)">TOTAL ORDERS</div><strong style="font-size:1.3rem" class="tabular-nums">' + stats.orders.length + '</strong></div>' +
          '<div style="background:var(--ivory);padding:14px;border-radius:6px"><div style="font-size:0.75rem;color:var(--espresso-muted)">TOTAL SPENDING</div><strong style="font-size:1.3rem" class="tabular-nums">' + Admin.formatMoney(stats.spending) + '</strong></div>' +
          (isSeller ? '<div style="background:var(--ivory);padding:14px;border-radius:6px"><div style="font-size:0.75rem;color:var(--espresso-muted)">PRODUCTS LISTED</div><strong style="font-size:1.3rem" class="tabular-nums">' + sellerListedCount + '</strong></div>' : '') +
        '</div>' +
        '<h3 style="font-size:1.1rem;margin-bottom:10px">Order History</h3>' +
        (stats.orders.length
          ? '<table class="admin-table"><thead><tr><th>Order ID</th><th>Date</th><th>Total</th><th>Status</th></tr></thead><tbody>' +
            stats.orders.map(function (o) {
              return '<tr><td class="tabular-nums">' + Admin.esc(o.id) + '</td><td>' + new Date(o.createdAt).toLocaleDateString('en-IN') + '</td><td class="tabular-nums">' + Admin.formatMoney(o.total) + '</td><td>' + Admin.esc(o.status) + '</td></tr>';
            }).join('') +
            '</tbody></table>'
          : '<p style="color:var(--espresso-muted)">No orders placed yet.</p>');
      modal.classList.add('open');
    });

    if (modal) {
      document.getElementById('closeAdminCustomerModal').addEventListener('click', function () { modal.classList.remove('open'); });
      modal.addEventListener('click', function (e) { if (e.target === modal) modal.classList.remove('open'); });
    }
    if (searchEl) searchEl.addEventListener('input', renderTable);
    renderTable();
  });
})(window, document);
