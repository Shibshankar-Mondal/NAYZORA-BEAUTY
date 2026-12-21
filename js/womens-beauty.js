/**
 * NAYZORA BEAUTY — Women's Beauty & Personal Care Section Controller
 * Self-contained interactive catalog (100 products across 10 categories)
 * Integrates seamlessly with LocalStorage Cart, Wishlist, and Customer Reviews.
 */
(function (window, document) {
  'use strict';

  var WB_REVIEWS_KEY = 'nayzora_wb_user_reviews';
  var PAGE_STEP = 12;

  function esc(str) {
    return String(str === null || str === undefined ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatMoney(amount) {
    var Storage = window.NayzoraStorage;
    var settings = Storage ? Storage.getData(Storage.KEYS.SETTINGS, Storage.DEFAULTS.SETTINGS) : { currency: '₹' };
    var symbol = (settings && settings.currency) || '₹';
    return symbol + Math.round(Number(amount) || 0).toLocaleString('en-IN');
  }

  function renderStars(rating) {
    var r = Math.round(Number(rating) || 0);
    var out = '';
    for (var i = 1; i <= 5; i++) {
      out += i <= r ? '★' : '☆';
    }
    return out;
  }

  function getStoredUserReviews() {
    var Storage = window.NayzoraStorage;
    if (Storage) return Storage.getData(WB_REVIEWS_KEY, []);
    try {
      var raw = window.localStorage.getItem(WB_REVIEWS_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (_) {
      return [];
    }
  }

  function saveStoredUserReviews(list) {
    var Storage = window.NayzoraStorage;
    if (Storage) {
      Storage.saveData(WB_REVIEWS_KEY, list);
      return;
    }
    try {
      window.localStorage.setItem(WB_REVIEWS_KEY, JSON.stringify(list));
    } catch (_) { /* ignore quota */ }
  }

  function getWishlistIds() {
    if (window.NayzoraWishlist && window.NayzoraWishlist.getWishlist) {
      return window.NayzoraWishlist.getWishlist();
    }
    var Storage = window.NayzoraStorage;
    return Storage ? Storage.getData(Storage.KEYS.WISHLIST, []) : [];
  }

  function ensureProductInStore(product) {
    var Storage = window.NayzoraStorage;
    if (!Storage || !product) return;
    var existing = Storage.getData(Storage.KEYS.PRODUCTS, []);
    if (!Array.isArray(existing)) existing = [];
    var idx = existing.findIndex(function (p) { return p.id === product.id; });
    if (idx === -1) {
      Storage.saveData(Storage.KEYS.PRODUCTS, existing.concat([product]));
    } else if (existing[idx].image !== product.image) {
      existing[idx].image = product.image;
      existing[idx].gallery = product.gallery;
      Storage.saveData(Storage.KEYS.PRODUCTS, existing);
    }
  }

  function refreshStoredWbImages(products) {
    var Storage = window.NayzoraStorage;
    if (!Storage || !Array.isArray(products)) return;
    var existing = Storage.getData(Storage.KEYS.PRODUCTS, []);
    if (!Array.isArray(existing) || existing.length === 0) return;
    var byId = {};
    products.forEach(function (p) { byId[p.id] = p; });
    var changed = false;
    existing.forEach(function (item) {
      if (byId[item.id] && item.image !== byId[item.id].image) {
        item.image = byId[item.id].image;
        item.gallery = byId[item.id].gallery;
        changed = true;
      }
    });
    if (changed) Storage.saveData(Storage.KEYS.PRODUCTS, existing);
  }

  function loadWomensProducts(Data) {
    var base = Data.PRODUCTS.slice();
    var byId = {};
    base.forEach(function (p) { byId[p.id] = p; });

    var Storage = window.NayzoraStorage;
    var stored = Storage ? Storage.getData(Storage.KEYS.PRODUCTS, []) : [];
    var extra = [];
    if (Array.isArray(stored)) {
      stored.forEach(function (item) {
        if (!item || !item.id || item.status === 'Inactive') return;
        if (byId[item.id]) return;
        if (item.wbCategory && Data.CATEGORIES.indexOf(item.wbCategory) !== -1) {
          extra.push(item);
        }
      });
    }
    return extra.concat(base);
  }

  function initWomensBeautySection() {
    var mount = document.getElementById('womensBeautyMount');
    var Data = window.NayzoraWomensBeautyData;
    if (!mount || !Data || !Array.isArray(Data.PRODUCTS)) return;

    refreshStoredWbImages(Data.PRODUCTS);
    var allProducts = loadWomensProducts(Data);

    var state = {
      category: 'All',
      subcategory: 'All',
      quality: 'All',
      search: '',
      sort: 'popularity',
      visibleLimit: PAGE_STEP,
      activeModalProductId: null
    };

    var catCounts = {};
    function recomputeCategoryCounts() {
      catCounts = { All: allProducts.length };
      Data.CATEGORIES.forEach(function (cat) {
        catCounts[cat] = allProducts.filter(function (p) { return p.wbCategory === cat; }).length;
      });
      var metricTotal = document.getElementById('wbTotalCountMetric');
      if (metricTotal) metricTotal.textContent = String(allProducts.length);
      var subtitleEl = document.getElementById('wbSubtitleCount');
      if (subtitleEl) subtitleEl.textContent = String(allProducts.length);
      var tabsEl = document.getElementById('wbCategoryTabs');
      if (tabsEl) {
        tabsEl.querySelectorAll('.wb-cat-tab').forEach(function (tab) {
          var cat = tab.getAttribute('data-wb-cat');
          var countSpan = tab.querySelector('.wb-cat-tab-count');
          if (countSpan) countSpan.textContent = '(' + (catCounts[cat] || 0) + ')';
        });
      }
    }
    recomputeCategoryCounts();

    // Build section shell once
    mount.innerHTML =
      '<div class="wb-container">' +
        '<div class="wb-header">' +
          '<div class="wb-header-copy">' +
            '<span class="wb-kicker">Girls &amp; Women Curated Beauty Boutique</span>' +
            '<h2 class="wb-title" id="wbSectionHeading">Girls &amp; Women Beauty &amp; Personal Care Collection</h2>' +
            '<p class="wb-subtitle">Explore <span id="wbSubtitleCount">' + allProducts.length + '</span> original luxury beauty, makeup, skincare, creams &amp; facials (all sets for girls &amp; women), women\'s perfumes, hair, body, nail, beauty tool, and Korean gift essentials.</p>' +
          '</div>' +
          '<div class="wb-summary-metrics" aria-label="Collection overview">' +
            '<div class="wb-metric"><strong id="wbTotalCountMetric">' + allProducts.length + '</strong><span>Original Products</span></div>' +
            '<div class="wb-metric-divider" aria-hidden="true"></div>' +
            '<div class="wb-metric"><strong>' + Data.CATEGORIES.length + '</strong><span>Beauty Categories</span></div>' +
            '<div class="wb-metric-divider" aria-hidden="true"></div>' +
            '<div class="wb-metric"><strong>4.9★</strong><span>Avg. Customer Rating</span></div>' +
          '</div>' +
        '</div>' +

        '<div class="wb-categories-wrap">' +
          '<div class="wb-category-tabs" id="wbCategoryTabs" role="tablist" aria-label="Girls and women beauty product categories">' +
            '<button type="button" role="tab" aria-selected="true" class="wb-cat-tab active" data-wb-cat="All">' +
              '<span>All Products</span><span class="wb-cat-tab-count">(' + catCounts.All + ')</span>' +
            '</button>' +
            Data.CATEGORIES.map(function (cat) {
              var displayLabel = cat === 'Fragrances' ? "Women's Perfumes" : cat;
              return (
                '<button type="button" role="tab" aria-selected="false" class="wb-cat-tab" data-wb-cat="' + esc(cat) + '">' +
                  '<span>' + esc(displayLabel) + '</span><span class="wb-cat-tab-count">(' + (catCounts[cat] || 0) + ')</span>' +
                '</button>'
              );
            }).join('') +
          '</div>' +
          '<div class="wb-subcategories-wrap" id="wbSubcategoryWrap" aria-label="Sub-category filters"></div>' +
        '</div>' +

        '<div class="wb-controls-bar">' +
          '<div class="wb-search-box">' +
            '<svg class="wb-search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">' +
              '<circle cx="11" cy="11" r="7"/><line x1="20" y1="20" x2="16.2" y2="16.2"/>' +
            '</svg>' +
            '<input type="search" id="wbSearchInput" class="wb-search-input" placeholder="Search creams, facial kits, girls & women sets, lipstick, gua sha..." aria-label="Search girls and women beauty products">' +
            '<button type="button" id="wbSearchClear" class="wb-search-clear" aria-label="Clear beauty product search">×</button>' +
          '</div>' +
          '<div class="wb-controls-right">' +
            '<span class="wb-results-count" id="wbResultsCount">Showing ' + Math.min(PAGE_STEP, allProducts.length) + ' of ' + allProducts.length + ' products</span>' +
            '<div class="wb-sort-wrap">' +
              '<label for="wbQualitySelect">Quality</label>' +
              '<select id="wbQualitySelect" class="wb-sort-select" aria-label="Filter by product quality grade">' +
                '<option value="All">All Grades</option>' +
                '<option value="Grand Reserve">Grand Reserve</option>' +
                '<option value="Couture Atelier">Couture Atelier</option>' +
                '<option value="Clinical Pro">Clinical Pro</option>' +
                '<option value="Botanical Reserve">Botanical Reserve</option>' +
                '<option value="Daily Essential">Daily Essential</option>' +
              '</select>' +
            '</div>' +
            '<div class="wb-sort-wrap">' +
              '<label for="wbSortSelect">Sort by</label>' +
              '<select id="wbSortSelect" class="wb-sort-select" aria-label="Sort girls and women beauty products">' +
                '<option value="popularity">Popularity</option>' +
                '<option value="price-asc">Price: Low to High</option>' +
                '<option value="price-desc">Price: High to Low</option>' +
                '<option value="newest">Newest Arrivals</option>' +
                '<option value="rating">Customer Ratings</option>' +
              '</select>' +
            '</div>' +
            '<button type="button" class="wb-btn-primary wb-add-prod-btn" id="wbAddProductBtn">+ Add New Product</button>' +
          '</div>' +
        '</div>' +

        '<div class="wb-grid" id="wbProductsGrid" data-testid="wb-products-grid"></div>' +
        '<div class="wb-pagination" id="wbPagination"></div>' +
      '</div>';

    // Ensure Product Details & Reviews Modal exists once on body
    var modalEl = document.getElementById('wbDetailModal');
    if (!modalEl) {
      modalEl = document.createElement('div');
      modalEl.id = 'wbDetailModal';
      modalEl.className = 'wb-modal-overlay';
      modalEl.setAttribute('role', 'dialog');
      modalEl.setAttribute('aria-modal', 'true');
      modalEl.setAttribute('aria-hidden', 'true');
      modalEl.innerHTML =
        '<div class="wb-modal-dialog">' +
          '<button type="button" class="wb-modal-close" id="wbModalCloseBtn" aria-label="Close product details">×</button>' +
          '<div id="wbModalContent"></div>' +
        '</div>';
      document.body.appendChild(modalEl);
    }

    var tabsContainer = document.getElementById('wbCategoryTabs');
    var subcatWrap = document.getElementById('wbSubcategoryWrap');
    var searchInput = document.getElementById('wbSearchInput');
    var searchClear = document.getElementById('wbSearchClear');
    var qualitySelect = document.getElementById('wbQualitySelect');
    var sortSelect = document.getElementById('wbSortSelect');
    var resultsCountEl = document.getElementById('wbResultsCount');
    var gridEl = document.getElementById('wbProductsGrid');
    var paginationEl = document.getElementById('wbPagination');

    function getProductReviews(product) {
      var userRevs = getStoredUserReviews().filter(function (r) { return r.productId === product.id; });
      return userRevs.concat(product.reviews || []);
    }

    function getDisplayReviewCount(product) {
      var userRevs = getStoredUserReviews().filter(function (r) { return r.productId === product.id; });
      return (Number(product.reviewCount) || 0) + userRevs.length;
    }

    function renderSubcategories() {
      if (!subcatWrap) return;
      var targetCategory = state.category === 'All' ? 'Creams & Facials' : state.category;
      var subcats = Data.getSubcategories
        ? Data.getSubcategories(allProducts, targetCategory)
        : [];
      if (!subcats.length) {
        subcatWrap.innerHTML = '';
        return;
      }

      var displayCatName = state.category === 'Fragrances' ? "Women's Perfumes" : state.category;
      var labelText = state.category === 'All'
        ? 'Creams &amp; Facials Sub-Categories (All Sets):'
        : 'Sub-Categories in ' + esc(displayCatName) + ':';
      var allLabel = state.category === 'All'
        ? 'All Products (' + allProducts.length + ')'
        : 'All Sub-Categories (' + (catCounts[state.category] || 0) + ')';

      subcatWrap.innerHTML =
        '<div class="wb-subcat-label">' + labelText + '</div>' +
        '<div class="wb-subcategories-list" id="wbSubcategoryTabs" role="group" aria-label="Sub-category filters">' +
          '<button type="button" class="wb-subcat-btn' + (state.subcategory === 'All' ? ' active' : '') + '" data-wb-subcat="All" aria-pressed="' + (state.subcategory === 'All' ? 'true' : 'false') + '">' +
            allLabel +
          '</button>' +
          subcats.map(function (sc) {
            var isActive = state.subcategory.toLowerCase() === sc.name.toLowerCase();
            return (
              '<button type="button" class="wb-subcat-btn' + (isActive ? ' active' : '') + '" data-wb-subcat="' + esc(sc.name) + '" aria-pressed="' + (isActive ? 'true' : 'false') + '">' +
                '<span>' + esc(sc.name) + '</span>' +
                '<span class="wb-subcat-count">(' + sc.count + ')</span>' +
              '</button>'
            );
          }).join('') +
        '</div>';
    }

    function renderGrid() {
      var filtered = Data.filterAndSortWomensProducts(allProducts, {
        category: state.category,
        subcategory: state.subcategory,
        quality: state.quality,
        search: state.search,
        sort: state.sort
      });

      var totalMatches = filtered.length;
      var shownItems = filtered.slice(0, state.visibleLimit);
      var wishlist = getWishlistIds();

      if (searchClear) {
        searchClear.classList.toggle('visible', state.search.trim().length > 0);
      }

      if (resultsCountEl) {
        if (totalMatches === 0) {
          resultsCountEl.textContent = '0 products found';
        } else if (shownItems.length < totalMatches) {
          resultsCountEl.textContent = 'Showing ' + shownItems.length + ' of ' + totalMatches + ' products';
        } else {
          resultsCountEl.textContent = 'Showing all ' + totalMatches + ' ' + (totalMatches === 1 ? 'product' : 'products');
        }
      }

      if (totalMatches === 0) {
        var scopeLabel = state.subcategory !== 'All'
          ? state.category + ' · ' + state.subcategory
          : state.category;
        gridEl.innerHTML =
          '<div class="wb-empty">' +
            '<h3>No matching beauty essentials</h3>' +
            '<p>No products matched "' + esc(state.search) + '" in ' + esc(scopeLabel) + '. Try clearing your search or exploring all categories.</p>' +
            '<button type="button" class="wb-btn-primary" id="wbResetFiltersBtn">Reset Filters</button>' +
          '</div>';
        paginationEl.innerHTML = '';
        var resetBtn = document.getElementById('wbResetFiltersBtn');
        if (resetBtn) {
          resetBtn.addEventListener('click', function () {
            state.category = 'All';
            state.subcategory = 'All';
            state.quality = 'All';
            state.search = '';
            state.sort = 'popularity';
            state.visibleLimit = PAGE_STEP;
            searchInput.value = '';
            if (qualitySelect) qualitySelect.value = 'All';
            sortSelect.value = 'popularity';
            updateTabStates();
            renderSubcategories();
            renderGrid();
          });
        }
        return;
      }

      gridEl.innerHTML = shownItems.map(function (p) {
        var discount = Data.getDiscountPercent(p.price, p.originalPrice);
        var inWish = wishlist.indexOf(p.id) !== -1;
        var revCount = getDisplayReviewCount(p);

        var compareIdsWb = window.NayzoraCompare ? window.NayzoraCompare.getCompareIds() : [];
        var inCompareWb = compareIdsWb.indexOf(String(p.id)) !== -1;

        return (
          '<article class="wb-card" data-wb-product-id="' + esc(p.id) + '">' +
            '<div class="wb-card-media">' +
              '<button type="button" class="wb-card-media-trigger" data-wb-details="' + esc(p.id) + '" aria-label="View details for ' + esc(p.name) + '">' +
                '<img src="' + esc(p.image) + '" alt="' + esc(p.name) + '" loading="lazy" referrerpolicy="no-referrer" onerror="window.NayzoraApp && window.NayzoraApp.handleImgError(this)">' +
              '</button>' +
              (discount > 0 ? '<span class="wb-card-discount">Save ' + discount + '%</span>' : '') +
              '<button type="button" class="wb-card-wish' + (inWish ? ' active' : '') + '" data-wb-wish="' + esc(p.id) + '" aria-label="' + (inWish ? 'Remove ' : 'Add ') + esc(p.name) + (inWish ? ' from wishlist' : ' to wishlist') + '">' +
                '<svg viewBox="0 0 24 24"><path d="M12 20.5s-7.5-4.6-9.5-9.1C1.1 8.3 2.9 5 6.3 5c2 0 3.5 1.1 4.4 2.4L12 9l1.3-1.6C14.2 6.1 15.7 5 17.7 5c3.4 0 5.2 3.3 3.8 6.4-2 4.5-9.5 9.1-9.5 9.1z"/></svg>' +
              '</button>' +
              '<button type="button" class="wb-card-compare' + (inCompareWb ? ' active' : '') + '" data-compare-toggle="' + esc(p.id) + '" data-product-name="' + esc(p.name) + '" aria-pressed="' + (inCompareWb ? 'true' : 'false') + '" aria-label="' + (inCompareWb ? 'Remove ' : 'Add ') + esc(p.name) + (inCompareWb ? ' from comparison' : ' to comparison') + '" title="' + (inCompareWb ? 'Remove from comparison' : 'Compare product') + '">' +
                '<svg viewBox="0 0 24 24"><line x1="6" y1="6" x2="6" y2="18"/><line x1="12" y1="4" x2="12" y2="20"/><line x1="18" y1="9" x2="18" y2="18"/></svg>' +
              '</button>' +
              '<button type="button" class="wb-card-quick-btn" data-quick-view="' + esc(p.id) + '" aria-label="Quick view ' + esc(p.name) + '">Quick View</button>' +
            '</div>' +
            '<div class="wb-card-body">' +
              '<div class="wb-card-meta">' +
                '<span class="wb-card-meta-path">' +
                  '<span>' + esc(p.wbCategory) + '</span>' +
                  '<span class="wb-card-meta-sep" aria-hidden="true">·</span>' +
                  '<span>' + esc(p.subcategory) + '</span>' +
                '</span>' +
                '<span class="wb-card-quality">' + esc(p.qualityGrade || 'Botanical Reserve') + '</span>' +
              '</div>' +
              '<button type="button" class="wb-card-title" data-wb-details="' + esc(p.id) + '">' + esc(p.name) + '</button>' +
              '<p class="wb-card-desc">' + esc(p.description) + '</p>' +
              '<div class="wb-card-rating">' +
                '<span class="wb-stars" aria-hidden="true">' + renderStars(p.rating) + '</span>' +
                '<span>' + Number(p.rating).toFixed(1) + ' (' + revCount + ' reviews)</span>' +
              '</div>' +
              '<div class="wb-card-pricing">' +
                '<span class="wb-price-now">' + formatMoney(p.price) + '</span>' +
                (p.originalPrice > p.price ? '<span class="wb-price-old">' + formatMoney(p.originalPrice) + '</span>' : '') +
                '<span class="wb-price-size">' + esc(p.size) + '</span>' +
              '</div>' +
              '<div class="wb-card-actions">' +
                '<button type="button" class="wb-btn-primary" data-wb-cart="' + esc(p.id) + '">Add to Cart</button>' +
                '<button type="button" class="wb-btn-outline" data-wb-details="' + esc(p.id) + '" aria-label="Details and reviews for ' + esc(p.name) + '">Details</button>' +
              '</div>' +
            '</div>' +
          '</article>'
        );
      }).join('');

      if (window.NayzoraCompare && window.NayzoraCompare.syncAllUI) {
        window.NayzoraCompare.syncAllUI();
      }

      // Pagination controls
      if (shownItems.length < totalMatches) {
        var remaining = totalMatches - shownItems.length;
        var activeScope = state.category === 'All'
          ? (state.subcategory === 'All' ? 'Girls & Women Beauty & Personal Care' : state.subcategory)
          : (state.subcategory === 'All' ? state.category : state.category + ' · ' + state.subcategory);
        paginationEl.innerHTML =
          '<p class="wb-pagination-note">Viewing ' + shownItems.length + ' of ' + totalMatches + ' products in ' + esc(activeScope) + '</p>' +
          '<button type="button" class="wb-btn-primary" id="wbLoadMoreBtn">Load ' + Math.min(PAGE_STEP, remaining) + ' More Products</button>' +
          '<button type="button" class="wb-btn-outline" id="wbShowAllBtn">Show All ' + totalMatches + ' Products</button>';

        document.getElementById('wbLoadMoreBtn').addEventListener('click', function () {
          state.visibleLimit += PAGE_STEP;
          renderGrid();
        });
        document.getElementById('wbShowAllBtn').addEventListener('click', function () {
          state.visibleLimit = totalMatches;
          renderGrid();
        });
      } else {
        paginationEl.innerHTML = totalMatches > PAGE_STEP
          ? '<p class="wb-pagination-note">All ' + totalMatches + ' products displayed.</p>' +
            '<button type="button" class="wb-btn-outline" id="wbCollapseBtn">Show Compact View</button>'
          : '';
        var collapseBtn = document.getElementById('wbCollapseBtn');
        if (collapseBtn) {
          collapseBtn.addEventListener('click', function () {
            state.visibleLimit = PAGE_STEP;
            renderGrid();
            mount.scrollIntoView({ behavior: 'smooth', block: 'start' });
          });
        }
      }
    }

    function updateTabStates() {
      tabsContainer.querySelectorAll('.wb-cat-tab').forEach(function (tab) {
        var isActive = tab.getAttribute('data-wb-cat') === state.category;
        tab.classList.toggle('active', isActive);
        tab.setAttribute('aria-selected', isActive ? 'true' : 'false');
      });
    }

    function openDetailModal(productId) {
      var product = allProducts.find(function (p) { return p.id === productId; });
      if (!product) return;
      state.activeModalProductId = product.id;

      var discount = Data.getDiscountPercent(product.price, product.originalPrice);
      var inWish = getWishlistIds().indexOf(product.id) !== -1;
      var reviews = getProductReviews(product);
      var totalCount = getDisplayReviewCount(product);

      var qualityProfile = window.NayzoraLogic && window.NayzoraLogic.getProductQualityProfile
        ? window.NayzoraLogic.getProductQualityProfile(product)
        : {
            grade: product.qualityGrade || 'Botanical Reserve',
            standardCode: 'Cold-Pressed Reserve',
            puritySeal: '100% Botanical Actives · Small-Batch · Cruelty-Free',
            checks: ['Batch Freshness & Seal Verified', '100% Cruelty-Free & Clean Sourced']
          };
      var qualitySlug = String(qualityProfile.grade || 'Botanical Reserve').toLowerCase().replace(/\s+/g, '-');

      var modalContent = document.getElementById('wbModalContent');
      modalContent.innerHTML =
        '<div class="wb-modal-top">' +
          '<div class="wb-modal-media">' +
            '<img src="' + esc(product.image) + '" alt="' + esc(product.name) + '" referrerpolicy="no-referrer">' +
          '</div>' +
          '<div class="wb-modal-info">' +
            '<div class="wb-card-meta">' +
              '<span>' + esc(product.brand) + '</span>' +
              '<span class="wb-card-meta-sep">·</span>' +
              '<span>' + esc(product.wbCategory) + '</span>' +
              '<span class="wb-card-meta-sep">·</span>' +
              '<span>' + esc(product.subcategory) + '</span>' +
            '</div>' +
            '<h3 class="wb-modal-title">' + esc(product.name) + '</h3>' +
            '<div class="wb-card-rating" style="margin-bottom:2px">' +
              '<span class="wb-stars">' + renderStars(product.rating) + '</span>' +
              '<span>' + Number(product.rating).toFixed(1) + ' out of 5 · ' + totalCount + ' customer reviews · ' + esc(product.size) + '</span>' +
            '</div>' +
            '<div class="wb-modal-price-row">' +
              '<span class="wb-price-now">' + formatMoney(product.price) + '</span>' +
              (product.originalPrice > product.price ? '<span class="wb-price-old">' + formatMoney(product.originalPrice) + '</span>' : '') +
              (discount > 0 ? '<span class="wb-modal-save">Save ' + discount + '%</span>' : '') +
            '</div>' +
            '<p class="wb-modal-desc">' + esc(product.description) + '</p>' +
            '<ul class="wb-modal-benefits">' +
              (product.benefits || []).map(function (b) { return '<li>' + esc(b) + '</li>'; }).join('') +
            '</ul>' +
            '<p class="wb-modal-ingredients"><strong>Key Ingredients / Notes:</strong> ' + esc(product.ingredients) + '</p>' +
            '<div class="wb-quality-assurance" data-testid="wb-quality-assurance">' +
              '<div class="wb-quality-assurance-head">' +
                '<span class="quality-badge quality-' + esc(qualitySlug) + '">' + esc(qualityProfile.grade) + '</span>' +
                '<span class="wb-quality-assurance-code">' + esc(qualityProfile.standardCode) + '</span>' +
              '</div>' +
              '<p class="wb-quality-assurance-seal">' + esc(qualityProfile.puritySeal) + '</p>' +
              '<ul class="wb-quality-assurance-checks">' +
                (qualityProfile.checks || []).map(function (chk) { return '<li>' + esc(chk) + '</li>'; }).join('') +
              '</ul>' +
            '</div>' +
            '<div class="wb-modal-cta-row">' +
              '<button type="button" class="wb-btn-primary" id="wbModalAddCartBtn">Add to Cart</button>' +
              '<button type="button" class="wb-btn-outline" id="wbModalWishBtn">' + (inWish ? 'Saved in Wishlist' : 'Add to Wishlist') + '</button>' +
              '<button type="button" class="wb-btn-outline' + (window.NayzoraCompare && window.NayzoraCompare.isInCompare(product.id) ? ' active' : '') + '" data-compare-toggle="' + esc(product.id) + '" data-compare-label>' + (window.NayzoraCompare && window.NayzoraCompare.isInCompare(product.id) ? 'Comparing ✓' : 'Compare') + '</button>' +
              '<a href="product-details.html?id=' + encodeURIComponent(product.id) + '" class="wb-btn-outline">Full Product Page</a>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="wb-modal-reviews">' +
          '<div class="wb-reviews-grid-modal">' +
            '<div>' +
              '<h4 class="wb-reviews-heading">Customer Reviews (' + reviews.length + ' featured of ' + totalCount + ')</h4>' +
              '<div class="wb-review-list" id="wbModalReviewList">' +
                reviews.map(function (r) {
                  return (
                    '<div class="wb-review-item">' +
                      '<div class="wb-review-item-head">' +
                        '<span class="wb-stars">' + renderStars(r.rating) + '</span>' +
                        '<span style="font-size:0.75rem;color:var(--wb-muted)">' + esc(r.createdAt || 'Recent') + '</span>' +
                      '</div>' +
                      '<div class="wb-review-item-title">' + esc(r.title) + '</div>' +
                      '<p class="wb-review-item-body">' + esc(r.comment) + '</p>' +
                      '<div class="wb-review-item-meta">' + esc(r.author) + (r.verified ? ' · Verified Buyer' : '') + '</div>' +
                    '</div>'
                  );
                }).join('') +
              '</div>' +
            '</div>' +
            '<form class="wb-review-form" id="wbReviewForm" novalidate>' +
              '<h4>Write a Customer Review</h4>' +
              '<input type="text" id="wbRevAuthor" placeholder="Your full name" aria-label="Your name" required>' +
              '<select id="wbRevRating" aria-label="Star rating">' +
                '<option value="5">★★★★★ — 5 Stars (Loved it)</option>' +
                '<option value="4">★★★★☆ — 4 Stars (Very good)</option>' +
                '<option value="3">★★★☆☆ — 3 Stars (Good)</option>' +
                '<option value="2">★★☆☆☆ — 2 Stars (Fair)</option>' +
                '<option value="1">★☆☆☆☆ — 1 Star (Not for me)</option>' +
              '</select>' +
              '<input type="text" id="wbRevTitle" placeholder="Headline for your review" aria-label="Review headline" required>' +
              '<textarea id="wbRevComment" placeholder="Share how this product felt and performed..." aria-label="Review comment" required></textarea>' +
              '<button type="submit" class="wb-btn-primary">Submit Review</button>' +
              '<div class="wb-review-feedback" id="wbRevFeedback"></div>' +
            '</form>' +
          '</div>' +
        '</div>';

      document.getElementById('wbModalAddCartBtn').addEventListener('click', function () {
        ensureProductInStore(product);
        if (window.NayzoraCart) window.NayzoraCart.addToCart(product.id, 1);
      });

      document.getElementById('wbModalWishBtn').addEventListener('click', function () {
        ensureProductInStore(product);
        if (window.NayzoraWishlist) {
          var nowSaved = window.NayzoraWishlist.toggleWishlist(product.id);
          this.textContent = nowSaved ? 'Saved in Wishlist' : 'Add to Wishlist';
          syncWishlistButtons(product.id, nowSaved);
        }
      });

      var fullPageLink = modalContent.querySelector('a[href^="product-details.html"]');
      if (fullPageLink) {
        fullPageLink.addEventListener('click', function () {
          ensureProductInStore(product);
        });
      }

      document.getElementById('wbReviewForm').addEventListener('submit', function (e) {
        e.preventDefault();
        var author = document.getElementById('wbRevAuthor').value.trim();
        var rating = parseInt(document.getElementById('wbRevRating').value, 10) || 5;
        var title = document.getElementById('wbRevTitle').value.trim();
        var comment = document.getElementById('wbRevComment').value.trim();
        var fb = document.getElementById('wbRevFeedback');

        if (!author || !title || comment.length < 6) {
          fb.className = 'wb-review-feedback error';
          fb.textContent = 'Please enter your name, headline, and a short review.';
          return;
        }

        var existingUserRevs = getStoredUserReviews();
        existingUserRevs.unshift({
          id: 'WBR-U-' + Date.now(),
          productId: product.id,
          author: author,
          rating: rating,
          title: title,
          comment: comment,
          verified: true,
          createdAt: new Date().toISOString().slice(0, 10)
        });
        saveStoredUserReviews(existingUserRevs);
        renderGrid();
        openDetailModal(product.id);
        if (window.NayzoraApp) window.NayzoraApp.showToast('Thank you! Your review has been published.');
      });

      modalEl.classList.add('open');
      modalEl.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    }

    function closeDetailModal() {
      modalEl.classList.remove('open');
      modalEl.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      state.activeModalProductId = null;
    }

    function syncWishlistButtons(productId, added) {
      mount.querySelectorAll('[data-wb-wish="' + productId + '"]').forEach(function (btn) {
        btn.classList.toggle('active', added);
      });
    }

    // Event bindings
    tabsContainer.addEventListener('click', function (e) {
      var tab = e.target.closest('[data-wb-cat]');
      if (!tab) return;
      state.category = tab.getAttribute('data-wb-cat');
      state.subcategory = 'All';
      state.visibleLimit = state.category === 'All' ? PAGE_STEP : 20;
      updateTabStates();
      renderSubcategories();
      renderGrid();
    });

    if (subcatWrap) {
      subcatWrap.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-wb-subcat]');
        if (!btn) return;
        state.subcategory = btn.getAttribute('data-wb-subcat') || 'All';
        if (state.category === 'All' && state.subcategory !== 'All') {
          state.category = 'Creams & Facials';
          updateTabStates();
        }
        state.visibleLimit = 20;
        renderSubcategories();
        renderGrid();
      });
    }

    searchInput.addEventListener('input', function () {
      state.search = searchInput.value;
      state.visibleLimit = state.search.trim() ? 24 : PAGE_STEP;
      renderGrid();
    });

    searchClear.addEventListener('click', function () {
      state.search = '';
      searchInput.value = '';
      state.visibleLimit = PAGE_STEP;
      renderGrid();
      searchInput.focus();
    });

    if (qualitySelect) {
      qualitySelect.addEventListener('change', function () {
        state.quality = qualitySelect.value || 'All';
        state.visibleLimit = state.quality === 'All' ? PAGE_STEP : 24;
        renderGrid();
      });
    }

    sortSelect.addEventListener('change', function () {
      state.sort = sortSelect.value;
      renderGrid();
    });

    mount.addEventListener('click', function (e) {
      var cartBtn = e.target.closest('[data-wb-cart]');
      if (cartBtn) {
        var pid = cartBtn.getAttribute('data-wb-cart');
        var prodToAdd = allProducts.find(function (p) { return p.id === pid; });
        ensureProductInStore(prodToAdd);
        if (window.NayzoraCart) window.NayzoraCart.addToCart(pid, 1);
        return;
      }

      var wishBtn = e.target.closest('[data-wb-wish]');
      if (wishBtn) {
        var wid = wishBtn.getAttribute('data-wb-wish');
        var prodToWish = allProducts.find(function (p) { return p.id === wid; });
        ensureProductInStore(prodToWish);
        if (window.NayzoraWishlist) {
          var added = window.NayzoraWishlist.toggleWishlist(wid);
          syncWishlistButtons(wid, added);
        }
        return;
      }

      var detailBtn = e.target.closest('[data-wb-details]');
      if (detailBtn) {
        openDetailModal(detailBtn.getAttribute('data-wb-details'));
      }
    });

    var wbAddBtn = document.getElementById('wbAddProductBtn');
    if (wbAddBtn) {
      wbAddBtn.addEventListener('click', function () {
        if (window.NayzoraProducts && window.NayzoraProducts.openAddProductModal) {
          window.NayzoraProducts.openAddProductModal({
            wbCategory: state.category !== 'All' ? state.category : 'Creams & Facials',
            subcategory: state.subcategory !== 'All' ? state.subcategory : ''
          });
        } else {
          window.location.href = 'shop.html?add=1';
        }
      });
    }

    document.addEventListener('nayzora:products-updated', function (ev) {
      var created = ev && ev.detail && ev.detail.product;
      allProducts = loadWomensProducts(Data);
      recomputeCategoryCounts();
      if (created && created.wbCategory && Data.CATEGORIES.indexOf(created.wbCategory) !== -1) {
        state.category = created.wbCategory;
        state.subcategory = 'All';
        state.sort = 'newest';
        state.visibleLimit = 20;
        if (sortSelect) sortSelect.value = 'newest';
      }
      updateTabStates();
      renderSubcategories();
      renderGrid();
    });

    document.getElementById('wbModalCloseBtn').addEventListener('click', closeDetailModal);
    modalEl.addEventListener('click', function (e) {
      if (e.target === modalEl) closeDetailModal();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && modalEl.classList.contains('open')) closeDetailModal();
    });

    renderSubcategories();
    renderGrid();
  }

  document.addEventListener('DOMContentLoaded', initWomensBeautySection);
})(window, document);
