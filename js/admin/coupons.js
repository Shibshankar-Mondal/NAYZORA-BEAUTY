/**
 * NAYZORA BEAUTY — Admin Coupon Management
 */
(function (window, document) {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    if (document.body.getAttribute('data-admin-page') !== 'coupons') return;
    var Admin = window.NayzoraAdmin;
    var Storage = window.NayzoraStorage;

    if (!Admin.renderAdminShell('admin-coupons.html', 'Coupon Management')) return;

    var tbody = document.getElementById('adminCouponsBody');
    var form = document.getElementById('adminCouponForm');
    var editIdInput = document.getElementById('cpnEditId');
    var submitBtn = document.getElementById('cpnSubmitBtn');
    var cancelBtn = document.getElementById('cpnCancelBtn');

    function renderTable() {
      var list = Storage.getData(Storage.KEYS.COUPONS, []);
      if (list.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" style="text-align:center;padding:28px;color:var(--espresso-muted)">No coupons created yet.</td></tr>';
        return;
      }
      tbody.innerHTML = list.map(function (c) {
        var active = c.status === 'Active';
        var discText = c.discountType === 'fixed' ? Admin.formatMoney(c.discountValue) : c.discountValue + '%';
        return (
          '<tr>' +
            '<td><strong class="tabular-nums" style="letter-spacing:0.06em">' + Admin.esc(c.code) + '</strong></td>' +
            '<td class="tabular-nums">' + discText + ' (' + Admin.esc(c.discountType) + ')</td>' +
            '<td class="tabular-nums">' + Admin.formatMoney(c.minOrder || 0) + '</td>' +
            '<td class="tabular-nums">' + (c.maxDiscount ? Admin.formatMoney(c.maxDiscount) : 'No cap') + '</td>' +
            '<td class="tabular-nums">' + Admin.esc(c.expiryDate || 'No expiry') + '</td>' +
            '<td><span class="status-label ' + (active ? 'status-active' : 'status-inactive') + '">' + Admin.esc(c.status) + '</span></td>' +
            '<td><div class="table-actions">' +
              '<button type="button" class="btn btn-outline btn-sm" data-edit-cpn="' + Admin.esc(c.id) + '">Edit</button>' +
              '<button type="button" class="btn btn-outline btn-sm" data-toggle-cpn="' + Admin.esc(c.id) + '">' + (active ? 'Deactivate' : 'Activate') + '</button>' +
              '<button type="button" class="btn btn-ghost btn-sm" style="color:var(--danger)" data-del-cpn="' + Admin.esc(c.id) + '">Delete</button>' +
            '</div></td>' +
          '</tr>'
        );
      }).join('');
    }

    function resetForm() {
      form.reset();
      editIdInput.value = '';
      submitBtn.textContent = 'Create Coupon';
      cancelBtn.style.display = 'none';
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var code = document.getElementById('cpnCode').value.trim().toUpperCase();
      var discountType = document.getElementById('cpnType').value;
      var discountValue = Number(document.getElementById('cpnValue').value);
      var minOrder = Number(document.getElementById('cpnMinOrder').value) || 0;
      var maxDiscount = Number(document.getElementById('cpnMaxDiscount').value) || 0;
      var expiryDate = document.getElementById('cpnExpiry').value;
      var status = document.getElementById('cpnStatus').value;
      var editId = editIdInput.value;

      if (!code || isNaN(discountValue) || discountValue <= 0) {
        Admin.showToast('Please enter a valid coupon code and discount value.', 'error');
        return;
      }

      var list = Storage.getData(Storage.KEYS.COUPONS, []);
      if (editId) {
        list = list.map(function (c) {
          if (c.id === editId) {
            return Object.assign({}, c, {
              code: code, discountType: discountType, discountValue: discountValue,
              minOrder: minOrder, maxDiscount: maxDiscount, expiryDate: expiryDate, status: status
            });
          }
          return c;
        });
        Admin.showToast('Coupon updated.');
      } else {
        if (list.some(function (c) { return c.code.toUpperCase() === code; })) {
          Admin.showToast('Coupon code "' + code + '" already exists.', 'error');
          return;
        }
        list.unshift({
          id: Storage.generateId('CPN'),
          code: code,
          discountType: discountType,
          discountValue: discountValue,
          minOrder: minOrder,
          maxDiscount: maxDiscount,
          expiryDate: expiryDate,
          status: status
        });
        Admin.showToast('Coupon ' + code + ' created.');
      }

      Storage.saveData(Storage.KEYS.COUPONS, list);
      resetForm();
      renderTable();
    });

    cancelBtn.addEventListener('click', resetForm);

    tbody.addEventListener('click', function (e) {
      var editBtn = e.target.closest('[data-edit-cpn]');
      if (editBtn) {
        var id = editBtn.getAttribute('data-edit-cpn');
        var c = Storage.getData(Storage.KEYS.COUPONS, []).find(function (item) { return item.id === id; });
        if (!c) return;
        editIdInput.value = c.id;
        document.getElementById('cpnCode').value = c.code;
        document.getElementById('cpnType').value = c.discountType;
        document.getElementById('cpnValue').value = c.discountValue;
        document.getElementById('cpnMinOrder').value = c.minOrder || 0;
        document.getElementById('cpnMaxDiscount').value = c.maxDiscount || 0;
        document.getElementById('cpnExpiry').value = c.expiryDate || '';
        document.getElementById('cpnStatus').value = c.status;
        submitBtn.textContent = 'Save Coupon';
        cancelBtn.style.display = 'inline-flex';
        return;
      }
      var toggleBtn = e.target.closest('[data-toggle-cpn]');
      if (toggleBtn) {
        var tid = toggleBtn.getAttribute('data-toggle-cpn');
        var updated = Storage.getData(Storage.KEYS.COUPONS, []).map(function (c) {
          if (c.id === tid) c.status = c.status === 'Active' ? 'Inactive' : 'Active';
          return c;
        });
        Storage.saveData(Storage.KEYS.COUPONS, updated);
        Admin.showToast('Coupon status updated.');
        renderTable();
        return;
      }
      var delBtn = e.target.closest('[data-del-cpn]');
      if (delBtn) {
        var did = delBtn.getAttribute('data-del-cpn');
        var next = Storage.getData(Storage.KEYS.COUPONS, []).filter(function (c) { return c.id !== did; });
        Storage.saveData(Storage.KEYS.COUPONS, next);
        Admin.showToast('Coupon deleted.');
        renderTable();
      }
    });

    renderTable();
  });
})(window, document);
