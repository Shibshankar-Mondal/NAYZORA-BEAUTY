/**
 * NAYZORA BEAUTY — Shopping Cart Manager
 * Persists cart in LocalStorage and active coupon in SessionStorage.
 */
(function (window) {
  'use strict';

  var Storage = window.NayzoraStorage;
  var Logic = window.NayzoraLogic;

  function getCart() {
    return Storage.getData(Storage.KEYS.CART, []);
  }

  function saveCart(cart) {
    Storage.saveData(Storage.KEYS.CART, cart);
    if (window.NayzoraApp) window.NayzoraApp.updateHeaderCounts();
    try {
      window.dispatchEvent(new CustomEvent('nayzora:cart-updated'));
    } catch (e) {
      // ignore if CustomEvent unavailable
    }
  }

  function getCartCount() {
    return getCart().reduce(function (sum, item) { return sum + (Number(item.quantity) || 0); }, 0);
  }

  function addToCart(productId, quantity, silent) {
    var qty = Math.max(1, parseInt(quantity, 10) || 1);
    var products = Storage.getData(Storage.KEYS.PRODUCTS, []);
    var product = products.find(function (p) { return p.id === productId; });
    if (!product || product.stock <= 0) {
      if (window.NayzoraApp) window.NayzoraApp.showToast('This item is currently out of stock.', 'error');
      return false;
    }

    var cart = getCart();
    var existing = cart.find(function (c) { return c.productId === productId; });
    if (existing) {
      existing.quantity = Math.min(product.stock, existing.quantity + qty);
    } else {
      cart.push({ productId: productId, quantity: Math.min(product.stock, qty) });
    }
    saveCart(cart);

    if (!silent && window.NayzoraApp) {
      window.NayzoraApp.showToast('Added "' + product.name + '" to your bag.');
    }
    return true;
  }

  function updateQuantity(productId, newQty) {
    var products = Storage.getData(Storage.KEYS.PRODUCTS, []);
    var product = products.find(function (p) { return p.id === productId; });
    var maxStock = product ? Math.max(1, product.stock) : 99;
    var cart = getCart();
    if (newQty <= 0) {
      cart = cart.filter(function (c) { return c.productId !== productId; });
    } else {
      cart = cart.map(function (c) {
        if (c.productId === productId) {
          c.quantity = Math.min(maxStock, parseInt(newQty, 10) || 1);
        }
        return c;
      });
    }
    saveCart(cart);
    renderCartPage();
  }

  function removeFromCart(productId) {
    var cart = getCart().filter(function (c) { return c.productId !== productId; });
    saveCart(cart);
    if (window.NayzoraApp) window.NayzoraApp.showToast('Item removed from bag.');
    renderCartPage();
  }

  function clearCart() {
    saveCart([]);
    if (window.NayzoraCoupons) window.NayzoraCoupons.clearAppliedCoupon();
  }

  function getTotals() {
    var cart = getCart();
    var products = Storage.getData(Storage.KEYS.PRODUCTS, []);
    var settings = Storage.getData(Storage.KEYS.SETTINGS, Storage.DEFAULTS.SETTINGS);
    var coupon = window.NayzoraCoupons ? window.NayzoraCoupons.getAppliedCoupon() : null;
    return Logic.calculateCartTotals(cart, products, coupon, settings);
  }

  function formatDeliveryDate(iso) {
    if (!iso) return '';
    try {
      return new Date(iso).toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric'
      });
    } catch (e) {
      return String(iso).slice(0, 10);
    }
  }

  function buildDeliveryGuideHTML(subtotal, settings, options) {
    var opts = options || {};
    var esc = window.NayzoraProducts ? window.NayzoraProducts.escapeHtml : function (v) { return String(v || ''); };
    var formatPrice = window.NayzoraProducts ? window.NayzoraProducts.formatPrice : function (v) { return Logic.formatCurrency(v); };
    var guide = Logic.getDeliveryProcessGuide(subtotal, settings);
    var startDate = formatDeliveryDate(guide.estimatedStartIso);
    var endDate = formatDeliveryDate(guide.estimatedEndIso);
    var sectionLabel = opts.stepPrefix ? opts.stepPrefix + ' · How Your Order Will Be Delivered' : 'How Your Order Will Be Delivered';

    var stepsHTML = guide.steps.map(function (st) {
      return (
        '<div class="delivery-step-card">' +
          '<div class="delivery-step-top">' +
            '<span class="delivery-step-num">' + esc(st.step) + '</span>' +
            '<span class="delivery-step-timing">' + esc(st.timing) + '</span>' +
          '</div>' +
          '<h4>' + esc(st.title) + '</h4>' +
          '<p>' + esc(st.description) + '</p>' +
        '</div>'
      );
    }).join('');

    return (
      '<section class="delivery-guide-card' + (opts.compact ? ' is-compact' : '') + '" aria-label="How your order will be delivered">' +
        '<div class="delivery-guide-head">' +
          '<div>' +
            '<span class="delivery-guide-eyebrow">' + esc(sectionLabel) + '</span>' +
            '<h2>From Our Mumbai Atelier to Your Doorstep</h2>' +
          '</div>' +
          '<div class="delivery-eta-badge">' +
            '<span>Estimated Delivery</span>' +
            '<strong>' + esc(startDate) + ' – ' + esc(endDate) + '</strong>' +
          '</div>' +
        '</div>' +
        '<div class="delivery-guide-banner">' +
          '<div class="delivery-banner-item">' +
            '<span class="delivery-banner-label">Shipping Method</span>' +
            '<strong>' + esc(guide.isFreeShipping ? 'Complimentary Express Atelier Delivery' : 'Standard Tracked Courier (' + formatPrice(guide.shippingCost) + ')') + '</strong>' +
            '<p>' + (guide.isFreeShipping
              ? 'Complimentary shipping unlocked on your order.'
              : 'Free express shipping automatically unlocks on orders above ' + formatPrice(guide.freeShippingThreshold) + '.') + '</p>' +
          '</div>' +
          '<div class="delivery-banner-item">' +
            '<span class="delivery-banner-label">Delivery Window</span>' +
            '<strong>' + esc(guide.estimatedWindowLabel) + '</strong>' +
            '<p>Dispatched from ' + esc(guide.dispatchOrigin) + ' with live CPD hub tracking.</p>' +
          '</div>' +
          '<div class="delivery-banner-item">' +
            '<span class="delivery-banner-label">Doorstep Handover & Payment</span>' +
            '<strong>Call Before Arrival · Flexible Payment</strong>' +
            '<p>' + esc(guide.paymentOptionsSummary) + '</p>' +
          '</div>' +
        '</div>' +
        '<div class="delivery-steps-grid">' + stepsHTML + '</div>' +
        '<div class="delivery-guarantees-strip">' +
          '<div class="delivery-guarantee-item"><strong>Protective Packaging</strong><span>' + esc(guide.packagingNote) + '</span></div>' +
          '<div class="delivery-guarantee-item"><strong>Real-Time Order Lookup</strong><span>' + esc(guide.trackingNote) + ' <a href="my-orders.html" class="link-arrow" style="margin-left:6px">Track Order</a></span></div>' +
          '<div class="delivery-guarantee-item"><strong>7-Day Hassle-Free Returns</strong><span>Unopened or damaged-in-transit items are replaced or refunded promptly.</span></div>' +
        '</div>' +
      '</section>'
    );
  }

  function renderCartPage() {
    var container = document.getElementById('cartPageRoot');
    if (!container) return;

    var totals = getTotals();
    var settings = Storage.getData(Storage.KEYS.SETTINGS, Storage.DEFAULTS.SETTINGS);
    var formatPrice = window.NayzoraProducts.formatPrice;
    var esc = window.NayzoraProducts.escapeHtml;

    if (totals.items.length === 0) {
      container.innerHTML =
        '<div class="empty-state">' +
          '<h2>Your Shopping Bag is Empty</h2>' +
          '<p>Explore our botanical skincare, velvet cosmetics, and signature fragrances to curate your beauty ritual.</p>' +
          '<div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap">' +
            '<a href="shop.html" class="btn btn-primary btn-lg">Explore All Products</a>' +
            '<a href="checkout.html" class="btn btn-outline btn-lg">Preview Products & Delivery</a>' +
          '</div>' +
        '</div>' +
        '<div style="margin-top:32px">' + buildDeliveryGuideHTML(0, settings, { compact: true }) + '</div>';
      return;
    }

    var threshold = Number(settings.freeShippingThreshold) || 999;
    var remaining = Math.max(0, threshold - totals.subtotal);
    var pct = Math.min(100, Math.round((totals.subtotal / threshold) * 100));

    var itemsHTML = totals.items.map(function (item) {
      var colorBadge = item.colorName
        ? ' · <span class="checkout-color-inline"><span class="color-dot" style="background:' + esc(item.colorHex || '#C49A5A') + '"></span>' + esc(item.colorName) + '</span>'
        : '';
      return (
        '<div class="cart-item" data-cart-row="' + esc(item.productId) + '">' +
          '<a href="product-details.html?id=' + encodeURIComponent(item.productId) + '">' +
            '<img class="cart-item-img" src="' + esc(item.image) + '" alt="' + esc(item.name) + '" onerror="window.NayzoraApp.handleImgError(this)">' +
          '</a>' +
          '<div class="cart-item-info">' +
            '<h3><a href="product-details.html?id=' + encodeURIComponent(item.productId) + '">' + esc(item.name) + '</a></h3>' +
            '<div class="cart-item-sub">' + esc(item.brand) + ' · ' + esc(item.size || 'Standard') + colorBadge + ' · ' + formatPrice(item.price) + ' each</div>' +
            '<div class="cart-item-controls">' +
              '<div class="qty-stepper" style="height:38px">' +
                '<button type="button" data-qty-dec="' + esc(item.productId) + '" aria-label="Decrease quantity of ' + esc(item.name) + '">−</button>' +
                '<input type="number" value="' + item.quantity + '" min="1" max="' + item.stock + '" data-qty-input="' + esc(item.productId) + '" aria-label="Quantity for ' + esc(item.name) + '">' +
                '<button type="button" data-qty-inc="' + esc(item.productId) + '" aria-label="Increase quantity of ' + esc(item.name) + '">+</button>' +
              '</div>' +
              '<button type="button" class="btn btn-ghost btn-sm" data-remove-cart="' + esc(item.productId) + '">Remove</button>' +
            '</div>' +
          '</div>' +
          '<div class="cart-item-total">' + formatPrice(item.lineTotal) + '</div>' +
        '</div>'
      );
    }).join('');

    var applied = totals.appliedCoupon;

    container.innerHTML =
      '<div class="cart-layout">' +
        '<div class="cart-items-box">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;padding-bottom:16px;margin-bottom:20px;border-bottom:1px solid var(--border)">' +
            '<h2 style="font-size:1.35rem">Bag Items (' + totals.itemCount + ')</h2>' +
            '<a href="shop.html" class="link-arrow">Continue Shopping</a>' +
          '</div>' +
          itemsHTML +
        '</div>' +
        '<aside class="summary-box">' +
          '<h2>Order Summary</h2>' +
          '<div class="shipping-progress">' +
            (remaining === 0
              ? '<strong>Complimentary shipping unlocked</strong> on your order.'
              : 'Add <strong>' + formatPrice(remaining) + '</strong> more for complimentary shipping.') +
            '<div class="shipping-bar"><div class="shipping-bar-fill" style="width:' + pct + '%"></div></div>' +
          '</div>' +
          '<div class="summary-line"><span>Subtotal</span><strong>' + formatPrice(totals.subtotal) + '</strong></div>' +
          (totals.discount > 0
            ? '<div class="summary-line discount"><span>Coupon Discount (' + esc(applied.code) + ')</span><strong>−' + formatPrice(totals.discount) + '</strong></div>'
            : '') +
          '<div class="summary-line"><span>Shipping</span><strong>' + (totals.shipping === 0 ? 'Complimentary' : formatPrice(totals.shipping)) + '</strong></div>' +
          '<div class="coupon-box">' +
            '<label for="cartCouponInput" style="display:block;font-size:0.82rem;font-weight:500;margin-bottom:8px">Promo / Coupon Code</label>' +
            '<div class="coupon-row">' +
              '<input type="text" id="cartCouponInput" placeholder="e.g. WELCOME10" value="' + (applied ? esc(applied.code) : '') + '">' +
              '<button type="button" class="btn btn-outline btn-sm" id="applyCouponBtn">Apply</button>' +
            '</div>' +
            '<p class="form-feedback" id="couponFeedback" style="margin-top:8px;min-height:18px"></p>' +
            (applied
              ? '<div class="coupon-applied-bar"><span><strong>' + esc(applied.code) + '</strong> applied (−' + formatPrice(totals.discount) + ')</span><button type="button" id="removeCouponBtn" style="font-weight:600;text-decoration:underline">Remove</button></div>'
              : '') +
            '<div class="coupon-hints">Try: <strong>WELCOME10</strong> (10% off), <strong>BEAUTY15</strong> (15% off), <strong>NAYZORA20</strong> (20% off)</div>' +
          '</div>' +
          '<div class="summary-total"><span>Total</span><span>' + formatPrice(totals.total) + '</span></div>' +
          '<a href="checkout.html" class="btn btn-primary btn-lg btn-full" style="margin-top:20px">Proceed to Checkout</a>' +
        '</aside>' +
      '</div>' +
      '<div style="margin-top:32px">' + buildDeliveryGuideHTML(totals.subtotal, settings, { compact: true }) + '</div>';

    // Bind events
    container.querySelectorAll('[data-qty-dec]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var pid = btn.getAttribute('data-qty-dec');
        var item = getCart().find(function (c) { return c.productId === pid; });
        if (item) updateQuantity(pid, item.quantity - 1);
      });
    });
    container.querySelectorAll('[data-qty-inc]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var pid = btn.getAttribute('data-qty-inc');
        var item = getCart().find(function (c) { return c.productId === pid; });
        if (item) updateQuantity(pid, item.quantity + 1);
      });
    });
    container.querySelectorAll('[data-qty-input]').forEach(function (inp) {
      inp.addEventListener('change', function () {
        updateQuantity(inp.getAttribute('data-qty-input'), parseInt(inp.value, 10) || 1);
      });
    });
    container.querySelectorAll('[data-remove-cart]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        removeFromCart(btn.getAttribute('data-remove-cart'));
      });
    });

    var applyBtn = document.getElementById('applyCouponBtn');
    if (applyBtn) {
      applyBtn.addEventListener('click', function () {
        var code = document.getElementById('cartCouponInput').value;
        var res = window.NayzoraCoupons.applyCouponCode(code, totals.subtotal);
        if (res.valid) {
          window.NayzoraApp.showToast(res.message);
          renderCartPage();
        } else {
          var fb = document.getElementById('couponFeedback');
          if (fb) {
            fb.className = 'form-feedback error';
            fb.textContent = res.message;
          }
        }
      });
    }

    var removeCouponBtn = document.getElementById('removeCouponBtn');
    if (removeCouponBtn) {
      removeCouponBtn.addEventListener('click', function () {
        window.NayzoraCoupons.clearAppliedCoupon();
        window.NayzoraApp.showToast('Coupon removed.');
        renderCartPage();
      });
    }
  }

  window.NayzoraCart = {
    getCart: getCart,
    getCartCount: getCartCount,
    addToCart: addToCart,
    updateQuantity: updateQuantity,
    removeFromCart: removeFromCart,
    clearCart: clearCart,
    getTotals: getTotals,
    buildDeliveryGuideHTML: buildDeliveryGuideHTML,
    renderCartPage: renderCartPage
  };
})(window);
