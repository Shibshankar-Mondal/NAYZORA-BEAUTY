/**
 * NAYZORA BEAUTY — Admin Review Moderation
 */
(function (window, document) {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    if (document.body.getAttribute('data-admin-page') !== 'reviews') return;
    var Admin = window.NayzoraAdmin;
    var Storage = window.NayzoraStorage;

    if (!Admin.renderAdminShell('admin-reviews.html', 'Review Moderation')) return;

    var tbody = document.getElementById('adminReviewsBody');
    var searchEl = document.getElementById('revSearch');
    var ratingEl = document.getElementById('revRatingFilter');

    function renderTable() {
      var reviews = Storage.getData(Storage.KEYS.REVIEWS, []);
      var products = Storage.getData(Storage.KEYS.PRODUCTS, []);
      var q = (searchEl ? searchEl.value : '').trim().toLowerCase();
      var rFilter = ratingEl ? ratingEl.value : 'All';

      var list = reviews.filter(function (r) {
        if (rFilter !== 'All' && String(r.rating) !== rFilter) return false;
        var prod = products.find(function (p) { return p.id === r.productId; });
        var hay = (r.author + ' ' + r.title + ' ' + r.comment + ' ' + (prod ? prod.name : '')).toLowerCase();
        if (q && hay.indexOf(q) === -1) return false;
        return true;
      });

      if (list.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" style="text-align:center;padding:32px;color:var(--espresso-muted)">No reviews found.</td></tr>';
        return;
      }

      tbody.innerHTML = list.map(function (r) {
        var prod = products.find(function (p) { return p.id === r.productId; });
        var isApproved = r.status === 'Approved';
        return (
          '<tr>' +
            '<td><strong>' + Admin.esc(prod ? prod.name : r.productId) + '</strong><div style="font-size:0.76rem;color:var(--espresso-muted)">' + Admin.esc(r.createdAt) + '</div></td>' +
            '<td>' + Admin.esc(r.author) + '</td>' +
            '<td class="stars">' + '★'.repeat(r.rating) + '☆'.repeat(5 - r.rating) + '</td>' +
            '<td style="max-width:300px"><strong>' + Admin.esc(r.title) + '</strong><div style="font-size:0.82rem;color:var(--espresso-soft)">' + Admin.esc(r.comment) + '</div></td>' +
            '<td><span class="status-label ' + (isApproved ? 'status-approved' : 'status-hidden') + '">' + Admin.esc(r.status) + '</span></td>' +
            '<td><div class="table-actions">' +
              '<button type="button" class="btn btn-outline btn-sm" data-toggle-rev="' + Admin.esc(r.id) + '">' + (isApproved ? 'Hide' : 'Approve') + '</button>' +
              '<button type="button" class="btn btn-ghost btn-sm" style="color:var(--danger)" data-del-rev="' + Admin.esc(r.id) + '">Delete</button>' +
            '</div></td>' +
          '</tr>'
        );
      }).join('');
    }

    tbody.addEventListener('click', function (e) {
      var toggleBtn = e.target.closest('[data-toggle-rev]');
      if (toggleBtn) {
        var tid = toggleBtn.getAttribute('data-toggle-rev');
        var updated = Storage.getData(Storage.KEYS.REVIEWS, []).map(function (r) {
          if (r.id === tid) r.status = r.status === 'Approved' ? 'Hidden' : 'Approved';
          return r;
        });
        Storage.saveData(Storage.KEYS.REVIEWS, updated);
        Admin.showToast('Review visibility updated.');
        renderTable();
        return;
      }
      var delBtn = e.target.closest('[data-del-rev]');
      if (delBtn) {
        var did = delBtn.getAttribute('data-del-rev');
        var next = Storage.getData(Storage.KEYS.REVIEWS, []).filter(function (r) { return r.id !== did; });
        Storage.saveData(Storage.KEYS.REVIEWS, next);
        Admin.showToast('Review permanently deleted.');
        renderTable();
      }
    });

    if (searchEl) searchEl.addEventListener('input', renderTable);
    if (ratingEl) ratingEl.addEventListener('change', renderTable);
    renderTable();
  });
})(window, document);
