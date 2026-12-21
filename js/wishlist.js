/**
 * NAYZORA BEAUTY — Wishlist Manager (LocalStorage)
 */
(function (window) {
  'use strict';

  var Storage = window.NayzoraStorage;

  function getWishlist() {
    return Storage.getData(Storage.KEYS.WISHLIST, []);
  }

  function saveWishlist(list) {
    Storage.saveData(Storage.KEYS.WISHLIST, list);
    if (window.NayzoraApp) window.NayzoraApp.updateHeaderCounts();
  }

  function isInWishlist(productId) {
    return getWishlist().indexOf(productId) !== -1;
  }

  function toggleWishlist(productId) {
    var list = getWishlist();
    var idx = list.indexOf(productId);
    var added = false;
    if (idx === -1) {
      list.push(productId);
      added = true;
    } else {
      list.splice(idx, 1);
      added = false;
    }
    saveWishlist(list);

    // Sync all buttons for this product across the DOM
    document.querySelectorAll('[data-wishlist-toggle="' + productId + '"]').forEach(function (btn) {
      btn.classList.toggle('active', added);
      if (btn.id === 'pdpWishlistBtn') {
        btn.textContent = added ? 'Saved in Wishlist' : 'Add to Wishlist';
      }
    });

    if (window.NayzoraApp) {
      window.NayzoraApp.showToast(added ? 'Saved to your wishlist.' : 'Removed from wishlist.');
    }

    if (document.getElementById('wishlistPageGrid')) {
      renderWishlistPage();
    }
    return added;
  }

  function moveToCart(productId) {
    var ok = window.NayzoraCart.addToCart(productId, 1, true);
    if (ok) {
      var list = getWishlist().filter(function (id) { return id !== productId; });
      saveWishlist(list);
      window.NayzoraApp.showToast('Moved item to your shopping bag.');
      renderWishlistPage();
    }
  }

  function renderWishlistPage() {
    var container = document.getElementById('wishlistPageGrid');
    if (!container) return;

    var ids = getWishlist();
    var products = Storage.getData(Storage.KEYS.PRODUCTS, []);
    var saved = ids.map(function (id) {
      return products.find(function (p) { return p.id === id; });
    }).filter(Boolean);

    var countEl = document.getElementById('wishlistCountText');
    if (countEl) {
      countEl.textContent = saved.length + (saved.length === 1 ? ' saved beauty essential' : ' saved beauty essentials');
    }

    if (saved.length === 0) {
      container.innerHTML =
        '<div class="empty-state" style="grid-column:1 / -1">' +
          '<h2>Your Wishlist is Empty</h2>' +
          '<p>Tap the heart icon on any product to curate your personal beauty wardrobe.</p>' +
          '<a href="shop.html" class="btn btn-primary btn-lg">Discover Products</a>' +
        '</div>';
      return;
    }

    var esc = window.NayzoraProducts.escapeHtml;
    var formatPrice = window.NayzoraProducts.formatPrice;

    container.innerHTML = saved.map(function (p) {
      var outOfStock = Number(p.stock) <= 0;
      return (
        '<article class="product-card">' +
          '<div class="product-card-media">' +
            '<a href="product-details.html?id=' + encodeURIComponent(p.id) + '">' +
              '<img src="' + esc(p.image) + '" alt="' + esc(p.name) + '" onerror="window.NayzoraApp.handleImgError(this)">' +
            '</a>' +
          '</div>' +
          '<div class="product-card-body">' +
            '<div class="product-card-meta"><span>' + esc(p.brand) + '</span><span>' + esc(p.category) + '</span></div>' +
            '<a class="product-card-title" href="product-details.html?id=' + encodeURIComponent(p.id) + '">' + esc(p.name) + '</a>' +
            '<div class="product-card-pricing">' +
              '<span class="price-current">' + formatPrice(p.price) + '</span>' +
              (p.originalPrice > p.price ? '<span class="price-original">' + formatPrice(p.originalPrice) + '</span>' : '') +
            '</div>' +
            '<div style="display:grid;gap:8px">' +
              '<button type="button" class="btn btn-primary btn-sm btn-full" data-move-to-cart="' + esc(p.id) + '"' + (outOfStock ? ' disabled' : '') + '>' + (outOfStock ? 'Out of Stock' : 'Move to Cart') + '</button>' +
              '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">' +
                '<button type="button" class="btn btn-outline btn-sm btn-full' + (window.NayzoraCompare && window.NayzoraCompare.isInCompare(p.id) ? ' active' : '') + '" data-compare-toggle="' + esc(p.id) + '" data-compare-label>' + (window.NayzoraCompare && window.NayzoraCompare.isInCompare(p.id) ? 'Comparing ✓' : 'Compare') + '</button>' +
                '<button type="button" class="btn btn-outline btn-sm btn-full" data-wishlist-remove="' + esc(p.id) + '">Remove</button>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</article>'
      );
    }).join('');

    container.querySelectorAll('[data-move-to-cart]').forEach(function (btn) {
      btn.addEventListener('click', function () { moveToCart(btn.getAttribute('data-move-to-cart')); });
    });
    container.querySelectorAll('[data-wishlist-remove]').forEach(function (btn) {
      btn.addEventListener('click', function () { toggleWishlist(btn.getAttribute('data-wishlist-remove')); });
    });
  }

  window.NayzoraWishlist = {
    getWishlist: getWishlist,
    isInWishlist: isInWishlist,
    toggleWishlist: toggleWishlist,
    moveToCart: moveToCart,
    renderWishlistPage: renderWishlistPage
  };
})(window);
