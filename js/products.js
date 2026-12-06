/**
 * NAYZORA BEAUTY — Product Catalog, Cards, Quick View & Product Details Controller
 */
(function (window) {
  'use strict';

  var Storage = window.NayzoraStorage;
  var Logic = window.NayzoraLogic;

  function getAllProducts(includeInactive) {
    var list = Storage.getData(Storage.KEYS.PRODUCTS, []);
    if (includeInactive) return list;
    return list.filter(function (p) { return p.status !== 'Inactive'; });
  }

  function getProductById(id) {
    var list = Storage.getData(Storage.KEYS.PRODUCTS, []);
    var found = list.find(function (p) { return p.id === id; });
    if (found) return found;
    if (window.NayzoraWomensBeautyData && Array.isArray(window.NayzoraWomensBeautyData.PRODUCTS)) {
      return window.NayzoraWomensBeautyData.PRODUCTS.find(function (p) { return p.id === id; }) || null;
    }
    return null;
  }

  function ensureProductPersisted(product) {
    if (!product || !product.id) return;
    var list = Storage.getData(Storage.KEYS.PRODUCTS, []);
    if (list.some(function (p) { return p.id === product.id; })) return;
    list.push({
      id: product.id,
      sku: product.sku || product.id,
      name: product.name,
      brand: product.brand || 'NAYZORA BEAUTY',
      category: product.category || 'Makeup',
      subcategory: product.subcategory || '',
      price: Number(product.price) || 0,
      originalPrice: Number(product.originalPrice) || Number(product.price) || 0,
      image: product.image,
      gallery: Array.isArray(product.gallery) && product.gallery.length ? product.gallery : [product.image],
      rating: Number(product.rating) || 4.8,
      reviewCount: Number(product.reviewCount) || 0,
      stock: Number(product.stock) > 0 ? Number(product.stock) : 25,
      size: product.size || 'Standard',
      qualityGrade: product.qualityGrade || (Logic.getProductQualityGrade ? Logic.getProductQualityGrade(product) : 'Botanical Reserve'),
      description: product.description || '',
      ingredients: product.ingredients || '',
      benefits: Array.isArray(product.benefits) ? product.benefits : [],
      usage: product.usage || '',
      keywords: Array.isArray(product.keywords) ? product.keywords : [],
      status: 'Active',
      featured: false,
      bestSeller: false,
      newArrival: false,
      createdAt: product.createdAt || new Date().toISOString().slice(0, 10)
    });
    Storage.saveData(Storage.KEYS.PRODUCTS, list);
  }

  function getSettings() {
    return Storage.getData(Storage.KEYS.SETTINGS, Storage.DEFAULTS.SETTINGS);
  }

  function formatPrice(amount) {
    var settings = getSettings();
    return Logic.formatCurrency(amount, settings.currency || '₹');
  }

  function renderStars(rating) {
    var r = Math.round(Number(rating) || 0);
    var out = '';
    for (var i = 1; i <= 5; i++) {
      out += i <= r ? '★' : '☆';
    }
    return out;
  }

  function escapeHtml(str) {
    return String(str === null || str === undefined ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function renderColorEditionHTML(product) {
    if (!product || !product.colorName || !product.colorHex) return '';
    return (
      '<div class="product-color-edition" aria-label="Color edition ' + escapeHtml(product.colorName) + '">' +
        '<span class="color-edition-dot" style="background-color:' + escapeHtml(product.colorHex) + '" aria-hidden="true"></span>' +
        '<span class="color-edition-name">' + escapeHtml(product.colorName) + '</span>' +
      '</div>'
    );
  }

  function createProductCardHTML(product) {
    var wishlist = Storage.getData(Storage.KEYS.WISHLIST, []);
    var inWish = wishlist.indexOf(product.id) !== -1;
    var discount = Logic.getDiscountPercent(product.price, product.originalPrice);
    var outOfStock = Number(product.stock) <= 0;
    var tagText = outOfStock
      ? 'Sold Out'
      : (discount > 0 ? '-' + discount + '%' : (product.newArrival ? 'New' : (product.bestSeller ? 'Best Seller' : '')));

    var qualityGrade = Logic.getProductQualityGrade ? Logic.getProductQualityGrade(product) : (product.qualityGrade || 'Botanical Reserve');
    var qualitySlug = qualityGrade.toLowerCase().replace(/\s+/g, '-');
    var colorEditionHTML = renderColorEditionHTML(product);

    return (
      '<article class="product-card" data-product-id="' + escapeHtml(product.id) + '">' +
        '<div class="product-card-media">' +
          '<a href="product-details.html?id=' + encodeURIComponent(product.id) + '" aria-label="View ' + escapeHtml(product.name) + '">' +
            '<img src="' + escapeHtml(product.image) + '" alt="' + escapeHtml(product.name) + '" loading="lazy" referrerpolicy="no-referrer" onerror="window.NayzoraApp.handleImgError(this)">' +
          '</a>' +
          (tagText ? '<span class="product-card-tag">' + escapeHtml(tagText) + '</span>' : '') +
          '<button type="button" class="product-card-wishlist ' + (inWish ? 'active' : '') + '" data-wishlist-toggle="' + escapeHtml(product.id) + '" aria-label="' + (inWish ? 'Remove ' : 'Add ') + escapeHtml(product.name) + (inWish ? ' from wishlist' : ' to wishlist') + '">' +
            '<svg viewBox="0 0 24 24"><path d="M12 20.5s-7.5-4.6-9.5-9.1C1.1 8.3 2.9 5 6.3 5c2 0 3.5 1.1 4.4 2.4L12 9l1.3-1.6C14.2 6.1 15.7 5 17.7 5c3.4 0 5.2 3.3 3.8 6.4-2 4.5-9.5 9.1-9.5 9.1z"/></svg>' +
          '</button>' +
        '</div>' +
        '<div class="product-card-body">' +
          '<div class="product-card-meta">' +
            '<span>' + escapeHtml(product.brand) + '</span>' +
            '<span class="quality-badge quality-' + escapeHtml(qualitySlug) + '">' + escapeHtml(qualityGrade) + '</span>' +
          '</div>' +
          '<a class="product-card-title" href="product-details.html?id=' + encodeURIComponent(product.id) + '">' + escapeHtml(product.name) + '</a>' +
          colorEditionHTML +
          '<div class="product-card-rating">' +
            '<span class="stars" aria-hidden="true">' + renderStars(product.rating) + '</span>' +
            '<span class="tabular-nums">' + Number(product.rating).toFixed(1) + ' (' + (product.reviewCount || 0) + ')</span>' +
          '</div>' +
          '<div class="product-card-pricing">' +
            '<span class="price-current">' + formatPrice(product.price) + '</span>' +
            (product.originalPrice > product.price ? '<span class="price-original">' + formatPrice(product.originalPrice) + '</span>' : '') +
            (discount > 0 ? '<span class="price-save">Save ' + discount + '%</span>' : '') +
          '</div>' +
          '<div class="product-card-footer">' +
            '<button type="button" class="btn btn-primary btn-sm" data-add-cart="' + escapeHtml(product.id) + '"' + (outOfStock ? ' disabled' : '') + '>' +
              (outOfStock ? 'Out of Stock' : 'Add to Cart') +
            '</button>' +
            '<button type="button" class="btn btn-outline btn-sm" data-quick-view="' + escapeHtml(product.id) + '" aria-label="Quick view ' + escapeHtml(product.name) + '">Quick View</button>' +
          '</div>' +
        '</div>' +
      '</article>'
    );
  }

  function renderProductGrid(container, products, emptyMessage) {
    if (!container) return;
    if (!products || products.length === 0) {
      container.innerHTML =
        '<div class="empty-state" style="grid-column:1 / -1">' +
          '<h3>No beauty essentials found</h3>' +
          '<p>' + escapeHtml(emptyMessage || 'Try adjusting your filters or exploring another category.') + '</p>' +
          '<a href="shop.html" class="btn btn-primary">Explore Full Collection</a>' +
        '</div>';
      return;
    }
    container.innerHTML = products.map(createProductCardHTML).join('');
  }

  // Centralized Quick View Modal State Store
  var quickViewStore = Logic.createQuickViewStore();
  window.NayzoraQuickView = quickViewStore;

  function ensureQuickViewModal() {
    var modal = document.getElementById('nayzoraQuickViewModal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'nayzoraQuickViewModal';
      modal.className = 'modal-overlay';
      modal.setAttribute('role', 'dialog');
      modal.setAttribute('aria-modal', 'true');
      modal.setAttribute('aria-label', 'Product Quick View');
      modal.setAttribute('aria-hidden', 'true');
      modal.setAttribute('data-quick-view-open', 'false');
      modal.innerHTML =
        '<div class="modal-dialog quick-view-dialog">' +
          '<button type="button" class="modal-close" id="quickViewCloseBtn" aria-label="Close quick view">×</button>' +
          '<div class="quick-view-body"></div>' +
        '</div>';
      document.body.appendChild(modal);
    }

    if (!modal.getAttribute('data-qv-bound')) {
      modal.setAttribute('data-qv-bound', 'true');

      modal.addEventListener('click', function (e) {
        if (e.target === modal || e.target.closest('#quickViewCloseBtn')) {
          quickViewStore.close();
          return;
        }

        var state = quickViewStore.getState();
        if (!state.isOpen || !state.productId) return;
        var product = getProductById(state.productId);
        if (!product) return;

        var thumbBtn = e.target.closest('[data-qv-thumb]');
        if (thumbBtn) {
          quickViewStore.setActiveImage(parseInt(thumbBtn.getAttribute('data-qv-thumb'), 10) || 0);
          return;
        }

        if (e.target.closest('[data-qv-qty-dec]')) {
          quickViewStore.setQuantity(state.quantity - 1, product.stock);
          return;
        }

        if (e.target.closest('[data-qv-qty-inc]')) {
          quickViewStore.setQuantity(state.quantity + 1, product.stock);
          return;
        }

        var addBtn = e.target.closest('[data-qv-add-cart]');
        if (addBtn) {
          ensureProductPersisted(product);
          if (window.NayzoraCart) {
            window.NayzoraCart.addToCart(product.id, state.quantity);
          }
          addBtn.textContent = 'Added to Cart ✓';
          addBtn.classList.add('qv-added');
          window.setTimeout(function () {
            if (quickViewStore.getState().isOpen && quickViewStore.getState().productId === product.id) {
              var current = document.querySelector('#nayzoraQuickViewModal [data-qv-add-cart]');
              if (current) {
                current.textContent = 'Add to Cart';
                current.classList.remove('qv-added');
              }
            }
          }, 1400);
          return;
        }

        var wishBtn = e.target.closest('[data-qv-wish]');
        if (wishBtn) {
          ensureProductPersisted(product);
          if (window.NayzoraWishlist) {
            window.NayzoraWishlist.toggleWishlist(product.id);
          }
          renderQuickViewFromState(quickViewStore.getState());
          return;
        }

        if (e.target.closest('[data-qv-full-details]')) {
          ensureProductPersisted(product);
        }
      });
    }

    return modal;
  }

  function renderQuickViewFromState(state) {
    var modal = ensureQuickViewModal();
    var body = modal.querySelector('.quick-view-body');
    if (!body) return;

    if (!state || !state.isOpen || !state.productId) {
      modal.classList.remove('open');
      modal.setAttribute('aria-hidden', 'true');
      modal.setAttribute('data-quick-view-open', 'false');
      document.body.style.overflow = '';
      return;
    }

    var product = getProductById(state.productId);
    if (!product) {
      quickViewStore.close();
      return;
    }

    var gallery = [];
    if (product.image) gallery.push(product.image);
    if (Array.isArray(product.gallery)) {
      product.gallery.forEach(function (src) {
        if (src && gallery.indexOf(src) === -1) gallery.push(src);
      });
    }
    var safeIdx = Math.min(Math.max(0, state.activeImageIndex || 0), Math.max(0, gallery.length - 1));
    var activeImg = gallery[safeIdx] || product.image || '';

    var discount = Logic.getDiscountPercent(product.price, product.originalPrice);
    var stockCount = Number(product.stock);
    var outOfStock = !isNaN(stockCount) && stockCount <= 0;
    var qualityGrade = Logic.getProductQualityGrade ? Logic.getProductQualityGrade(product) : (product.qualityGrade || 'Botanical Reserve');
    var wishlist = Storage.getData(Storage.KEYS.WISHLIST, []);
    var inWish = wishlist.indexOf(product.id) !== -1;
    var benefits = Array.isArray(product.benefits) ? product.benefits.slice(0, 4) : [];
    var stockLabel = Logic.getInventoryStatus(isNaN(stockCount) ? 25 : stockCount);
    var stockClass = stockLabel.toLowerCase().replace(/\s+/g, '-');
    var ingredientItems = Logic.parseIngredientList
      ? Logic.parseIngredientList(product.ingredients)
      : (product.ingredients ? String(product.ingredients).split(',').map(function (s) { return s.trim(); }).filter(Boolean) : []);
    var categoryDisplay = (product.wbCategory || product.category || 'Beauty') + (product.subcategory ? ' / ' + product.subcategory : '');

    body.innerHTML =
      '<div class="quick-view-grid">' +
        '<div class="quick-view-media-col">' +
          '<div class="quick-view-img">' +
            '<img src="' + escapeHtml(activeImg) + '" alt="' + escapeHtml(product.name) + '" referrerpolicy="no-referrer" onerror="window.NayzoraApp && window.NayzoraApp.handleImgError(this)">' +
            (discount > 0 ? '<span class="quick-view-badge">Save ' + discount + '%</span>' : '') +
          '</div>' +
          (gallery.length > 1
            ? '<div class="quick-view-thumbs" role="group" aria-label="Product views">' +
                gallery.map(function (src, idx) {
                  return (
                    '<button type="button" class="quick-view-thumb' + (idx === safeIdx ? ' active' : '') + '" data-qv-thumb="' + idx + '" aria-label="View image ' + (idx + 1) + '">' +
                      '<img src="' + escapeHtml(src) + '" alt="' + escapeHtml(product.name) + ' view ' + (idx + 1) + '" referrerpolicy="no-referrer" onerror="window.NayzoraApp && window.NayzoraApp.handleImgError(this)">' +
                    '</button>'
                  );
                }).join('') +
              '</div>'
            : '') +
          '<div class="quick-view-specs" aria-label="Product specifications">' +
            '<div class="qv-spec-item"><span>Size / Volume</span><strong>' + escapeHtml(product.size || 'Standard') + '</strong></div>' +
            '<div class="qv-spec-item"><span>Category</span><strong>' + escapeHtml(categoryDisplay) + '</strong></div>' +
            '<div class="qv-spec-item"><span>Availability</span><strong class="status-' + stockClass + '">' + escapeHtml(stockLabel) + (!outOfStock && !isNaN(stockCount) ? ' (' + stockCount + ')' : '') + '</strong></div>' +
            '<div class="qv-spec-item"><span>SKU</span><strong>' + escapeHtml(product.sku || product.id) + '</strong></div>' +
          '</div>' +
        '</div>' +
        '<div class="quick-view-info">' +
          '<span class="section-kicker" style="margin-bottom:0">' + escapeHtml(product.brand || 'NAYZORA BEAUTY') + ' · ' + escapeHtml(qualityGrade) + '</span>' +
          '<h2 class="quick-view-title">' + escapeHtml(product.name) + '</h2>' +
          renderColorEditionHTML(product) +
          '<div class="product-card-rating" style="margin-bottom:2px">' +
            '<span class="stars" aria-hidden="true">' + renderStars(product.rating) + '</span>' +
            '<span class="tabular-nums">' + Number(product.rating || 4.8).toFixed(1) + ' (' + (product.reviewCount || 0) + ' reviews)</span>' +
          '</div>' +
          '<div class="product-card-pricing" style="margin:4px 0">' +
            '<span class="price-current" style="font-size:1.45rem">' + formatPrice(product.price) + '</span>' +
            (product.originalPrice > product.price ? '<span class="price-original">' + formatPrice(product.originalPrice) + '</span>' : '') +
            (discount > 0 ? '<span class="price-save">Save ' + discount + '%</span>' : '') +
          '</div>' +
          '<p class="quick-view-desc">' + escapeHtml(product.description) + '</p>' +
          (benefits.length > 0
            ? '<div class="qv-detail-block">' +
                '<h3 class="qv-detail-heading">Key Benefits</h3>' +
                '<ul class="quick-view-benefits">' +
                  benefits.map(function (b) { return '<li>' + escapeHtml(b) + '</li>'; }).join('') +
                '</ul>' +
              '</div>'
            : '') +
          '<div class="qv-detail-block qv-ingredients-block" data-testid="qv-ingredients">' +
            '<h3 class="qv-detail-heading">Key Ingredients (' + (ingredientItems.length || 1) + ')</h3>' +
            (ingredientItems.length > 0
              ? '<ul class="qv-ingredient-list" aria-label="Ingredient list">' +
                  ingredientItems.map(function (ing) { return '<li class="qv-ingredient-item">' + escapeHtml(ing) + '</li>'; }).join('') +
                '</ul>'
              : '<p class="qv-detail-text">' + escapeHtml(product.ingredients || 'Crafted with clean, dermatologically tested botanical actives.') + '</p>') +
          '</div>' +
          (product.usage
            ? '<div class="qv-detail-block">' +
                '<h3 class="qv-detail-heading">How to Use</h3>' +
                '<p class="qv-detail-text">' + escapeHtml(product.usage) + '</p>' +
              '</div>'
            : '') +
          '<div class="quick-view-controls">' +
            '<div class="qv-qty-stepper" aria-label="Select quantity">' +
              '<button type="button" class="qv-qty-btn" data-qv-qty-dec aria-label="Decrease quantity"' + (state.quantity <= 1 || outOfStock ? ' disabled' : '') + '>−</button>' +
              '<span class="qv-qty-val tabular-nums" data-qv-qty-val>' + state.quantity + '</span>' +
              '<button type="button" class="qv-qty-btn" data-qv-qty-inc aria-label="Increase quantity"' + (outOfStock ? ' disabled' : '') + '>+</button>' +
            '</div>' +
            '<button type="button" class="btn btn-primary qv-add-btn" data-qv-add-cart="' + escapeHtml(product.id) + '"' + (outOfStock ? ' disabled' : '') + '>' + (outOfStock ? 'Out of Stock' : 'Add to Cart') + '</button>' +
            '<button type="button" class="qv-wish-btn' + (inWish ? ' active' : '') + '" data-qv-wish="' + escapeHtml(product.id) + '" aria-label="' + (inWish ? 'Remove from wishlist' : 'Add to wishlist') + '" title="' + (inWish ? 'Saved in Wishlist' : 'Save to Wishlist') + '">' +
              '<svg viewBox="0 0 24 24"><path d="M12 20.5s-7.5-4.6-9.5-9.1C1.1 8.3 2.9 5 6.3 5c2 0 3.5 1.1 4.4 2.4L12 9l1.3-1.6C14.2 6.1 15.7 5 17.7 5c3.4 0 5.2 3.3 3.8 6.4-2 4.5-9.5 9.1-9.5 9.1z"/></svg>' +
            '</button>' +
          '</div>' +
          '<div class="quick-view-footer-links">' +
            '<a href="product-details.html?id=' + encodeURIComponent(product.id) + '" class="btn btn-outline btn-sm" data-qv-full-details>View Full Product Page</a>' +
            '<span class="qv-shipping-note">Complimentary shipping above ₹999</span>' +
          '</div>' +
        '</div>' +
      '</div>';

    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    modal.setAttribute('data-quick-view-open', 'true');
    document.body.style.overflow = 'hidden';
  }

  quickViewStore.subscribe(renderQuickViewFromState);

  function openQuickView(productId) {
    if (!productId) return;
    quickViewStore.open(productId);
  }

  function closeQuickView() {
    quickViewStore.close();
  }

  // Shop & Category Page Controller
  function initShopPage(fixedCategory) {
    var grid = document.getElementById('shopProductsGrid');
    if (!grid) return;

    var all = getAllProducts(false);
    var categories = Storage.getData(Storage.KEYS.CATEGORIES, []).filter(function (c) { return c.status !== 'Inactive'; });
    var params = new URLSearchParams(window.location.search);

    var state = {
      search: params.get('search') || '',
      category: fixedCategory || params.get('category') || 'All',
      brand: 'All',
      quality: params.get('quality') || 'All',
      minPrice: '',
      maxPrice: '',
      minRating: 0,
      availability: 'all',
      sort: params.get('sort') || 'popularity'
    };

    var catListEl = document.getElementById('filterCategories');
    if (catListEl && !fixedCategory) {
      var catOptions = ['All'].concat(categories.map(function (c) { return c.name; }));
      catListEl.innerHTML = catOptions.map(function (cat) {
        return (
          '<label class="filter-radio-label">' +
            '<input type="radio" name="filterCategory" value="' + escapeHtml(cat) + '"' + (state.category.toLowerCase() === cat.toLowerCase() ? ' checked' : '') + '>' +
            '<span>' + escapeHtml(cat) + '</span>' +
          '</label>'
        );
      }).join('');
    }

    var brandListEl = document.getElementById('filterBrands');
    if (brandListEl) {
      var brands = ['All'];
      all.forEach(function (p) {
        if (p.brand && brands.indexOf(p.brand) === -1) brands.push(p.brand);
      });
      brandListEl.innerHTML = brands.map(function (b) {
        return (
          '<label class="filter-radio-label">' +
            '<input type="radio" name="filterBrand" value="' + escapeHtml(b) + '"' + (b === 'All' ? ' checked' : '') + '>' +
            '<span>' + escapeHtml(b) + '</span>' +
          '</label>'
        );
      }).join('');
    }

    var searchInput = document.getElementById('shopSearchInput');
    var clearSearchBtn = document.getElementById('shopClearSearch');
    var sortSelect = document.getElementById('shopSortSelect');
    var minPriceInput = document.getElementById('filterMinPrice');
    var maxPriceInput = document.getElementById('filterMaxPrice');
    var resetBtn = document.getElementById('resetFiltersBtn');
    var countEl = document.getElementById('shopResultsCount');
    var subTabsEl = document.getElementById('subcategoryTabs');

    if (searchInput && state.search) searchInput.value = state.search;
    if (sortSelect && state.sort) sortSelect.value = state.sort;

    // Optional subcategory quick tabs on category pages
    var activeSub = 'All';
    if (subTabsEl && fixedCategory) {
      var subs = ['All'];
      all.filter(function (p) { return p.category.toLowerCase() === fixedCategory.toLowerCase(); }).forEach(function (p) {
        if (p.subcategory && subs.indexOf(p.subcategory) === -1) subs.push(p.subcategory);
      });
      subTabsEl.innerHTML = subs.map(function (sub) {
        return '<button type="button" class="category-tab-btn' + (sub === 'All' ? ' active' : '') + '" data-subcat="' + escapeHtml(sub) + '">' + escapeHtml(sub) + '</button>';
      }).join('');
      subTabsEl.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-subcat]');
        if (!btn) return;
        activeSub = btn.getAttribute('data-subcat');
        subTabsEl.querySelectorAll('.category-tab-btn').forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        applyFilters();
      });
    }

    function applyFilters() {
      var products = getAllProducts(false);
      var filtered = Logic.filterAndSortProducts(products, state);
      if (fixedCategory && activeSub !== 'All') {
        filtered = filtered.filter(function (p) { return p.subcategory === activeSub; });
      }
      if (countEl) {
        countEl.textContent = 'Showing ' + filtered.length + ' ' + (filtered.length === 1 ? 'product' : 'products') + (state.search ? ' for "' + state.search + '"' : '');
      }
      if (clearSearchBtn) {
        clearSearchBtn.style.display = state.search ? 'inline-flex' : 'none';
      }
      renderProductGrid(
        grid,
        filtered,
        state.search ? 'No products matched "' + state.search + '". Try clearing your search or exploring all categories.' : 'No products match the selected filters.'
      );
    }

    if (searchInput) {
      searchInput.addEventListener('input', function () {
        state.search = searchInput.value;
        applyFilters();
      });
    }
    if (clearSearchBtn) {
      clearSearchBtn.addEventListener('click', function () {
        state.search = '';
        if (searchInput) searchInput.value = '';
        applyFilters();
      });
    }
    if (sortSelect) {
      sortSelect.addEventListener('change', function () {
        state.sort = sortSelect.value;
        applyFilters();
      });
    }
    if (minPriceInput) {
      minPriceInput.addEventListener('input', function () {
        state.minPrice = minPriceInput.value;
        applyFilters();
      });
    }
    if (maxPriceInput) {
      maxPriceInput.addEventListener('input', function () {
        state.maxPrice = maxPriceInput.value;
        applyFilters();
      });
    }

    document.addEventListener('change', function (e) {
      if (e.target.name === 'filterCategory') {
        state.category = e.target.value;
        applyFilters();
      } else if (e.target.name === 'filterBrand') {
        state.brand = e.target.value;
        applyFilters();
      } else if (e.target.name === 'filterQuality') {
        state.quality = e.target.value;
        applyFilters();
      } else if (e.target.name === 'filterRating') {
        state.minRating = Number(e.target.value) || 0;
        applyFilters();
      } else if (e.target.name === 'filterAvailability') {
        state.availability = e.target.value;
        applyFilters();
      }
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        state.search = '';
        state.category = fixedCategory || 'All';
        state.brand = 'All';
        state.quality = 'All';
        state.minPrice = '';
        state.maxPrice = '';
        state.minRating = 0;
        state.availability = 'all';
        state.sort = 'popularity';
        activeSub = 'All';
        if (searchInput) searchInput.value = '';
        if (minPriceInput) minPriceInput.value = '';
        if (maxPriceInput) maxPriceInput.value = '';
        if (sortSelect) sortSelect.value = 'popularity';
        document.querySelectorAll('.filter-sidebar input[type="radio"]').forEach(function (r) {
          if (r.value === 'All' || r.value === '0' || r.value === 'all') r.checked = true;
        });
        if (subTabsEl) {
          subTabsEl.querySelectorAll('.category-tab-btn').forEach(function (b, idx) {
            b.classList.toggle('active', idx === 0);
          });
        }
        applyFilters();
      });
    }

    var mobileToggle = document.getElementById('mobileFilterToggle');
    var sidebar = document.getElementById('filterSidebar');
    if (mobileToggle && sidebar) {
      mobileToggle.addEventListener('click', function () {
        sidebar.classList.toggle('open');
      });
    }

    applyFilters();
  }

  // Product Details Page Controller
  function initProductDetailsPage() {
    var root = document.getElementById('pdpContainer');
    if (!root) return;

    var params = new URLSearchParams(window.location.search);
    var id = params.get('id');
    var all = getAllProducts(false);
    var product = (id ? getProductById(id) : null) || all[0];

    if (!product) {
      root.innerHTML = '<div class="empty-state"><h2>Product Not Found</h2><p>This item is currently unavailable.</p><a href="shop.html" class="btn btn-primary">Return to Shop</a></div>';
      return;
    }

    document.title = product.name + ' — NAYZORA BEAUTY';
    var crumbTitle = document.getElementById('pdpBreadcrumbName');
    if (crumbTitle) crumbTitle.textContent = product.name;

    var gallery = Array.isArray(product.gallery) && product.gallery.length ? product.gallery : [product.image];
    var discount = Logic.getDiscountPercent(product.price, product.originalPrice);
    var stockStatus = Logic.getInventoryStatus(product.stock);
    var stockClass = 'status-' + stockStatus.toLowerCase().replace(/\s+/g, '-');
    var outOfStock = Number(product.stock) <= 0;
    var wishlist = Storage.getData(Storage.KEYS.WISHLIST, []);
    var inWish = wishlist.indexOf(product.id) !== -1;

    var approvedReviews = window.NayzoraReviews ? window.NayzoraReviews.getProductReviews(product.id) : [];

    root.innerHTML =
      '<div class="pdp-grid">' +
        '<div class="pdp-gallery">' +
          '<div class="pdp-main-image">' +
            '<img id="pdpMainImg" src="' + escapeHtml(gallery[0]) + '" alt="' + escapeHtml(product.name) + '" referrerpolicy="no-referrer" onerror="window.NayzoraApp.handleImgError(this)">' +
          '</div>' +
          '<div class="pdp-thumbs">' +
            gallery.map(function (src, idx) {
              return (
                '<button type="button" class="pdp-thumb' + (idx === 0 ? ' active' : '') + '" data-thumb-src="' + escapeHtml(src) + '" aria-label="View product angle ' + (idx + 1) + '">' +
                  '<img src="' + escapeHtml(src) + '" alt="' + escapeHtml(product.name) + ' view ' + (idx + 1) + '" referrerpolicy="no-referrer" onerror="window.NayzoraApp.handleImgError(this)">' +
                '</button>'
              );
            }).join('') +
          '</div>' +
        '</div>' +
        '<div class="pdp-info">' +
          '<div class="pdp-info-brand">' + escapeHtml(product.brand) + ' · ' + escapeHtml(product.category) + '</div>' +
          '<h1 class="pdp-title">' + escapeHtml(product.name) + '</h1>' +
          renderColorEditionHTML(product) +
          '<div class="pdp-rating-row">' +
            '<span class="stars">' + renderStars(product.rating) + '</span>' +
            '<span class="tabular-nums">' + Number(product.rating).toFixed(1) + ' out of 5</span>' +
            '<span>·</span>' +
            '<a href="#reviewsTab" id="jumpToReviewsLink">' + Math.max(product.reviewCount || 0, approvedReviews.length) + ' customer reviews</a>' +
          '</div>' +
          '<div class="pdp-price-row">' +
            '<span class="pdp-price-current">' + formatPrice(product.price) + '</span>' +
            (product.originalPrice > product.price ? '<span class="pdp-price-original">' + formatPrice(product.originalPrice) + '</span>' : '') +
            (discount > 0 ? '<span class="pdp-discount">Save ' + discount + '%</span>' : '') +
          '</div>' +
          '<p class="pdp-summary">' + escapeHtml(product.description) + '</p>' +
          '<div class="pdp-meta-list">' +
            (product.colorName && product.colorHex ? '<div><strong>Color Edition</strong><span style="display:inline-flex;align-items:center;gap:7px"><span class="color-edition-dot" style="background-color:' + escapeHtml(product.colorHex) + '" aria-hidden="true"></span>' + escapeHtml(product.colorName) + '</span></div>' : '') +
            '<div><strong>Quality Grade</strong><span>' + escapeHtml(Logic.getProductQualityGrade ? Logic.getProductQualityGrade(product) : 'Botanical Reserve') + '</span></div>' +
            '<div><strong>Size / Volume</strong><span>' + escapeHtml(product.size || 'Standard') + '</span></div>' +
            '<div><strong>Availability</strong><span class="status-label ' + stockClass + '">' + stockStatus + (product.stock > 0 ? ' (' + product.stock + ' left)' : '') + '</span></div>' +
            '<div><strong>Category</strong><span>' + escapeHtml(product.category) + (product.subcategory ? ' / ' + escapeHtml(product.subcategory) : '') + '</span></div>' +
            (product.sellerName
              ? '<div><strong>Sold By</strong><span>' + escapeHtml(product.sellerName) + ' (Verified Seller)</span></div>'
              : '<div><strong>Shipping</strong><span>Free above ' + formatPrice(getSettings().freeShippingThreshold) + '</span></div>') +
          '</div>' +
          '<div class="pdp-purchase-row">' +
            '<div class="qty-stepper" aria-label="Quantity selector">' +
              '<button type="button" id="pdpQtyDec" aria-label="Decrease quantity">−</button>' +
              '<input type="number" id="pdpQtyInput" value="1" min="1" max="' + Math.max(1, product.stock) + '" aria-label="Quantity">' +
              '<button type="button" id="pdpQtyInc" aria-label="Increase quantity">+</button>' +
            '</div>' +
            '<span style="font-size:0.84rem;color:var(--espresso-muted)">SKU: ' + escapeHtml(product.sku || product.id) + '</span>' +
          '</div>' +
          '<div class="pdp-actions-stack">' +
            '<button type="button" class="btn btn-primary btn-lg" id="pdpAddCartBtn"' + (outOfStock ? ' disabled' : '') + '>' + (outOfStock ? 'Out of Stock' : 'Add to Cart') + '</button>' +
            '<button type="button" class="btn btn-gold btn-lg" id="pdpBuyNowBtn"' + (outOfStock ? ' disabled' : '') + '>Buy Now</button>' +
          '</div>' +
          '<button type="button" class="btn btn-outline btn-full" id="pdpWishlistBtn" data-wishlist-toggle="' + escapeHtml(product.id) + '">' +
            (inWish ? 'Saved in Wishlist' : 'Add to Wishlist') +
          '</button>' +
        '</div>' +
      '</div>' +

      '<div class="pdp-tabs-section" id="reviewsTab">' +
        '<div class="tabs-nav" role="tablist">' +
          '<button type="button" class="tab-btn active" role="tab" data-tab="desc">Description & Benefits</button>' +
          '<button type="button" class="tab-btn" role="tab" data-tab="ingredients">Ingredients</button>' +
          '<button type="button" class="tab-btn" role="tab" data-tab="usage">How to Use</button>' +
          '<button type="button" class="tab-btn" role="tab" data-tab="reviews">Reviews (<span id="pdpReviewTabCount">' + approvedReviews.length + '</span>)</button>' +
        '</div>' +
        '<div class="tab-panel active" data-tab-panel="desc">' +
          '<h3>The Ritual</h3>' +
          '<p style="color:var(--espresso-soft)">' + escapeHtml(product.description) + '</p>' +
          (Array.isArray(product.benefits) && product.benefits.length
            ? '<h3 style="margin-top:24px">Key Benefits</h3><ul class="benefits-list">' + product.benefits.map(function (b) { return '<li>' + escapeHtml(b) + '</li>'; }).join('') + '</ul>'
            : '') +
        '</div>' +
        '<div class="tab-panel" data-tab-panel="ingredients">' +
          '<h3>Full Ingredient Transparency</h3>' +
          '<p style="color:var(--espresso-soft);line-height:1.8">' + escapeHtml(product.ingredients || 'Crafted with clean, dermatologically tested botanical actives.') + '</p>' +
        '</div>' +
        '<div class="tab-panel" data-tab-panel="usage">' +
          '<h3>Application Ritual</h3>' +
          '<p style="color:var(--espresso-soft);line-height:1.8">' + escapeHtml(product.usage || 'Apply gently as part of your daily beauty ritual.') + '</p>' +
        '</div>' +
        '<div class="tab-panel" data-tab-panel="reviews">' +
          '<div class="reviews-layout">' +
            '<div id="pdpReviewsList"></div>' +
            '<div class="review-form-box">' +
              '<h3 style="margin-bottom:14px">Write a Review</h3>' +
              '<form id="pdpReviewForm" novalidate>' +
                '<div class="form-group">' +
                  '<label>Your Rating</label>' +
                  '<div class="star-picker" id="reviewStarPicker">' +
                    '<button type="button" data-star="1" class="selected" aria-label="1 star">★</button>' +
                    '<button type="button" data-star="2" class="selected" aria-label="2 stars">★</button>' +
                    '<button type="button" data-star="3" class="selected" aria-label="3 stars">★</button>' +
                    '<button type="button" data-star="4" class="selected" aria-label="4 stars">★</button>' +
                    '<button type="button" data-star="5" class="selected" aria-label="5 stars">★</button>' +
                  '</div>' +
                  '<input type="hidden" id="reviewRatingVal" value="5">' +
                '</div>' +
                '<div class="form-group">' +
                  '<label for="reviewAuthor">Your Name</label>' +
                  '<input type="text" id="reviewAuthor" class="form-control" placeholder="e.g. Priya Verma" required>' +
                '</div>' +
                '<div class="form-group">' +
                  '<label for="reviewTitle">Review Title</label>' +
                  '<input type="text" id="reviewTitle" class="form-control" placeholder="Summarize your experience" required>' +
                '</div>' +
                '<div class="form-group">' +
                  '<label for="reviewComment">Review</label>' +
                  '<textarea id="reviewComment" class="form-control" placeholder="Share how this felt in your routine..." required></textarea>' +
                '</div>' +
                '<button type="submit" class="btn btn-primary btn-full">Submit Review</button>' +
                '<p class="form-feedback" id="reviewFormFeedback"></p>' +
              '</form>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>';

    // Gallery thumb clicks
    root.querySelectorAll('.pdp-thumb').forEach(function (thumb) {
      thumb.addEventListener('click', function () {
        var mainImg = document.getElementById('pdpMainImg');
        if (mainImg) mainImg.src = thumb.getAttribute('data-thumb-src');
        root.querySelectorAll('.pdp-thumb').forEach(function (t) { t.classList.remove('active'); });
        thumb.classList.add('active');
      });
    });

    // Qty stepper
    var qtyInput = document.getElementById('pdpQtyInput');
    document.getElementById('pdpQtyDec').addEventListener('click', function () {
      qtyInput.value = Math.max(1, (parseInt(qtyInput.value, 10) || 1) - 1);
    });
    document.getElementById('pdpQtyInc').addEventListener('click', function () {
      qtyInput.value = Math.min(Math.max(1, product.stock), (parseInt(qtyInput.value, 10) || 1) + 1);
    });

    // Add to Cart & Buy Now
    document.getElementById('pdpAddCartBtn').addEventListener('click', function () {
      var qty = Math.max(1, parseInt(qtyInput.value, 10) || 1);
      window.NayzoraCart.addToCart(product.id, qty);
    });
    document.getElementById('pdpBuyNowBtn').addEventListener('click', function () {
      var qty = Math.max(1, parseInt(qtyInput.value, 10) || 1);
      window.NayzoraCart.addToCart(product.id, qty, true);
      window.location.href = 'checkout.html';
    });

    // Tabs switching
    function activateTab(tabKey) {
      root.querySelectorAll('.tab-btn').forEach(function (b) {
        b.classList.toggle('active', b.getAttribute('data-tab') === tabKey);
      });
      root.querySelectorAll('.tab-panel').forEach(function (p) {
        p.classList.toggle('active', p.getAttribute('data-tab-panel') === tabKey);
      });
    }
    root.querySelectorAll('.tab-btn').forEach(function (btn) {
      btn.addEventListener('click', function () { activateTab(btn.getAttribute('data-tab')); });
    });
    var jumpLink = document.getElementById('jumpToReviewsLink');
    if (jumpLink) {
      jumpLink.addEventListener('click', function () { activateTab('reviews'); });
    }

    // Reviews widget
    if (window.NayzoraReviews) {
      window.NayzoraReviews.initProductReviewWidget(product.id);
    }

    // Related Products
    var relatedGrid = document.getElementById('relatedProductsGrid');
    if (relatedGrid) {
      var related = all.filter(function (p) {
        return p.id !== product.id && p.category === product.category;
      }).slice(0, 4);
      if (related.length < 4) {
        all.forEach(function (p) {
          if (related.length < 4 && p.id !== product.id && related.indexOf(p) === -1) related.push(p);
        });
      }
      renderProductGrid(relatedGrid, related);
    }
  }

  window.NayzoraProducts = {
    getAllProducts: getAllProducts,
    getProductById: getProductById,
    formatPrice: formatPrice,
    renderStars: renderStars,
    escapeHtml: escapeHtml,
    createProductCardHTML: createProductCardHTML,
    renderProductGrid: renderProductGrid,
    quickViewStore: quickViewStore,
    openQuickView: openQuickView,
    closeQuickView: closeQuickView,
    initShopPage: initShopPage,
    initProductDetailsPage: initProductDetailsPage
  };
})(window);
