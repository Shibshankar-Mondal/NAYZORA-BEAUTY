/**
 * NAYZORA BEAUTY — Admin Product CRUD Management (admin-products.html & admin-add-product.html)
 */
(function (window, document) {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    var page = document.body.getAttribute('data-admin-page');
    var Admin = window.NayzoraAdmin;
    var Storage = window.NayzoraStorage;
    var Logic = window.NayzoraLogic;

    if (page === 'products') {
      if (!Admin.renderAdminShell('admin-products.html', 'Product Management', '<a href="admin-add-product.html" class="btn btn-primary btn-sm">+ Add Product</a>')) return;

      var searchEl = document.getElementById('adminProdSearch');
      var catFilterEl = document.getElementById('adminProdCatFilter');
      var statusFilterEl = document.getElementById('adminProdStatusFilter');
      var tbody = document.getElementById('adminProductsBody');

      var categories = Storage.getData(Storage.KEYS.CATEGORIES, []);
      if (catFilterEl) {
        catFilterEl.innerHTML = '<option value="All">All Categories</option>' +
          categories.map(function (c) { return '<option value="' + Admin.esc(c.name) + '">' + Admin.esc(c.name) + '</option>'; }).join('');
      }

      function renderTable() {
        var products = Storage.getData(Storage.KEYS.PRODUCTS, []);
        var q = (searchEl ? searchEl.value : '').trim().toLowerCase();
        var cat = catFilterEl ? catFilterEl.value : 'All';
        var st = statusFilterEl ? statusFilterEl.value : 'All';

        var list = products.filter(function (p) {
          if (cat !== 'All' && p.category !== cat) return false;
          if (st !== 'All' && (p.status || 'Active') !== st) return false;
          if (q && (p.name + ' ' + p.brand + ' ' + (p.sku || '')).toLowerCase().indexOf(q) === -1) return false;
          return true;
        });

        if (list.length === 0) {
          tbody.innerHTML = '<tr><td colspan="7" style="text-align:center;padding:32px;color:var(--espresso-muted)">No products found matching your criteria.</td></tr>';
          return;
        }

        tbody.innerHTML = list.map(function (p) {
          var isActive = (p.status || 'Active') === 'Active';
          var invStatus = Logic.getInventoryStatus(p.stock);
          return (
            '<tr>' +
              '<td>' +
                '<div class="table-product-cell">' +
                  '<img class="table-thumb" src="' + Admin.esc(p.image) + '" alt="' + Admin.esc(p.name) + '" onerror="window.NayzoraAdmin.handleImgError(this)">' +
                  '<div><strong>' + Admin.esc(p.name) + '</strong><div style="font-size:0.76rem;color:var(--espresso-muted)">' + Admin.esc(p.brand) + ' · ' + Admin.esc(p.sku || p.id) + '</div></div>' +
                '</div>' +
              '</td>' +
              '<td>' + Admin.esc(p.category) + '</td>' +
              '<td class="tabular-nums">' + Admin.formatMoney(p.price) + (p.originalPrice > p.price ? '<div style="font-size:0.74rem;color:var(--espresso-muted);text-decoration:line-through">' + Admin.formatMoney(p.originalPrice) + '</div>' : '') + '</td>' +
              '<td class="tabular-nums">' + p.stock + ' <span style="font-size:0.75rem" class="status-' + invStatus.toLowerCase().replace(/\s+/g, '-') + '">(' + invStatus + ')</span></td>' +
              '<td>' +
                '<div style="display:flex;gap:6px;flex-wrap:wrap">' +
                  '<button type="button" class="btn btn-sm ' + (p.featured ? 'btn-gold' : 'btn-outline') + '" data-toggle-flag="featured" data-id="' + Admin.esc(p.id) + '">Featured</button>' +
                  '<button type="button" class="btn btn-sm ' + (p.bestSeller ? 'btn-primary' : 'btn-outline') + '" data-toggle-flag="bestSeller" data-id="' + Admin.esc(p.id) + '">Best Seller</button>' +
                '</div>' +
              '</td>' +
              '<td><span class="status-label ' + (isActive ? 'status-active' : 'status-inactive') + '">' + (isActive ? 'Active' : 'Inactive') + '</span></td>' +
              '<td>' +
                '<div class="table-actions">' +
                  '<a href="admin-add-product.html?id=' + encodeURIComponent(p.id) + '" class="btn btn-outline btn-sm">Edit</a>' +
                  '<button type="button" class="btn btn-outline btn-sm" data-toggle-status="' + Admin.esc(p.id) + '">' + (isActive ? 'Deactivate' : 'Activate') + '</button>' +
                  '<button type="button" class="btn btn-ghost btn-sm" style="color:var(--danger)" data-delete-prod="' + Admin.esc(p.id) + '">Delete</button>' +
                '</div>' +
              '</td>' +
            '</tr>'
          );
        }).join('');
      }

      tbody.addEventListener('click', function (e) {
        var flagBtn = e.target.closest('[data-toggle-flag]');
        if (flagBtn) {
          var id = flagBtn.getAttribute('data-id');
          var flag = flagBtn.getAttribute('data-toggle-flag');
          var products = Storage.getData(Storage.KEYS.PRODUCTS, []);
          products = products.map(function (p) {
            if (p.id === id) p[flag] = !p[flag];
            return p;
          });
          Storage.saveData(Storage.KEYS.PRODUCTS, products);
          Admin.showToast('Updated product showcase flag.');
          renderTable();
          return;
        }
        var statusBtn = e.target.closest('[data-toggle-status]');
        if (statusBtn) {
          var sid = statusBtn.getAttribute('data-toggle-status');
          var prods = Storage.getData(Storage.KEYS.PRODUCTS, []);
          prods = prods.map(function (p) {
            if (p.id === sid) p.status = (p.status === 'Inactive' ? 'Active' : 'Inactive');
            return p;
          });
          Storage.saveData(Storage.KEYS.PRODUCTS, prods);
          Admin.showToast('Product status updated.');
          renderTable();
          return;
        }
        var delBtn = e.target.closest('[data-delete-prod]');
        if (delBtn) {
          var did = delBtn.getAttribute('data-delete-prod');
          var updated = Storage.getData(Storage.KEYS.PRODUCTS, []).filter(function (p) { return p.id !== did; });
          Storage.saveData(Storage.KEYS.PRODUCTS, updated);
          Admin.showToast('Product removed from catalog.');
          renderTable();
        }
      });

      if (searchEl) searchEl.addEventListener('input', renderTable);
      if (catFilterEl) catFilterEl.addEventListener('change', renderTable);
      if (statusFilterEl) statusFilterEl.addEventListener('change', renderTable);
      renderTable();
    }

    if (page === 'add-product') {
      var params = new URLSearchParams(window.location.search);
      var editId = params.get('id');
      var products = Storage.getData(Storage.KEYS.PRODUCTS, []);
      var existing = editId ? products.find(function (p) { return p.id === editId; }) : null;

      if (!Admin.renderAdminShell('admin-add-product.html', existing ? 'Edit Product' : 'Add New Product', '<a href="admin-products.html" class="btn btn-outline btn-sm">← All Products</a>')) return;

      var catSelect = document.getElementById('prodCategory');
      var categories = Storage.getData(Storage.KEYS.CATEGORIES, []);
      if (catSelect) {
        catSelect.innerHTML = categories.map(function (c) {
          return '<option value="' + Admin.esc(c.name) + '">' + Admin.esc(c.name) + '</option>';
        }).join('');
      }

      if (existing) {
        document.getElementById('prodName').value = existing.name || '';
        document.getElementById('prodBrand').value = existing.brand || '';
        document.getElementById('prodCategory').value = existing.category || 'Skincare';
        document.getElementById('prodSubcategory').value = existing.subcategory || '';
        document.getElementById('prodPrice').value = existing.price || 0;
        document.getElementById('prodOriginalPrice').value = existing.originalPrice || existing.price || 0;
        document.getElementById('prodStock').value = existing.stock || 0;
        document.getElementById('prodSize').value = existing.size || '';
        document.getElementById('prodImage').value = existing.image || '';
        var qualityEl = document.getElementById('prodQualityGrade');
        if (qualityEl) qualityEl.value = existing.qualityGrade || 'Botanical Reserve';
        document.getElementById('prodDescription').value = existing.description || '';
        document.getElementById('prodIngredients').value = existing.ingredients || '';
        document.getElementById('prodBenefits').value = Array.isArray(existing.benefits) ? existing.benefits.join('\n') : '';
        document.getElementById('prodUsage').value = existing.usage || '';
        document.getElementById('prodStatus').value = existing.status || 'Active';
        document.getElementById('prodFeatured').checked = Boolean(existing.featured);
        document.getElementById('prodBestSeller').checked = Boolean(existing.bestSeller);
        document.getElementById('prodNewArrival').checked = Boolean(existing.newArrival);
        document.getElementById('saveProductSubmitBtn').textContent = 'Update Product';
      }

      document.getElementById('adminProductForm').addEventListener('submit', function (e) {
        e.preventDefault();
        var name = document.getElementById('prodName').value.trim();
        var brand = document.getElementById('prodBrand').value.trim() || 'NAYZORA Atelier';
        var category = document.getElementById('prodCategory').value;
        var subcategory = document.getElementById('prodSubcategory').value.trim();
        var price = Number(document.getElementById('prodPrice').value);
        var originalPrice = Number(document.getElementById('prodOriginalPrice').value) || price;
        var stock = parseInt(document.getElementById('prodStock').value, 10);
        var size = document.getElementById('prodSize').value.trim() || 'Standard';
        var image = document.getElementById('prodImage').value.trim() || '/src/assets/images/skincare_serum_photo_1796184487761.jpg';
        var qualityGradeEl = document.getElementById('prodQualityGrade');
        var qualityGrade = qualityGradeEl ? qualityGradeEl.value : 'Botanical Reserve';
        var description = document.getElementById('prodDescription').value.trim();
        var ingredients = document.getElementById('prodIngredients').value.trim();
        var benefitsRaw = document.getElementById('prodBenefits').value.trim();
        var usage = document.getElementById('prodUsage').value.trim();
        var status = document.getElementById('prodStatus').value;
        var fb = document.getElementById('prodFormFeedback');

        if (!name || isNaN(price) || price <= 0 || isNaN(stock) || stock < 0) {
          fb.className = 'form-feedback error';
          fb.textContent = 'Please provide a valid product name, price (> 0), and stock count.';
          return;
        }

        var benefits = benefitsRaw ? benefitsRaw.split('\n').map(function (s) { return s.trim(); }).filter(Boolean) : [];
        var list = Storage.getData(Storage.KEYS.PRODUCTS, []);

        if (existing) {
          list = list.map(function (p) {
            if (p.id === existing.id) {
              return Object.assign({}, p, {
                name: name,
                brand: brand,
                category: category,
                subcategory: subcategory,
                price: price,
                originalPrice: Math.max(price, originalPrice),
                stock: stock,
                size: size,
                image: image,
                gallery: [image],
                qualityGrade: qualityGrade,
                description: description,
                ingredients: ingredients,
                benefits: benefits,
                usage: usage,
                status: status,
                featured: document.getElementById('prodFeatured').checked,
                bestSeller: document.getElementById('prodBestSeller').checked,
                newArrival: document.getElementById('prodNewArrival').checked
              });
            }
            return p;
          });
        } else {
          var newId = Storage.generateId('NZP');
          list.unshift({
            id: newId,
            qualityGrade: qualityGrade,
            sku: 'NZ-' + category.slice(0, 2).toUpperCase() + '-' + Math.floor(100 + Math.random() * 899),
            name: name,
            brand: brand,
            category: category,
            subcategory: subcategory,
            price: price,
            originalPrice: Math.max(price, originalPrice),
            image: image,
            gallery: [image],
            rating: 4.8,
            reviewCount: 0,
            stock: stock,
            size: size,
            description: description || 'Luxury beauty formulation crafted by NAYZORA BEAUTY.',
            ingredients: ingredients || 'Botanical actives and clean emollients.',
            benefits: benefits.length ? benefits : ['Dermatologically tested', 'Cruelty-free botanical formula'],
            usage: usage || 'Apply gently as part of your daily ritual.',
            keywords: [category.toLowerCase(), subcategory.toLowerCase(), brand.toLowerCase()],
            status: status,
            featured: document.getElementById('prodFeatured').checked,
            bestSeller: document.getElementById('prodBestSeller').checked,
            newArrival: document.getElementById('prodNewArrival').checked,
            createdAt: new Date().toISOString().slice(0, 10)
          });
        }

        Storage.saveData(Storage.KEYS.PRODUCTS, list);
        Admin.showToast(existing ? 'Product updated and synced to storefront.' : 'New product published to storefront.');
        setTimeout(function () { window.location.href = 'admin-products.html'; }, 500);
      });
    }
  });
})(window, document);
