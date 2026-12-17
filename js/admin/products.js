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

      var ADMIN_STUDIO_PRESETS = [
        { label: 'Skincare — 24K Botanical Radiance Serum', path: 'src/assets/images/skincare_serum_photo_1796184487761.jpg' },
        { label: 'Skincare — Centella Honey Dew Ampoule', path: 'src/assets/images/skincare_centella_ampoule_1797501688242.jpg' },
        { label: 'Skincare — Blue Sapphire Niacinamide Drops', path: 'src/assets/images/skincare_niacinamide_blue_1797501689593.jpg' },
        { label: 'Creams & Facials — Velvet Ceramide Jar', path: 'src/assets/images/skincare_moisturizer_jar_1796442174367.jpg' },
        { label: 'Creams & Facials — Bakuchiol & Saffron Night Cream', path: 'src/assets/images/skincare_bakuchiol_cream_1797521983122.jpg' },
        { label: 'Creams & Facials — 4-Step Porcelain Set', path: 'src/assets/images/skincare_white_4piece_1796530072036.jpg' },
        { label: 'Skincare — Pastel Peptide Serum Trio', path: 'src/assets/images/skincare_pastel_serums_1796530075091.jpg' },
        { label: 'Skincare — Purifying Cleanser Pump', path: 'src/assets/images/skincare_cleanser_pump_1796442172779.jpg' },
        { label: 'Skincare — Dew-Shield SPF 50+ Tube', path: 'src/assets/images/skincare_sunscreen_tube_1796442175580.jpg' },
        { label: 'Korean & Gift Sets — Seoul Glass-Skin Kit', path: 'src/assets/images/skincare_korean_set_1796442175234.jpg' },
        { label: 'Makeup — Dusty Rose Cashmere Lipstick', path: 'src/assets/images/makeup_dusty_rose_lipstick_1797501691911.jpg' },
        { label: 'Makeup — Silk Matte Lipstick', path: 'src/assets/images/makeup_lipstick_photo_1796184487870.jpg' },
        { label: 'Makeup — Cashmere Liquid Lipsticks', path: 'src/assets/images/makeup_liquid_lipsticks_1796443489477.jpg' },
        { label: 'Makeup — Burgundy Velvet Matte Lipstick Set', path: 'src/assets/images/makeup_matte_lipstick_set_1797498848840.jpg' },
        { label: 'Makeup — Rosewood Blush Compact', path: 'src/assets/images/makeup_blush_compact_1796442178828.jpg' },
        { label: 'Makeup — Champagne Silk Luminizer Highlighter', path: 'src/assets/images/makeup_champagne_highlighter_1797521984120.jpg' },
        { label: 'Makeup — Rose Quartz Silk Gel Primer', path: 'src/assets/images/makeup_rose_gel_primer_1797501688562.jpg' },
        { label: 'Makeup — Color-Correcting CC Primer Trio', path: 'src/assets/images/makeup_cc_primer_trio_1797501692001.jpg' },
        { label: 'Makeup — Golden Banana Loose Setting Powder', path: 'src/assets/images/makeup_loose_powder_jar_1797498848858.jpg' },
        { label: 'Makeup — Luminous Primer & BB Veil', path: 'src/assets/images/makeup_bb_cc_primer_1796443490570.jpg' },
        { label: 'Makeup — Bridal Trousseau Collection', path: 'src/assets/images/makeup_bridal_kit_1796443489366.jpg' },
        { label: 'Makeup — Jardin Botanique 8-Shade Palette', path: 'src/assets/images/makeup_eyeshadow_botanique_1797501694678.jpg' },
        { label: 'Makeup — Eye & Brow Couture Palette', path: 'src/assets/images/women_eye_makeup_1796414836004.jpg' },
        { label: 'Haircare — Botanical Shampoo & Mask Duo', path: 'src/assets/images/haircare_shampoo_set_1796442177064.jpg' },
        { label: 'Haircare — Keratin & Silk Peptide Hair Mask', path: 'src/assets/images/haircare_keratin_mask_1797521982862.jpg' },
        { label: 'Haircare — Rosemary & Redensyl Scalp Serum', path: 'src/assets/images/haircare_scalp_serum_1797521980205.jpg' },
        { label: 'Haircare — Argan Crown Elixir', path: 'src/assets/images/haircare_elixir_photo_1796184489600.jpg' },
        { label: 'Bath & Body — Himalayan Rose Body Polish Scrub', path: 'src/assets/images/bath_rose_scrub_1797521983416.jpg' },
        { label: 'Bath & Body — Whipped Shea Body Butter', path: 'src/assets/images/bath_body_butter_photo_1796184491091.jpg' },
        { label: 'Nail Care — Botanical Gloss Atelier', path: 'src/assets/images/women_nail_care_1796414836287.jpg' },
        { label: 'Fragrance — Damask Rose & Peony Women Perfume', path: 'src/assets/images/women_rose_perfume_1797441827959.jpg' },
        { label: 'Fragrance — Peony Cristal Oval Women Perfume', path: 'src/assets/images/perfume_peony_cristal_1797498846773.jpg' },
        { label: 'Fragrance — Ambre Doré Sculpted Flacon', path: 'src/assets/images/perfume_amber_velours_1797498846352.jpg' },
        { label: 'Fragrance — Velvet Oud & Damask Rose Extrait', path: 'src/assets/images/perfume_oud_velvet_1797521987505.jpg' },
        { label: 'Fragrance — 4-Piece Women Perfume Gift Set', path: 'src/assets/images/women_perfume_giftset_1797441829957.jpg' },
        { label: 'Fragrance — Vanilla & Jasmine Roll-On Parfum Oil', path: 'src/assets/images/women_parfum_oil_1797441828596.jpg' },
        { label: 'Fragrance — French Lavender Pillow Mist & Solid Wax', path: 'src/assets/images/perfume_mist_lavender_1797498848048.jpg' },
        { label: 'Fragrance — Santal Emerald Candle & Reed Diffuser', path: 'src/assets/images/perfume_candle_diffuser_1797498846828.jpg' },
        { label: 'Fragrance — Santal & Jasmine Eau de Parfum', path: 'src/assets/images/fragrance_parfum_photo_1796184492773.jpg' },
        { label: 'Beauty Tools — Rose Quartz & Brush Suite', path: 'src/assets/images/women_beauty_tools_1796414837847.jpg' }
      ];

      var catSelect = document.getElementById('prodCategory');
      var wbCatSelect = document.getElementById('prodWbCategory');
      var subcatListEl = document.getElementById('adminSubcatSuggestions');
      var presetSelect = document.getElementById('prodImagePreset');
      var imgInput = document.getElementById('prodImage');
      var imgFileInput = document.getElementById('prodImageFile');
      var imgPreview = document.getElementById('adminProdImgPreview');

      var categories = Storage.getData(Storage.KEYS.CATEGORIES, []);
      if (catSelect) {
        catSelect.innerHTML = categories.map(function (c) {
          return '<option value="' + Admin.esc(c.name) + '">' + Admin.esc(c.name) + '</option>';
        }).join('');
      }

      if (wbCatSelect && Logic.WB_CATEGORY_STOREFRONT_MAP) {
        wbCatSelect.innerHTML = '<option value="">Storefront Department Only</option>' +
          Object.keys(Logic.WB_CATEGORY_STOREFRONT_MAP).map(function (wbCat) {
            return '<option value="' + Admin.esc(wbCat) + '">' + Admin.esc(wbCat) + '</option>';
          }).join('');
      }

      if (presetSelect) {
        presetSelect.innerHTML = ADMIN_STUDIO_PRESETS.map(function (p) {
          return '<option value="' + Admin.esc(p.path) + '">' + Admin.esc(p.label) + '</option>';
        }).join('');
      }

      function syncAdminSubcats() {
        if (!subcatListEl || !wbCatSelect) return;
        var wbCat = wbCatSelect.value;
        var map = Logic.SUBCATEGORY_SUGGESTIONS_BY_WB_CATEGORY || {};
        var suggestions = wbCat && map[wbCat] ? map[wbCat] : (map['Creams & Facials'] || []);
        subcatListEl.innerHTML = suggestions.map(function (s) {
          return '<option value="' + Admin.esc(s) + '"></option>';
        }).join('');
      }

      if (wbCatSelect) {
        wbCatSelect.addEventListener('change', function () {
          var wbCat = wbCatSelect.value;
          if (wbCat && Logic.WB_CATEGORY_STOREFRONT_MAP && Logic.WB_CATEGORY_STOREFRONT_MAP[wbCat] && catSelect) {
            catSelect.value = Logic.WB_CATEGORY_STOREFRONT_MAP[wbCat];
          }
          syncAdminSubcats();
        });
      }

      if (presetSelect && imgInput && imgPreview) {
        presetSelect.addEventListener('change', function () {
          imgInput.value = presetSelect.value;
          imgPreview.src = presetSelect.value;
        });
      }

      if (imgInput && imgPreview) {
        imgInput.addEventListener('input', function () {
          var val = imgInput.value.trim();
          if (val) imgPreview.src = val;
        });
      }

      if (imgFileInput && imgInput && imgPreview) {
        imgFileInput.addEventListener('change', function () {
          var file = imgFileInput.files && imgFileInput.files[0];
          if (!file) return;
          var reader = new FileReader();
          reader.onload = function (ev) {
            if (ev.target && ev.target.result) {
              imgInput.value = ev.target.result;
              imgPreview.src = ev.target.result;
            }
          };
          reader.readAsDataURL(file);
        });
      }

      if (existing) {
        document.getElementById('prodName').value = existing.name || '';
        document.getElementById('prodBrand').value = existing.brand || '';
        if (wbCatSelect) wbCatSelect.value = existing.wbCategory || '';
        document.getElementById('prodCategory').value = existing.category || 'Skincare';
        document.getElementById('prodSubcategory').value = existing.subcategory || '';
        document.getElementById('prodPrice').value = existing.price || 0;
        document.getElementById('prodOriginalPrice').value = existing.originalPrice || existing.price || 0;
        document.getElementById('prodStock').value = existing.stock || 0;
        document.getElementById('prodSize').value = existing.size || '';
        var existingImg = existing.image || 'src/assets/images/skincare_serum_photo_1796184487761.jpg';
        document.getElementById('prodImage').value = existingImg;
        if (imgPreview) imgPreview.src = existingImg;
        if (presetSelect) {
          var matchPreset = ADMIN_STUDIO_PRESETS.some(function (p) { return p.path === existingImg; });
          if (matchPreset) presetSelect.value = existingImg;
        }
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

      syncAdminSubcats();

      document.getElementById('adminProductForm').addEventListener('submit', function (e) {
        e.preventDefault();
        var payload = {
          name: document.getElementById('prodName').value,
          brand: document.getElementById('prodBrand').value,
          wbCategory: wbCatSelect ? wbCatSelect.value : '',
          category: document.getElementById('prodCategory').value,
          subcategory: document.getElementById('prodSubcategory').value,
          price: document.getElementById('prodPrice').value,
          originalPrice: document.getElementById('prodOriginalPrice').value,
          stock: document.getElementById('prodStock').value,
          size: document.getElementById('prodSize').value,
          qualityGrade: document.getElementById('prodQualityGrade') ? document.getElementById('prodQualityGrade').value : 'Botanical Reserve',
          image: document.getElementById('prodImage').value,
          description: document.getElementById('prodDescription').value,
          ingredients: document.getElementById('prodIngredients').value,
          benefits: document.getElementById('prodBenefits').value,
          usage: document.getElementById('prodUsage').value,
          status: document.getElementById('prodStatus').value,
          featured: document.getElementById('prodFeatured').checked,
          bestSeller: document.getElementById('prodBestSeller').checked,
          newArrival: document.getElementById('prodNewArrival').checked
        };

        var fb = document.getElementById('prodFormFeedback');
        var validation = Logic.validateNewProductInput(payload);
        if (!validation.ok) {
          fb.className = 'form-feedback error';
          fb.textContent = validation.error;
          return;
        }

        var list = Storage.getData(Storage.KEYS.PRODUCTS, []);
        var built = Logic.buildNewProductRecord(payload, function () {
          return existing ? existing.id : Storage.generateId('NZP');
        });

        if (existing) {
          list = list.map(function (p) {
            if (p.id === existing.id) {
              return Object.assign({}, p, built, {
                id: existing.id,
                sku: existing.sku || built.sku,
                rating: existing.rating || built.rating,
                reviewCount: existing.reviewCount !== undefined ? existing.reviewCount : built.reviewCount,
                createdAt: existing.createdAt || built.createdAt,
                reviews: existing.reviews || built.reviews
              });
            }
            return p;
          });
        } else {
          list.unshift(built);
        }

        Storage.saveData(Storage.KEYS.PRODUCTS, list);
        Admin.showToast(existing ? 'Product updated and synced to storefront.' : 'New product published to storefront.');
        setTimeout(function () { window.location.href = 'admin-products.html'; }, 500);
      });
    }
  });
})(window, document);
