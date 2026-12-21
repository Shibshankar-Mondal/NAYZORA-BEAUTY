/**
 * NAYZORA BEAUTY — Side-by-Side Product Comparison Manager & Modal
 * Compares ingredients, key benefits, price, quality tier, ratings, and ritual usage
 * across up to 4 beauty products from both the main storefront and Girls & Women catalog.
 */
(function (window, document) {
  'use strict';

  var Storage = window.NayzoraStorage;
  var Logic = window.NayzoraLogic;
  var MAX_ITEMS = (Logic && Logic.MAX_COMPARE_ITEMS) || 4;

  var viewState = {
    isOpen: false,
    highlightDiffs: false,
    sharedOnlyIngredients: false,
    pickerOpen: false,
    pickerQuery: ''
  };

  function esc(str) {
    return String(str === null || str === undefined ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatPrice(amount) {
    var settings = Storage ? Storage.getData(Storage.KEYS.SETTINGS, Storage.DEFAULTS.SETTINGS) : { currency: '₹' };
    var symbol = (settings && settings.currency) || '₹';
    return Logic && Logic.formatCurrency
      ? Logic.formatCurrency(amount, symbol)
      : (symbol + Math.round(Number(amount) || 0).toLocaleString('en-IN'));
  }

  function renderStars(rating) {
    var r = Math.round(Number(rating) || 0);
    var out = '';
    for (var i = 1; i <= 5; i++) {
      out += i <= r ? '★' : '☆';
    }
    return out;
  }

  function getCompareIds() {
    if (!Storage) return [];
    var key = Storage.KEYS.COMPARE || 'nayzora_compare';
    var ids = Storage.getData(key, []);
    return Array.isArray(ids) ? ids.filter(Boolean).map(String).slice(0, MAX_ITEMS) : [];
  }

  function saveCompareIds(ids) {
    if (!Storage) return;
    var key = Storage.KEYS.COMPARE || 'nayzora_compare';
    Storage.saveData(key, (Array.isArray(ids) ? ids : []).slice(0, MAX_ITEMS));
    syncAllUI();
  }

  function getAllCatalogProducts() {
    var map = {};
    var out = [];
    var stored = Storage ? Storage.getData(Storage.KEYS.PRODUCTS, []) : [];
    if (Array.isArray(stored)) {
      stored.forEach(function (p) {
        if (!p || !p.id || p.status === 'Inactive') return;
        var id = String(p.id);
        if (!map[id]) {
          map[id] = p;
          out.push(p);
        }
      });
    }
    if (window.NayzoraWomensBeautyData && Array.isArray(window.NayzoraWomensBeautyData.PRODUCTS)) {
      window.NayzoraWomensBeautyData.PRODUCTS.forEach(function (p) {
        if (!p || !p.id) return;
        var id = String(p.id);
        if (!map[id]) {
          map[id] = p;
          out.push(p);
        }
      });
    }
    return out;
  }

  function findProductById(productId) {
    var target = String(productId || '');
    if (!target) return null;
    if (window.NayzoraProducts && window.NayzoraProducts.getProductById) {
      var found = window.NayzoraProducts.getProductById(target);
      if (found) return found;
    }
    return getAllCatalogProducts().find(function (p) { return String(p.id) === target; }) || null;
  }

  function ensurePersisted(product) {
    if (!product || !product.id || !Storage) return;
    var list = Storage.getData(Storage.KEYS.PRODUCTS, []);
    if (!Array.isArray(list)) list = [];
    if (list.some(function (p) { return String(p.id) === String(product.id); })) return;
    list.push({
      id: product.id,
      sku: product.sku || product.id,
      name: product.name,
      brand: product.brand || 'NAYZORA BEAUTY',
      category: product.category || 'Skincare',
      wbCategory: product.wbCategory || '',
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

  function getComparedProducts() {
    var ids = getCompareIds();
    var resolved = [];
    ids.forEach(function (id) {
      var prod = findProductById(id);
      if (prod) resolved.push(prod);
    });
    return resolved;
  }

  function isInCompare(productId) {
    return getCompareIds().indexOf(String(productId || '')) !== -1;
  }

  function toast(msg, type) {
    if (window.NayzoraApp && window.NayzoraApp.showToast) {
      window.NayzoraApp.showToast(msg, type);
    }
  }

  function toggleCompare(productId, optionalProductObj) {
    var id = String(productId || '').trim();
    if (!id) return false;
    var current = getCompareIds();
    var result = Logic && Logic.toggleCompareId
      ? Logic.toggleCompareId(current, id, MAX_ITEMS)
      : { ids: current, added: false, removed: false, limitReached: false };

    if (result.limitReached) {
      toast('Compare up to ' + MAX_ITEMS + ' beauty products at a time. Remove one to add another.', 'error');
      return false;
    }

    if (result.added) {
      var prod = optionalProductObj || findProductById(id);
      if (prod) ensurePersisted(prod);
      saveCompareIds(result.ids);
      toast('Added' + (prod ? ' ' + prod.name : '') + ' to compare (' + result.ids.length + '/' + MAX_ITEMS + ').');
      if (viewState.isOpen) renderModal();
      return true;
    }

    if (result.removed) {
      saveCompareIds(result.ids);
      toast('Removed from comparison.');
      if (viewState.isOpen) renderModal();
      return false;
    }

    return false;
  }

  function removeCompare(productId) {
    var id = String(productId || '').trim();
    var next = getCompareIds().filter(function (existing) { return existing !== id; });
    saveCompareIds(next);
    if (viewState.isOpen) renderModal();
  }

  function clearCompare() {
    saveCompareIds([]);
    if (viewState.isOpen) renderModal();
    toast('Comparison tray cleared.');
  }

  function isWinner(idsArr, singleId, targetId) {
    if (Array.isArray(idsArr)) return idsArr.indexOf(targetId) !== -1;
    return singleId === targetId;
  }

  function syncButtonsAndBadges() {
    var ids = getCompareIds();
    var count = ids.length;

    var badge = document.getElementById('headerCompareCount');
    if (badge) {
      badge.textContent = String(count);
      badge.classList.toggle('empty', count === 0);
    }

    document.querySelectorAll('[data-compare-toggle]').forEach(function (btn) {
      var pid = String(btn.getAttribute('data-compare-toggle') || '');
      var active = ids.indexOf(pid) !== -1;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      if (btn.id === 'pdpCompareBtn' || btn.hasAttribute('data-compare-label')) {
        btn.textContent = active ? 'Comparing ✓' : 'Compare';
      } else if (btn.classList.contains('qv-compare-btn')) {
        btn.textContent = active ? 'Comparing ✓' : 'Compare';
      } else {
        var prodName = btn.getAttribute('data-product-name') || 'product';
        btn.setAttribute('aria-label', (active ? 'Remove ' : 'Add ') + prodName + (active ? ' from comparison' : ' to comparison'));
        btn.setAttribute('title', active ? 'Remove from comparison' : 'Compare product');
      }
    });
  }

  function ensureDockElement() {
    var dock = document.getElementById('nayzoraCompareDock');
    if (dock) return dock;

    dock = document.createElement('aside');
    dock.id = 'nayzoraCompareDock';
    dock.className = 'compare-dock';
    dock.setAttribute('aria-label', 'Product comparison tray');
    dock.setAttribute('aria-hidden', 'true');
    dock.setAttribute('data-testid', 'compare-dock');
    document.body.appendChild(dock);

    dock.addEventListener('click', function (e) {
      var removeBtn = e.target.closest('[data-dock-remove]');
      if (removeBtn) {
        removeCompare(removeBtn.getAttribute('data-dock-remove'));
        return;
      }
      if (e.target.closest('[data-dock-clear]')) {
        clearCompare();
        return;
      }
      if (e.target.closest('[data-dock-open]')) {
        openModal();
      }
    });

    return dock;
  }

  function renderDock() {
    var products = getComparedProducts();
    var dock = ensureDockElement();

    if (!products.length) {
      dock.classList.remove('open');
      dock.setAttribute('aria-hidden', 'true');
      dock.innerHTML = '';
      document.body.classList.remove('has-compare-dock');
      return;
    }

    var slotsHtml = '';
    for (var i = 0; i < MAX_ITEMS; i++) {
      var p = products[i];
      if (p) {
        slotsHtml +=
          '<div class="compare-dock-item" data-dock-item="' + esc(p.id) + '">' +
            '<img src="' + esc(p.image) + '" alt="' + esc(p.name) + '" onerror="window.NayzoraApp && window.NayzoraApp.handleImgError(this)">' +
            '<div class="compare-dock-item-meta">' +
              '<span class="compare-dock-item-name">' + esc(p.name) + '</span>' +
              '<span class="compare-dock-item-price tabular-nums">' + formatPrice(p.price) + '</span>' +
            '</div>' +
            '<button type="button" class="compare-dock-remove" data-dock-remove="' + esc(p.id) + '" aria-label="Remove ' + esc(p.name) + ' from comparison">×</button>' +
          '</div>';
      } else {
        slotsHtml +=
          '<button type="button" class="compare-dock-slot-empty" data-dock-open aria-label="Add product to compare">' +
            '<span>+ Add</span>' +
          '</button>';
      }
    }

    dock.innerHTML =
      '<div class="compare-dock-inner">' +
        '<div class="compare-dock-head">' +
          '<span class="compare-dock-kicker">Compare</span>' +
          '<span class="compare-dock-count tabular-nums">' + products.length + ' / ' + MAX_ITEMS + '</span>' +
        '</div>' +
        '<div class="compare-dock-slots">' + slotsHtml + '</div>' +
        '<div class="compare-dock-actions">' +
          '<button type="button" class="btn btn-primary btn-sm compare-dock-cta" data-dock-open>' +
            'Compare Now (' + products.length + ')' +
          '</button>' +
          '<button type="button" class="compare-dock-clear" data-dock-clear>Clear</button>' +
        '</div>' +
      '</div>';

    dock.classList.add('open');
    dock.setAttribute('aria-hidden', 'false');
    document.body.classList.add('has-compare-dock');
  }

  function ensureModalElement() {
    var modal = document.getElementById('nayzoraCompareModal');
    if (modal) return modal;

    modal = document.createElement('div');
    modal.id = 'nayzoraCompareModal';
    modal.className = 'modal-overlay compare-modal-overlay';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-label', 'Side-by-Side Product Comparison');
    modal.setAttribute('aria-hidden', 'true');
    modal.setAttribute('data-compare-state', 'closed');
    modal.innerHTML =
      '<div class="modal-dialog compare-dialog">' +
        '<div id="nayzoraCompareModalBody" class="compare-dialog-inner"></div>' +
      '</div>';
    document.body.appendChild(modal);

    modal.addEventListener('click', function (e) {
      if (e.target === modal || e.target.closest('[data-compare-close]')) {
        closeModal();
        return;
      }

      var rmBtn = e.target.closest('[data-compare-remove]');
      if (rmBtn) {
        removeCompare(rmBtn.getAttribute('data-compare-remove'));
        return;
      }

      var addCmpBtn = e.target.closest('[data-compare-quick-add]');
      if (addCmpBtn) {
        var qid = addCmpBtn.getAttribute('data-compare-quick-add');
        toggleCompare(qid);
        viewState.pickerOpen = false;
        viewState.pickerQuery = '';
        renderModal();
        return;
      }

      var cartBtn = e.target.closest('[data-compare-add-cart]');
      if (cartBtn) {
        var cid = cartBtn.getAttribute('data-compare-add-cart');
        var prod = findProductById(cid);
        if (prod) ensurePersisted(prod);
        if (window.NayzoraCart) {
          window.NayzoraCart.addToCart(cid, 1);
          cartBtn.textContent = 'Added ✓';
          window.setTimeout(function () {
            if (cartBtn && cartBtn.isConnected) cartBtn.textContent = 'Add to Cart';
          }, 1400);
        }
        return;
      }

      if (e.target.closest('[data-compare-clear-all]')) {
        clearCompare();
        return;
      }

      if (e.target.closest('[data-compare-toggle-picker]')) {
        viewState.pickerOpen = !viewState.pickerOpen;
        renderModal();
        if (viewState.pickerOpen) {
          var searchEl = document.getElementById('comparePickerSearch');
          if (searchEl) searchEl.focus();
        }
        return;
      }
    });

    modal.addEventListener('change', function (e) {
      if (e.target.id === 'compareDiffToggle') {
        viewState.highlightDiffs = Boolean(e.target.checked);
        renderModal();
      } else if (e.target.id === 'compareSharedIngToggle') {
        viewState.sharedOnlyIngredients = Boolean(e.target.checked);
        renderModal();
      }
    });

    modal.addEventListener('input', function (e) {
      if (e.target.id === 'comparePickerSearch') {
        viewState.pickerQuery = e.target.value;
        updatePickerResults();
      }
    });

    return modal;
  }

  function getSuggestedProducts(excludeIds, preferredCategory, limit) {
    var all = getAllCatalogProducts();
    var excluded = {};
    (excludeIds || []).forEach(function (id) { excluded[String(id)] = true; });
    var pref = String(preferredCategory || '').toLowerCase();

    var candidates = all.filter(function (p) { return !excluded[String(p.id)]; });
    candidates.sort(function (a, b) {
      var aMatch = pref && String(a.wbCategory || a.category || '').toLowerCase() === pref ? 1 : 0;
      var bMatch = pref && String(b.wbCategory || b.category || '').toLowerCase() === pref ? 1 : 0;
      if (bMatch !== aMatch) return bMatch - aMatch;
      return (Number(b.reviewCount) || 0) - (Number(a.reviewCount) || 0);
    });
    return candidates.slice(0, limit || 6);
  }

  function renderPickerResultsMarkup() {
    var ids = getCompareIds();
    var excluded = {};
    ids.forEach(function (id) { excluded[id] = true; });
    var q = String(viewState.pickerQuery || '').trim().toLowerCase();
    var matches = getAllCatalogProducts().filter(function (p) {
      if (excluded[String(p.id)]) return false;
      if (!q) return true;
      var hay = [p.name, p.brand, p.category, p.wbCategory, p.subcategory, p.ingredients].join(' ').toLowerCase();
      return hay.indexOf(q) !== -1;
    }).slice(0, 8);

    if (!matches.length) {
      return '<div class="compare-picker-empty">No matching products found.</div>';
    }

    return matches.map(function (p) {
      return (
        '<button type="button" class="compare-picker-item" data-compare-quick-add="' + esc(p.id) + '">' +
          '<img src="' + esc(p.image) + '" alt="' + esc(p.name) + '" onerror="window.NayzoraApp && window.NayzoraApp.handleImgError(this)">' +
          '<span class="compare-picker-meta">' +
            '<strong>' + esc(p.name) + '</strong>' +
            '<span>' + esc(p.wbCategory || p.category || '') + ' · ' + formatPrice(p.price) + '</span>' +
          '</span>' +
          '<span class="compare-picker-plus">+ Add</span>' +
        '</button>'
      );
    }).join('');
  }

  function updatePickerResults() {
    var listEl = document.getElementById('comparePickerList');
    if (listEl) listEl.innerHTML = renderPickerResultsMarkup();
  }

  function renderSuggestionsGrid(excludeIds, preferredCategory, headingText) {
    var suggestions = getSuggestedProducts(excludeIds, preferredCategory, 4);
    if (!suggestions.length) return '';
    return (
      '<div class="compare-suggestions">' +
        '<h3>' + esc(headingText || 'Popular rituals to compare') + '</h3>' +
        '<div class="compare-suggestions-grid">' +
          suggestions.map(function (p) {
            return (
              '<div class="compare-suggestion-card">' +
                '<img src="' + esc(p.image) + '" alt="' + esc(p.name) + '" onerror="window.NayzoraApp && window.NayzoraApp.handleImgError(this)">' +
                '<div class="compare-suggestion-info">' +
                  '<span class="compare-suggestion-cat">' + esc(p.wbCategory || p.category || 'Beauty') + '</span>' +
                  '<strong>' + esc(p.name) + '</strong>' +
                  '<span class="compare-suggestion-price tabular-nums">' + formatPrice(p.price) + ' · ' + Number(p.rating || 4.8).toFixed(1) + '★</span>' +
                '</div>' +
                '<button type="button" class="btn btn-outline btn-sm" data-compare-quick-add="' + esc(p.id) + '">+ Add</button>' +
              '</div>'
            );
          }).join('') +
        '</div>' +
      '</div>'
    );
  }

  function renderModal() {
    var modal = ensureModalElement();
    var body = document.getElementById('nayzoraCompareModalBody');
    if (!body) return;

    var prevScroll = body.querySelector('.compare-modal-scroll');
    var savedScrollTop = prevScroll ? prevScroll.scrollTop : 0;

    var products = getComparedProducts();
    var matrix = Logic && Logic.buildProductComparisonMatrix
      ? Logic.buildProductComparisonMatrix(products)
      : { items: [], count: 0, highlights: {}, priceSpread: { min: 0, max: 0, diff: 0 }, ingredientMatrix: [], sharedIngredients: [] };

    var items = matrix.items;
    var hl = matrix.highlights || {};
    var canAddMore = items.length < MAX_ITEMS;

    var headerHtml =
      '<div class="compare-modal-header">' +
        '<div class="compare-modal-heading">' +
          '<span class="section-kicker" style="margin-bottom:4px">Ritual Comparison Atelier</span>' +
          '<h2>Compare Beauty Products <span class="compare-heading-count tabular-nums">(' + items.length + '/' + MAX_ITEMS + ')</span></h2>' +
        '</div>' +
        '<div class="compare-modal-toolbar">' +
          (items.length >= 2
            ? '<label class="compare-toggle-control">' +
                '<input type="checkbox" id="compareDiffToggle"' + (viewState.highlightDiffs ? ' checked' : '') + '>' +
                '<span>Highlight Differences</span>' +
              '</label>'
            : '') +
          (canAddMore && items.length > 0
            ? '<button type="button" class="btn btn-outline btn-sm" data-compare-toggle-picker aria-expanded="' + (viewState.pickerOpen ? 'true' : 'false') + '">+ Add Product</button>'
            : '') +
          (items.length > 0
            ? '<button type="button" class="compare-toolbar-clear" data-compare-clear-all>Clear All</button>'
            : '') +
          '<button type="button" class="modal-close compare-close-btn" data-compare-close aria-label="Close product comparison">×</button>' +
        '</div>' +
      '</div>';

    var pickerHtml = '';
    if (viewState.pickerOpen && canAddMore) {
      pickerHtml =
        '<div class="compare-picker-panel" role="region" aria-label="Add product to comparison">' +
          '<div class="compare-picker-search-wrap">' +
            '<input type="search" id="comparePickerSearch" class="form-control" placeholder="Search by product name, ingredient, or category..." value="' + esc(viewState.pickerQuery) + '" aria-label="Search products to compare">' +
          '</div>' +
          '<div class="compare-picker-list" id="comparePickerList">' +
            renderPickerResultsMarkup() +
          '</div>' +
        '</div>';
    }

    var contentHtml = '';
    if (items.length === 0) {
      contentHtml =
        '<div class="compare-empty-state" data-testid="compare-empty-state">' +
          '<h3>Build your side-by-side ritual comparison</h3>' +
          '<p>Select up to ' + MAX_ITEMS + ' beauty essentials from anywhere in the shop to compare key ingredients, benefits, quality standards, and prices side by side.</p>' +
          '<div class="compare-empty-cta">' +
            '<a href="shop.html" class="btn btn-primary" data-compare-close>Browse Full Catalog</a>' +
          '</div>' +
          renderSuggestionsGrid([], '', 'Start comparing popular favorites') +
        '</div>';
    } else {
      var sharedKeySet = {};
      (matrix.sharedIngredients || []).forEach(function (row) { sharedKeySet[row.key] = true; });

      var visibleIngRows = viewState.sharedOnlyIngredients
        ? matrix.ingredientMatrix.filter(function (row) { return row.isShared; })
        : matrix.ingredientMatrix.slice(0, 14);

      var summaryStatsHtml = '';
      if (items.length >= 2) {
        summaryStatsHtml =
          '<div class="compare-summary-strip">' +
            '<div class="compare-stat">' +
              '<span class="compare-stat-label">Price Range</span>' +
              '<strong class="tabular-nums">' + formatPrice(matrix.priceSpread.min) + ' – ' + formatPrice(matrix.priceSpread.max) + '</strong>' +
              (matrix.priceSpread.diff > 0
                ? '<span class="compare-stat-sub">Difference: ' + formatPrice(matrix.priceSpread.diff) + '</span>'
                : '<span class="compare-stat-sub">Same price</span>') +
            '</div>' +
            '<div class="compare-stat">' +
              '<span class="compare-stat-label">Shared Actives</span>' +
              '<strong class="tabular-nums">' + matrix.sharedIngredients.length + ' shared</strong>' +
              '<span class="compare-stat-sub">' + (matrix.uniqueIngredientCount || 0) + ' unique ingredients</span>' +
            '</div>' +
            '<div class="compare-stat">' +
              '<span class="compare-stat-label">Items Compared</span>' +
              '<strong class="tabular-nums">' + items.length + ' products</strong>' +
              '<span class="compare-stat-sub">' + (canAddMore ? (MAX_ITEMS - items.length) + ' open slot' + (MAX_ITEMS - items.length === 1 ? '' : 's') : 'Comparison full') + '</span>' +
            '</div>' +
          '</div>';
      } else {
        summaryStatsHtml =
          '<div class="compare-single-banner">' +
            '<span>Add at least 1 more product to compare ingredients, benefits, and price side by side.</span>' +
            '<button type="button" class="btn btn-outline btn-sm" data-compare-toggle-picker>+ Add 2nd Product</button>' +
          '</div>';
      }

      var tableColHeaders = items.map(function (it) {
        var badges = [];
        if (isWinner(hl.lowestPriceIds, hl.lowestPriceId, it.id)) badges.push('<span class="compare-winner-tag is-price">Best Price</span>');
        if (isWinner(hl.highestRatedIds, hl.highestRatedId, it.id)) badges.push('<span class="compare-winner-tag is-rating">Top Rated</span>');
        if (isWinner(hl.topQualityIds, hl.topQualityId, it.id)) badges.push('<span class="compare-winner-tag is-quality">Highest Tier</span>');

        return (
          '<th scope="col" class="compare-col-head" data-compare-col="' + esc(it.id) + '">' +
            '<button type="button" class="compare-col-remove" data-compare-remove="' + esc(it.id) + '" aria-label="Remove ' + esc(it.name) + '">×</button>' +
            '<a href="product-details.html?id=' + encodeURIComponent(it.id) + '" class="compare-col-img-wrap">' +
              '<img src="' + esc(it.image) + '" alt="' + esc(it.name) + '" onerror="window.NayzoraApp && window.NayzoraApp.handleImgError(this)">' +
            '</a>' +
            '<div class="compare-col-brand">' + esc(it.brand) + '</div>' +
            '<a href="product-details.html?id=' + encodeURIComponent(it.id) + '" class="compare-col-title">' + esc(it.name) + '</a>' +
            (it.colorName && it.colorHex
              ? '<div class="compare-col-color"><span class="color-edition-dot" style="background-color:' + esc(it.colorHex) + '" aria-hidden="true"></span><span>' + esc(it.colorName) + '</span></div>'
              : '') +
            (badges.length ? '<div class="compare-winner-row">' + badges.join('') + '</div>' : '') +
          '</th>'
        );
      }).join('');

      var priceRowClass = (viewState.highlightDiffs && hl.hasPriceDiff) ? ' class="compare-row-diff"' : '';
      var ratingRowClass = (viewState.highlightDiffs && hl.hasRatingDiff) ? ' class="compare-row-diff"' : '';
      var qualityRowClass = (viewState.highlightDiffs && hl.hasQualityDiff) ? ' class="compare-row-diff"' : '';
      var sizeRowClass = (viewState.highlightDiffs && hl.hasSizeDiff) ? ' class="compare-row-diff"' : '';
      var catRowClass = (viewState.highlightDiffs && hl.hasCategoryDiff) ? ' class="compare-row-diff"' : '';

      var matrixRowsHtml =
        '<tr' + priceRowClass + '>' +
          '<th scope="row" class="compare-row-label">Price &amp; Savings</th>' +
          items.map(function (it) {
            var isBest = isWinner(hl.lowestPriceIds, hl.lowestPriceId, it.id);
            return (
              '<td' + (isBest ? ' class="compare-cell-best"' : '') + '>' +
                '<div class="compare-price-block">' +
                  '<strong class="compare-price-now tabular-nums">' + formatPrice(it.price) + '</strong>' +
                  (it.originalPrice > it.price
                    ? '<span class="compare-price-old tabular-nums">' + formatPrice(it.originalPrice) + '</span>'
                    : '') +
                  (it.discountPercent > 0
                    ? '<span class="compare-price-save">Save ' + it.discountPercent + '%</span>'
                    : '<span class="compare-price-save is-muted">Standard price</span>') +
                '</div>' +
              '</td>'
            );
          }).join('') +
        '</tr>' +

        '<tr' + qualityRowClass + '>' +
          '<th scope="row" class="compare-row-label">Quality Grade</th>' +
          items.map(function (it) {
            var qSlug = String(it.qualityProfile.grade || 'Botanical Reserve').toLowerCase().replace(/\s+/g, '-');
            var isBest = isWinner(hl.topQualityIds, hl.topQualityId, it.id);
            return (
              '<td' + (isBest ? ' class="compare-cell-best"' : '') + '>' +
                '<span class="quality-badge quality-' + esc(qSlug) + '">' + esc(it.qualityProfile.grade) + '</span>' +
                '<div class="compare-cell-sub">' + esc(it.qualityProfile.standardCode) + '</div>' +
                '<div class="compare-cell-note">' + esc(it.qualityProfile.puritySeal) + '</div>' +
              '</td>'
            );
          }).join('') +
        '</tr>' +

        '<tr' + ratingRowClass + '>' +
          '<th scope="row" class="compare-row-label">Rating &amp; Reviews</th>' +
          items.map(function (it) {
            var isBest = isWinner(hl.highestRatedIds, hl.highestRatedId, it.id);
            return (
              '<td' + (isBest ? ' class="compare-cell-best"' : '') + '>' +
                '<div class="compare-stars" aria-hidden="true">' + renderStars(it.rating) + '</div>' +
                '<div class="compare-cell-strong tabular-nums">' + it.rating.toFixed(1) + ' / 5.0</div>' +
                '<div class="compare-cell-sub tabular-nums">' + it.reviewCount + ' reviews</div>' +
              '</td>'
            );
          }).join('') +
        '</tr>' +

        '<tr' + catRowClass + '>' +
          '<th scope="row" class="compare-row-label">Category</th>' +
          items.map(function (it) {
            return (
              '<td>' +
                '<div class="compare-cell-strong">' + esc(it.category) + '</div>' +
                (it.subcategory ? '<div class="compare-cell-sub">' + esc(it.subcategory) + '</div>' : '') +
              '</td>'
            );
          }).join('') +
        '</tr>' +

        '<tr' + sizeRowClass + '>' +
          '<th scope="row" class="compare-row-label">Size &amp; Stock</th>' +
          items.map(function (it) {
            var stockClass = it.stockStatus.toLowerCase().replace(/\s+/g, '-');
            return (
              '<td>' +
                '<div class="compare-cell-strong">' + esc(it.size) + '</div>' +
                '<span class="compare-stock-tag status-' + esc(stockClass) + '">' + esc(it.stockStatus) + '</span>' +
              '</td>'
            );
          }).join('') +
        '</tr>' +

        '<tr>' +
          '<th scope="row" class="compare-row-label">' +
            '<span>Key Ingredients</span>' +
            (items.length >= 2 && matrix.sharedIngredients.length > 0
              ? '<span class="compare-label-hint">Shared actives highlighted</span>'
              : '') +
          '</th>' +
          items.map(function (it) {
            if (!it.ingredients.length) {
              return '<td><span class="compare-cell-sub">Clean botanical blend</span></td>';
            }
            return (
              '<td>' +
                '<ul class="compare-ing-list">' +
                  it.ingredients.map(function (ing) {
                    var k = (Logic && Logic.normalizeIngredientKey ? Logic.normalizeIngredientKey(ing) : ing.toLowerCase()) || ing.toLowerCase();
                    var isShared = items.length >= 2 && Boolean(sharedKeySet[k]);
                    return (
                      '<li class="compare-ing-item' + (isShared ? ' is-shared' : '') + '">' +
                        '<span>' + esc(ing) + '</span>' +
                        (isShared ? '<span class="compare-ing-tag">Shared</span>' : '') +
                      '</li>'
                    );
                  }).join('') +
                '</ul>' +
              '</td>'
            );
          }).join('') +
        '</tr>' +

        '<tr>' +
          '<th scope="row" class="compare-row-label">Key Benefits</th>' +
          items.map(function (it) {
            if (!it.benefits.length) {
              return '<td><span class="compare-cell-sub">' + esc(it.description || 'Everyday luxury performance.') + '</span></td>';
            }
            return (
              '<td>' +
                '<ul class="compare-benefits-list">' +
                  it.benefits.map(function (b) { return '<li>' + esc(b) + '</li>'; }).join('') +
                '</ul>' +
              '</td>'
            );
          }).join('') +
        '</tr>' +

        '<tr>' +
          '<th scope="row" class="compare-row-label">How to Use</th>' +
          items.map(function (it) {
            return '<td><p class="compare-cell-note">' + esc(it.usage || 'Apply gently as part of your daily ritual.') + '</p></td>';
          }).join('') +
        '</tr>' +

        '<tr class="compare-actions-row">' +
          '<th scope="row" class="compare-row-label">Actions</th>' +
          items.map(function (it) {
            var oos = it.stock <= 0;
            return (
              '<td>' +
                '<div class="compare-cell-actions">' +
                  '<button type="button" class="btn btn-primary btn-sm btn-full" data-compare-add-cart="' + esc(it.id) + '"' + (oos ? ' disabled' : '') + '>' + (oos ? 'Out of Stock' : 'Add to Cart') + '</button>' +
                  '<a href="product-details.html?id=' + encodeURIComponent(it.id) + '" class="btn btn-outline btn-sm btn-full">View Product</a>' +
                '</div>' +
              '</td>'
            );
          }).join('') +
        '</tr>';

      var ingMatrixSection = '';
      if (items.length >= 2 && matrix.ingredientMatrix.length > 0) {
        ingMatrixSection =
          '<section class="compare-ing-matrix-wrap" aria-label="Ingredient-by-ingredient matrix">' +
            '<div class="compare-ing-matrix-head">' +
              '<div>' +
                '<h3>Ingredient Overlap Matrix</h3>' +
                '<p>Spot shared botanical actives and formula differences at a glance.</p>' +
              '</div>' +
              '<label class="compare-toggle-control">' +
                '<input type="checkbox" id="compareSharedIngToggle"' + (viewState.sharedOnlyIngredients ? ' checked' : '') + '>' +
                '<span>Shared Only (' + matrix.sharedIngredients.length + ')</span>' +
              '</label>' +
            '</div>' +
            (visibleIngRows.length === 0
              ? '<div class="compare-picker-empty">No overlapping ingredients found across these items. Uncheck "Shared Only" to inspect every active.</div>'
              : '<div class="compare-table-scroll">' +
                  '<table class="compare-table compare-ing-table">' +
                    '<thead><tr>' +
                      '<th scope="col" class="compare-row-label">Ingredient</th>' +
                      items.map(function (it) {
                        return '<th scope="col">' + esc(it.name) + '</th>';
                      }).join('') +
                    '</tr></thead>' +
                    '<tbody>' +
                      visibleIngRows.map(function (row) {
                        var rowCls = row.isSharedByAll ? ' class="compare-ing-all"' : (viewState.highlightDiffs && row.isUnique ? ' class="compare-row-diff"' : '');
                        return (
                          '<tr' + rowCls + '>' +
                            '<th scope="row" class="compare-row-label">' +
                              '<div class="compare-ing-label-inner">' +
                                '<span>' + esc(row.label) + '</span>' +
                                (row.isSharedByAll
                                  ? '<span class="compare-ing-tag">All</span>'
                                  : (row.isShared ? '<span class="compare-ing-tag">' + row.count + '/' + items.length + '</span>' : '')) +
                              '</div>' +
                            '</th>' +
                            items.map(function (it) {
                              var val = row.presence[it.id];
                              return val
                                ? '<td class="compare-ing-present" aria-label="Included in ' + esc(it.name) + '">✓</td>'
                                : '<td class="compare-ing-absent" aria-label="Not listed in ' + esc(it.name) + '">—</td>';
                            }).join('') +
                          '</tr>'
                        );
                      }).join('') +
                    '</tbody>' +
                  '</table>' +
                '</div>') +
          '</section>';
      }

      contentHtml =
        summaryStatsHtml +
        '<div class="compare-table-scroll">' +
          '<table class="compare-table" aria-label="Side-by-side product comparison" data-testid="compare-table">' +
            '<thead><tr><th scope="col" class="compare-corner-cell">Feature</th>' + tableColHeaders + '</tr></thead>' +
            '<tbody>' + matrixRowsHtml + '</tbody>' +
          '</table>' +
        '</div>' +
        ingMatrixSection +
        (items.length === 1
          ? renderSuggestionsGrid(items.map(function (i) { return i.id; }), items[0].category, 'Add a similar product to compare')
          : '');
    }

    body.innerHTML =
      headerHtml +
      '<div class="compare-modal-scroll">' +
        pickerHtml +
        contentHtml +
      '</div>';

    var nextScroll = body.querySelector('.compare-modal-scroll');
    if (nextScroll && savedScrollTop > 0) {
      nextScroll.scrollTop = savedScrollTop;
    }
  }

  function openModal() {
    var modal = ensureModalElement();
    viewState.isOpen = true;
    renderModal();
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    modal.setAttribute('data-compare-state', 'open');
    document.body.classList.add('has-compare-modal');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    var modal = document.getElementById('nayzoraCompareModal');
    viewState.isOpen = false;
    viewState.pickerOpen = false;
    if (modal) {
      modal.classList.remove('open');
      modal.setAttribute('aria-hidden', 'true');
      modal.setAttribute('data-compare-state', 'closed');
    }
    document.body.classList.remove('has-compare-modal');
    document.body.style.overflow = '';
  }

  function syncAllUI() {
    syncButtonsAndBadges();
    renderDock();
  }

  document.addEventListener('click', function (e) {
    var toggleBtn = e.target.closest('[data-compare-toggle]');
    if (toggleBtn) {
      e.preventDefault();
      var pid = toggleBtn.getAttribute('data-compare-toggle');
      toggleCompare(pid);
      return;
    }
    var openBtn = e.target.closest('[data-compare-open]');
    if (openBtn) {
      e.preventDefault();
      openModal();
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && viewState.isOpen) {
      closeModal();
    }
  });

  document.addEventListener('DOMContentLoaded', function () {
    syncAllUI();
  });

  window.NayzoraCompare = {
    MAX_ITEMS: MAX_ITEMS,
    getCompareIds: getCompareIds,
    getComparedProducts: getComparedProducts,
    isInCompare: isInCompare,
    toggleCompare: toggleCompare,
    removeCompare: removeCompare,
    clearCompare: clearCompare,
    openModal: openModal,
    closeModal: closeModal,
    syncAllUI: syncAllUI
  };
})(window, document);
