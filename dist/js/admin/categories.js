/**
 * NAYZORA BEAUTY — Admin Category Management
 */
(function (window, document) {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    if (document.body.getAttribute('data-admin-page') !== 'categories') return;
    var Admin = window.NayzoraAdmin;
    var Storage = window.NayzoraStorage;

    if (!Admin.renderAdminShell('admin-categories.html', 'Category Management')) return;

    var tbody = document.getElementById('adminCategoriesBody');
    var form = document.getElementById('adminCategoryForm');
    var editIdInput = document.getElementById('catEditId');
    var submitBtn = document.getElementById('catSubmitBtn');
    var cancelBtn = document.getElementById('catCancelEditBtn');

    function renderTable() {
      var cats = Storage.getData(Storage.KEYS.CATEGORIES, []);
      var products = Storage.getData(Storage.KEYS.PRODUCTS, []);
      tbody.innerHTML = cats.map(function (c) {
        var count = products.filter(function (p) { return p.category.toLowerCase() === c.name.toLowerCase(); }).length;
        var active = c.status !== 'Inactive';
        return (
          '<tr>' +
            '<td><div class="table-product-cell"><img class="table-thumb" src="' + Admin.esc(c.image) + '" alt="' + Admin.esc(c.name) + '" onerror="window.NayzoraAdmin.handleImgError(this)"><strong>' + Admin.esc(c.name) + '</strong></div></td>' +
            '<td style="max-width:300px;color:var(--espresso-soft)">' + Admin.esc(c.description) + '</td>' +
            '<td class="tabular-nums">' + count + '</td>' +
            '<td><span class="status-label ' + (active ? 'status-active' : 'status-inactive') + '">' + (active ? 'Active' : 'Inactive') + '</span></td>' +
            '<td><div class="table-actions">' +
              '<button type="button" class="btn btn-outline btn-sm" data-edit-cat="' + Admin.esc(c.id) + '">Edit</button>' +
              '<button type="button" class="btn btn-ghost btn-sm" style="color:var(--danger)" data-del-cat="' + Admin.esc(c.id) + '">Delete</button>' +
            '</div></td>' +
          '</tr>'
        );
      }).join('');
    }

    function resetForm() {
      form.reset();
      editIdInput.value = '';
      submitBtn.textContent = 'Add Category';
      cancelBtn.style.display = 'none';
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = document.getElementById('catName').value.trim();
      var image = document.getElementById('catImage').value.trim() || '/src/assets/images/skincare_serum_photo_1796184487761.jpg';
      var desc = document.getElementById('catDesc').value.trim();
      var status = document.getElementById('catStatus').value;
      var editId = editIdInput.value;

      if (!name) {
        Admin.showToast('Category name is required.', 'error');
        return;
      }

      var cats = Storage.getData(Storage.KEYS.CATEGORIES, []);
      if (editId) {
        cats = cats.map(function (c) {
          if (c.id === editId) {
            return Object.assign({}, c, { name: name, image: image, description: desc, status: status });
          }
          return c;
        });
        Admin.showToast('Category updated.');
      } else {
        cats.push({
          id: Storage.generateId('CAT'),
          name: name,
          slug: name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
          page: 'shop.html?category=' + encodeURIComponent(name),
          image: image,
          description: desc || 'Curated ' + name + ' rituals from NAYZORA BEAUTY.',
          status: status
        });
        Admin.showToast('Category added and live on storefront.');
      }

      Storage.saveData(Storage.KEYS.CATEGORIES, cats);
      resetForm();
      renderTable();
    });

    cancelBtn.addEventListener('click', resetForm);

    tbody.addEventListener('click', function (e) {
      var editBtn = e.target.closest('[data-edit-cat]');
      if (editBtn) {
        var cid = editBtn.getAttribute('data-edit-cat');
        var c = Storage.getData(Storage.KEYS.CATEGORIES, []).find(function (item) { return item.id === cid; });
        if (!c) return;
        editIdInput.value = c.id;
        document.getElementById('catName').value = c.name;
        document.getElementById('catImage').value = c.image;
        document.getElementById('catDesc').value = c.description;
        document.getElementById('catStatus').value = c.status || 'Active';
        submitBtn.textContent = 'Save Changes';
        cancelBtn.style.display = 'inline-flex';
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      var delBtn = e.target.closest('[data-del-cat]');
      if (delBtn) {
        var did = delBtn.getAttribute('data-del-cat');
        var updated = Storage.getData(Storage.KEYS.CATEGORIES, []).filter(function (c) { return c.id !== did; });
        Storage.saveData(Storage.KEYS.CATEGORIES, updated);
        Admin.showToast('Category deleted.');
        renderTable();
      }
    });

    renderTable();
  });
})(window, document);
