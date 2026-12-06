/**
 * NAYZORA BEAUTY — Pre-Order Product Review, Inline All-Products Catalog,
 * Delivery Process Guide, Checkout Validation, Stock Deduction & Order Creation
 */
(function (window) {
  'use strict';

  var Storage = window.NayzoraStorage;
  var Logic = window.NayzoraLogic;

  function initCheckoutPage() {
    var root = document.getElementById('checkoutPageRoot');
    if (!root) return;

    var user = window.NayzoraAuth ? window.NayzoraAuth.getCurrentUser() : null;
    var savedAddr = user && Array.isArray(user.addresses) && user.addresses[0] ? user.addresses[0] : {};

    var initialTotals = window.NayzoraCart.getTotals();
    var state = {
      catalogOpen: initialTotals.items.length === 0,
      catalogCategory: 'All',
      catalogSearch: '',
      draftForm: {
        name: user ? user.name : '',
        email: user ? user.email : '',
        phone: user ? user.phone : '',
        pin: savedAddr.pin || '',
        address: savedAddr.address || '',
        city: savedAddr.city || '',
        state: savedAddr.state || '',
        instructions: '',
        paymentMethod: 'Cash on Delivery',
        upiId: 'nayzora.guest@upi',
        cardNum: '4242 4242 4242 4242',
        cardExp: '12/29',
        cardCvv: '123'
      }
    };

    function captureDraftForm() {
      var nameEl = document.getElementById('chkName');
      if (!nameEl) return;
      state.draftForm.name = nameEl.value;
      var emailEl = document.getElementById('chkEmail');
      var phoneEl = document.getElementById('chkPhone');
      var pinEl = document.getElementById('chkPin');
      var addrEl = document.getElementById('chkAddress');
      var cityEl = document.getElementById('chkCity');
      var stateEl = document.getElementById('chkState');
      var instrEl = document.getElementById('chkInstructions');
      var pmEl = document.querySelector('input[name="paymentMethod"]:checked');
      if (emailEl) state.draftForm.email = emailEl.value;
      if (phoneEl) state.draftForm.phone = phoneEl.value;
      if (pinEl) state.draftForm.pin = pinEl.value;
      if (addrEl) state.draftForm.address = addrEl.value;
      if (cityEl) state.draftForm.city = cityEl.value;
      if (stateEl) state.draftForm.state = stateEl.value;
      if (instrEl) state.draftForm.instructions = instrEl.value;
      if (pmEl) state.draftForm.paymentMethod = pmEl.value;

      var upiEl = document.getElementById('upiId');
      if (upiEl) state.draftForm.upiId = upiEl.value;
      var cardNumEl = document.getElementById('cardNum');
      if (cardNumEl) state.draftForm.cardNum = cardNumEl.value;
      var cardExpEl = document.getElementById('cardExp');
      if (cardExpEl) state.draftForm.cardExp = cardExpEl.value;
      var cardCvvEl = document.getElementById('cardCvv');
      if (cardCvvEl) state.draftForm.cardCvv = cardCvvEl.value;
    }

    function getActiveProducts() {
      var products = Storage.getData(Storage.KEYS.PRODUCTS, []);
      return Logic.filterAndSortProducts(products, { sort: 'popularity' });
    }

    function renderCatalogExplorerHTML(totals, allActive) {
      var esc = window.NayzoraProducts.escapeHtml;
      var formatPrice = window.NayzoraProducts.formatPrice;

      var categories = ['All'];
      allActive.forEach(function (p) {
        if (p.category && categories.indexOf(p.category) === -1) {
          categories.push(p.category);
        }
      });

      var filtered = Logic.filterAndSortProducts(allActive, {
        category: state.catalogCategory,
        search: state.catalogSearch,
        sort: 'popularity'
      });

      var cartMap = {};
      totals.items.forEach(function (it) {
        cartMap[it.productId] = it.quantity;
      });

      var catButtons = categories.map(function (cat) {
        var activeClass = state.catalogCategory === cat ? ' is-active' : '';
        return '<button type="button" class="checkout-cat-tab' + activeClass + '" data-chk-cat="' + esc(cat) + '">' + esc(cat) + '</button>';
      }).join('');

      var cardsHTML = filtered.length === 0
        ? '<div class="checkout-catalog-empty">No products match "' + esc(state.catalogSearch) + '". Try clearing your search or selecting All categories.</div>'
        : filtered.map(function (p) {
            var inQty = cartMap[p.id] || 0;
            var outOfStock = (Number(p.stock) || 0) <= 0;
            var colorHTML = p.colorName
              ? '<div class="checkout-catalog-color"><span class="color-dot" style="background:' + esc(p.colorHex || '#C49A5A') + '"></span><span>' + esc(p.colorName) + '</span></div>'
              : '';
            return (
              '<article class="checkout-catalog-card" data-catalog-item="' + esc(p.id) + '">' +
                '<div class="checkout-catalog-thumb-wrap">' +
                  '<a href="product-details.html?id=' + encodeURIComponent(p.id) + '">' +
                    '<img src="' + esc(p.image) + '" alt="' + esc(p.name) + '" loading="lazy" onerror="window.NayzoraApp.handleImgError(this)">' +
                  '</a>' +
                  (inQty > 0 ? '<span class="checkout-in-order-tag">In Order · ' + inQty + '</span>' : '') +
                '</div>' +
                '<div class="checkout-catalog-body">' +
                  '<div class="checkout-catalog-meta">' + esc(p.category || 'Beauty') + (p.size ? ' · ' + esc(p.size) : '') + '</div>' +
                  '<h4><a href="product-details.html?id=' + encodeURIComponent(p.id) + '">' + esc(p.name) + '</a></h4>' +
                  colorHTML +
                  '<div class="checkout-catalog-price-row">' +
                    '<strong class="tabular-nums">' + formatPrice(p.price) + '</strong>' +
                    (p.originalPrice > p.price ? '<span class="checkout-catalog-mrp tabular-nums">' + formatPrice(p.originalPrice) + '</span>' : '') +
                  '</div>' +
                  '<div class="checkout-catalog-actions">' +
                    '<button type="button" class="btn btn-primary btn-sm" data-chk-add="' + esc(p.id) + '" aria-label="Add ' + esc(p.name) + ' to order"' + (outOfStock ? ' disabled' : '') + '>' +
                      (outOfStock ? 'Out of Stock' : (inQty > 0 ? 'Add Another (+1)' : 'Add to Order')) +
                    '</button>' +
                    '<button type="button" class="btn btn-outline btn-sm" data-quick-view="' + esc(p.id) + '" aria-label="Quick view ' + esc(p.name) + '">Details</button>' +
                  '</div>' +
                '</div>' +
              '</article>'
            );
          }).join('');

      return (
        '<div class="checkout-catalog-panel" id="checkoutCatalogPanel">' +
          '<div class="checkout-catalog-toolbar">' +
            '<div class="checkout-catalog-heading">' +
              '<h3>All NAYZORA BEAUTY Products (' + filtered.length + ' of ' + allActive.length + ')</h3>' +
              '<p>Inspect every product, open Quick View details, or add items straight into your order before checkout.</p>' +
            '</div>' +
            '<div class="checkout-catalog-search">' +
              '<label for="checkoutCatalogSearch" class="sr-only">Search all products</label>' +
              '<input type="search" id="checkoutCatalogSearch" class="form-control" placeholder="Search lipsticks, serums, kits, shades..." value="' + esc(state.catalogSearch) + '">' +
            '</div>' +
          '</div>' +
          '<div class="checkout-cat-tabs" role="tablist" aria-label="Filter catalog by category">' + catButtons + '</div>' +
          '<div class="checkout-catalog-grid" data-testid="checkout-catalog-grid">' + cardsHTML + '</div>' +
        '</div>'
      );
    }

    function renderPaymentExtraFields(method) {
      var extraEl = document.getElementById('paymentExtraFields');
      if (!extraEl) return;
      var esc = window.NayzoraProducts.escapeHtml;
      if (method === 'UPI Demo') {
        extraEl.innerHTML =
          '<div class="payment-demo-fields">' +
            '<div class="form-group" style="margin-bottom:0"><label for="upiId">Demo UPI ID</label><input type="text" id="upiId" class="form-control" placeholder="yourname@upi" value="' + esc(state.draftForm.upiId) + '"></div>' +
          '</div>';
      } else if (method === 'Card Demo') {
        extraEl.innerHTML =
          '<div class="payment-demo-fields">' +
            '<div class="form-group"><label for="cardNum">Demo Card Number</label><input type="text" id="cardNum" class="form-control" placeholder="4242 •••• •••• 4242" value="' + esc(state.draftForm.cardNum) + '"></div>' +
            '<div class="form-row"><div class="form-group" style="margin-bottom:0"><label for="cardExp">Expiry</label><input type="text" id="cardExp" class="form-control" value="' + esc(state.draftForm.cardExp) + '"></div><div class="form-group" style="margin-bottom:0"><label for="cardCvv">CVV</label><input type="password" id="cardCvv" class="form-control" value="' + esc(state.draftForm.cardCvv) + '" maxlength="4"></div></div>' +
          '</div>';
      } else {
        extraEl.innerHTML = '';
      }
    }

    function renderCheckout(focusSearch) {
      var totals = window.NayzoraCart.getTotals();
      var settings = Storage.getData(Storage.KEYS.SETTINGS, Storage.DEFAULTS.SETTINGS);
      var allActive = getActiveProducts();
      var esc = window.NayzoraProducts.escapeHtml;
      var formatPrice = window.NayzoraProducts.formatPrice;

      // Section 1: Pre-Order Item Review + Inline Full Catalog Explorer
      var reviewItemsHTML = totals.items.length === 0
        ? '<div class="checkout-empty-banner">' +
            '<div>' +
              '<h3>Your Order Bag is Currently Empty</h3>' +
              '<p>Browse all ' + allActive.length + ' NAYZORA BEAUTY products below and click <strong>Add to Order</strong> on any items you would like to purchase. Once added, your Delivery Information & Place Order form will appear right below.</p>' +
            '</div>' +
            '<a href="shop.html" class="btn btn-outline btn-sm">Open Full Shop Page</a>' +
          '</div>'
        : '<div class="checkout-review-list" data-testid="checkout-review-list">' +
            totals.items.map(function (it) {
              var colorHTML = it.colorName
                ? '<span class="checkout-color-inline"><span class="color-dot" style="background:' + esc(it.colorHex || '#C49A5A') + '"></span>' + esc(it.colorName) + '</span>'
                : '';
              return (
                '<div class="checkout-review-item" data-review-item="' + esc(it.productId) + '">' +
                  '<a href="product-details.html?id=' + encodeURIComponent(it.productId) + '" class="checkout-review-thumb">' +
                    '<img src="' + esc(it.image) + '" alt="' + esc(it.name) + '" onerror="window.NayzoraApp.handleImgError(this)">' +
                  '</a>' +
                  '<div class="checkout-review-details">' +
                    '<div class="checkout-review-title-row">' +
                      '<h3><a href="product-details.html?id=' + encodeURIComponent(it.productId) + '">' + esc(it.name) + '</a></h3>' +
                      '<strong class="checkout-review-line-total tabular-nums">' + formatPrice(it.lineTotal) + '</strong>' +
                    '</div>' +
                    '<div class="checkout-review-meta">' +
                      '<span>' + esc(it.brand) + '</span>' +
                      (it.category ? '<span>· ' + esc(it.category) + '</span>' : '') +
                      '<span>· ' + esc(it.size || 'Standard') + '</span>' +
                      colorHTML +
                      '<span class="tabular-nums">· ' + formatPrice(it.price) + ' each</span>' +
                    '</div>' +
                    '<div class="checkout-review-actions">' +
                      '<div class="qty-stepper" style="height:34px">' +
                        '<button type="button" data-chk-dec="' + esc(it.productId) + '" aria-label="Decrease quantity of ' + esc(it.name) + '">−</button>' +
                        '<input type="number" value="' + it.quantity + '" min="1" max="' + Math.max(1, it.stock) + '" data-chk-qty="' + esc(it.productId) + '" aria-label="Quantity for ' + esc(it.name) + '">' +
                        '<button type="button" data-chk-inc="' + esc(it.productId) + '" aria-label="Increase quantity of ' + esc(it.name) + '">+</button>' +
                      '</div>' +
                      '<button type="button" class="btn btn-ghost btn-sm" data-quick-view="' + esc(it.productId) + '" aria-label="View details for ' + esc(it.name) + '">Quick View</button>' +
                      '<button type="button" class="btn btn-ghost btn-sm" data-chk-remove="' + esc(it.productId) + '" aria-label="Remove ' + esc(it.name) + ' from order">Remove</button>' +
                    '</div>' +
                  '</div>' +
                '</div>'
              );
            }).join('') +
          '</div>';

      var reviewSectionHTML =
        '<section class="checkout-review-card" aria-label="Review all order items and browse products">' +
          '<div class="checkout-review-head">' +
            '<div>' +
              '<span class="checkout-step-eyebrow">Step 1 · Product Preview Before Ordering</span>' +
              '<h2>Review All Order Items (' + totals.itemCount + ' ' + (totals.itemCount === 1 ? 'Unit' : 'Units') + ')</h2>' +
            '</div>' +
            '<div class="checkout-review-head-actions">' +
              '<button type="button" class="btn ' + (state.catalogOpen ? 'btn-primary' : 'btn-outline') + ' btn-sm" id="toggleCheckoutCatalogBtn" aria-expanded="' + (state.catalogOpen ? 'true' : 'false') + '" aria-controls="checkoutCatalogPanel">' +
                (state.catalogOpen ? 'Hide Full Product Catalog' : 'Browse All Products (' + allActive.length + ')') +
              '</button>' +
            '</div>' +
          '</div>' +
          reviewItemsHTML +
          (state.catalogOpen ? renderCatalogExplorerHTML(totals, allActive) : '') +
        '</section>';

      // Section 2: How Your Order Will Be Delivered
      var deliveryGuideHTML = window.NayzoraCart.buildDeliveryGuideHTML(totals.subtotal, settings, {
        stepPrefix: 'Step 2'
      });

      // Section 3: Delivery Form & Order Summary (shown when bag has items)
      var formSectionHTML = '';
      if (totals.items.length > 0) {
        var df = state.draftForm;
        formSectionHTML =
          '<div class="checkout-layout" id="checkoutFormSection">' +
            '<form id="checkoutForm" class="checkout-card" novalidate>' +
              '<span class="checkout-step-eyebrow">Step 3 · Delivery & Payment</span>' +
              '<h2 style="font-size:1.5rem;margin-bottom:18px">Delivery Information</h2>' +
              '<div class="form-row">' +
                '<div class="form-group">' +
                  '<label for="chkName">Full Name *</label>' +
                  '<input type="text" id="chkName" class="form-control" value="' + esc(df.name) + '" required>' +
                  '<span class="field-error" id="errChkName"></span>' +
                '</div>' +
                '<div class="form-group">' +
                  '<label for="chkEmail">Email Address *</label>' +
                  '<input type="email" id="chkEmail" class="form-control" value="' + esc(df.email) + '" required>' +
                  '<span class="field-error" id="errChkEmail"></span>' +
                '</div>' +
              '</div>' +
              '<div class="form-row">' +
                '<div class="form-group">' +
                  '<label for="chkPhone">Phone Number *</label>' +
                  '<input type="tel" id="chkPhone" class="form-control" value="' + esc(df.phone) + '" placeholder="10-digit mobile number" required>' +
                  '<span class="field-error" id="errChkPhone"></span>' +
                '</div>' +
                '<div class="form-group">' +
                  '<label for="chkPin">PIN Code *</label>' +
                  '<input type="text" id="chkPin" class="form-control" value="' + esc(df.pin) + '" maxlength="6" placeholder="6-digit PIN" required>' +
                  '<span class="field-error" id="errChkPin"></span>' +
                '</div>' +
              '</div>' +
              '<div class="form-group">' +
                '<label for="chkAddress">Street Address *</label>' +
                '<input type="text" id="chkAddress" class="form-control" value="' + esc(df.address) + '" placeholder="House / Flat, Street, Landmark" required>' +
                '<span class="field-error" id="errChkAddress"></span>' +
              '</div>' +
              '<div class="form-row">' +
                '<div class="form-group">' +
                  '<label for="chkCity">City *</label>' +
                  '<input type="text" id="chkCity" class="form-control" value="' + esc(df.city) + '" required>' +
                  '<span class="field-error" id="errChkCity"></span>' +
                '</div>' +
                '<div class="form-group">' +
                  '<label for="chkState">State *</label>' +
                  '<input type="text" id="chkState" class="form-control" value="' + esc(df.state) + '" required>' +
                  '<span class="field-error" id="errChkState"></span>' +
                '</div>' +
              '</div>' +
              '<div class="form-group">' +
                '<label for="chkInstructions">Delivery Instructions (Optional)</label>' +
                '<textarea id="chkInstructions" class="form-control" style="min-height:80px" placeholder="Gate code, preferred time, or gift note...">' + esc(df.instructions) + '</textarea>' +
              '</div>' +

              '<h2 style="font-size:1.5rem;margin:28px 0 12px">Payment Option</h2>' +
              '<p style="font-size:0.84rem;color:var(--espresso-muted);margin-bottom:12px">Demo checkout experience — no real payment is processed.</p>' +
              '<div class="payment-options">' +
                '<label class="payment-option">' +
                  '<input type="radio" name="paymentMethod" value="Cash on Delivery"' + (df.paymentMethod === 'Cash on Delivery' ? ' checked' : '') + '>' +
                  '<div><strong>Cash on Delivery</strong><div style="font-size:0.82rem;color:var(--espresso-soft)">Pay in cash or UPI upon delivery at your doorstep.</div></div>' +
                '</label>' +
                '<label class="payment-option">' +
                  '<input type="radio" name="paymentMethod" value="UPI Demo"' + (df.paymentMethod === 'UPI Demo' ? ' checked' : '') + '>' +
                  '<div><strong>UPI Demo</strong><div style="font-size:0.82rem;color:var(--espresso-soft)">Simulated instant UPI confirmation (e.g. yourname@upi).</div></div>' +
                '</label>' +
                '<label class="payment-option">' +
                  '<input type="radio" name="paymentMethod" value="Card Demo"' + (df.paymentMethod === 'Card Demo' ? ' checked' : '') + '>' +
                  '<div><strong>Card Demo</strong><div style="font-size:0.82rem;color:var(--espresso-soft)">Simulated credit/debit card checkout for demo orders.</div></div>' +
                '</label>' +
              '</div>' +
              '<div id="paymentExtraFields"></div>' +
              '<p class="form-feedback" id="checkoutFeedback"></p>' +
              '<button type="submit" class="btn btn-primary btn-lg btn-full" style="margin-top:16px">Place Order · ' + formatPrice(totals.total) + '</button>' +
            '</form>' +

            '<aside class="summary-box">' +
              '<h2>Order Summary</h2>' +
              '<div style="display:grid;gap:12px;margin-bottom:18px;padding-bottom:16px;border-bottom:1px solid var(--border)">' +
                totals.items.map(function (it) {
                  return (
                    '<div style="display:flex;justify-content:space-between;align-items:center;gap:12px;font-size:0.88rem">' +
                      '<div style="display:flex;align-items:center;gap:10px">' +
                        '<img src="' + esc(it.image) + '" alt="' + esc(it.name) + '" style="width:44px;height:44px;border-radius:4px;object-fit:cover;background:var(--ivory-soft)" onerror="window.NayzoraApp.handleImgError(this)">' +
                        '<div><div style="font-weight:500">' + esc(it.name) + '</div><div style="font-size:0.78rem;color:var(--espresso-muted)">Qty ' + it.quantity + (it.colorName ? ' · ' + esc(it.colorName) : '') + '</div></div>' +
                      '</div>' +
                      '<strong class="tabular-nums">' + formatPrice(it.lineTotal) + '</strong>' +
                    '</div>'
                  );
                }).join('') +
              '</div>' +
              '<div class="summary-line"><span>Items (' + totals.itemCount + ')</span><strong>' + formatPrice(totals.subtotal) + '</strong></div>' +
              (totals.discount > 0 ? '<div class="summary-line discount"><span>Coupon (' + esc(totals.appliedCoupon.code) + ')</span><strong>−' + formatPrice(totals.discount) + '</strong></div>' : '') +
              '<div class="summary-line"><span>Shipping</span><strong>' + (totals.shipping === 0 ? 'Complimentary' : formatPrice(totals.shipping)) + '</strong></div>' +
              '<div class="summary-total"><span>Total Payable</span><span>' + formatPrice(totals.total) + '</span></div>' +
              '<div style="margin-top:16px"><a href="cart.html" class="link-arrow">Apply Coupon or Edit Bag</a></div>' +
            '</aside>' +
          '</div>';
      }

      root.innerHTML =
        '<div class="checkout-stack">' +
          reviewSectionHTML +
          deliveryGuideHTML +
          formSectionHTML +
        '</div>';

      // Bind catalog toggle
      var toggleBtn = document.getElementById('toggleCheckoutCatalogBtn');
      if (toggleBtn) {
        toggleBtn.addEventListener('click', function () {
          captureDraftForm();
          state.catalogOpen = !state.catalogOpen;
          renderCheckout(false);
        });
      }

      // Bind catalog category tabs & search
      root.querySelectorAll('[data-chk-cat]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          captureDraftForm();
          state.catalogCategory = btn.getAttribute('data-chk-cat') || 'All';
          renderCheckout(false);
        });
      });

      var searchInput = document.getElementById('checkoutCatalogSearch');
      if (searchInput) {
        if (focusSearch) {
          searchInput.focus();
          var valLen = searchInput.value.length;
          if (searchInput.setSelectionRange) searchInput.setSelectionRange(valLen, valLen);
        }
        searchInput.addEventListener('input', function () {
          captureDraftForm();
          state.catalogSearch = searchInput.value;
          renderCheckout(true);
        });
      }

      // Bind Add to Order from catalog explorer
      root.querySelectorAll('[data-chk-add]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          captureDraftForm();
          var pid = btn.getAttribute('data-chk-add');
          if (window.NayzoraCart.addToCart(pid, 1, false)) {
            renderCheckout(false);
          }
        });
      });

      // Bind Quick View buttons
      root.querySelectorAll('[data-quick-view]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var pid = btn.getAttribute('data-quick-view');
          if (window.NayzoraProducts && window.NayzoraProducts.openQuickView) {
            window.NayzoraProducts.openQuickView(pid);
          }
        });
      });

      // Bind Pre-Order Review quantity steppers & remove buttons
      root.querySelectorAll('[data-chk-dec]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          captureDraftForm();
          var pid = btn.getAttribute('data-chk-dec');
          var item = window.NayzoraCart.getCart().find(function (c) { return c.productId === pid; });
          if (item) {
            window.NayzoraCart.updateQuantity(pid, item.quantity - 1);
            if (window.NayzoraCart.getTotals().items.length === 0) state.catalogOpen = true;
            renderCheckout(false);
          }
        });
      });

      root.querySelectorAll('[data-chk-inc]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          captureDraftForm();
          var pid = btn.getAttribute('data-chk-inc');
          var item = window.NayzoraCart.getCart().find(function (c) { return c.productId === pid; });
          if (item) {
            window.NayzoraCart.updateQuantity(pid, item.quantity + 1);
            renderCheckout(false);
          }
        });
      });

      root.querySelectorAll('[data-chk-qty]').forEach(function (inp) {
        inp.addEventListener('change', function () {
          captureDraftForm();
          var pid = inp.getAttribute('data-chk-qty');
          window.NayzoraCart.updateQuantity(pid, parseInt(inp.value, 10) || 1);
          renderCheckout(false);
        });
      });

      root.querySelectorAll('[data-chk-remove]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          captureDraftForm();
          var pid = btn.getAttribute('data-chk-remove');
          window.NayzoraCart.removeFromCart(pid);
          if (window.NayzoraCart.getTotals().items.length === 0) state.catalogOpen = true;
          renderCheckout(false);
        });
      });

      // Bind Payment Option & Checkout Form submit
      var checkoutForm = document.getElementById('checkoutForm');
      if (checkoutForm) {
        renderPaymentExtraFields(state.draftForm.paymentMethod);

        root.querySelectorAll('input[name="paymentMethod"]').forEach(function (radio) {
          radio.addEventListener('change', function () {
            state.draftForm.paymentMethod = radio.value;
            renderPaymentExtraFields(radio.value);
          });
        });

        checkoutForm.addEventListener('submit', function (e) {
          e.preventDefault();
          document.querySelectorAll('.field-error').forEach(function (el) { el.textContent = ''; });

          var name = document.getElementById('chkName').value.trim();
          var email = document.getElementById('chkEmail').value.trim();
          var phone = document.getElementById('chkPhone').value.trim();
          var address = document.getElementById('chkAddress').value.trim();
          var city = document.getElementById('chkCity').value.trim();
          var stateVal = document.getElementById('chkState').value.trim();
          var pin = document.getElementById('chkPin').value.trim();
          var instructions = document.getElementById('chkInstructions').value.trim();
          var paymentMethod = document.querySelector('input[name="paymentMethod"]:checked').value;

          var valid = true;
          if (name.length < 2) { document.getElementById('errChkName').textContent = 'Full name is required.'; valid = false; }
          if (!Logic.validateEmail(email)) { document.getElementById('errChkEmail').textContent = 'Enter a valid email address.'; valid = false; }
          if (!Logic.validatePhone(phone)) { document.getElementById('errChkPhone').textContent = 'Enter a valid 10-digit phone number.'; valid = false; }
          if (address.length < 5) { document.getElementById('errChkAddress').textContent = 'Enter your full street address.'; valid = false; }
          if (!city) { document.getElementById('errChkCity').textContent = 'City is required.'; valid = false; }
          if (!stateVal) { document.getElementById('errChkState').textContent = 'State is required.'; valid = false; }
          if (!Logic.validatePinCode(pin)) { document.getElementById('errChkPin').textContent = 'Enter a valid 6-digit PIN code.'; valid = false; }

          if (!valid) {
            var fb = document.getElementById('checkoutFeedback');
            fb.className = 'form-feedback error';
            fb.textContent = 'Please fix the highlighted delivery details to complete your order.';
            return;
          }

          var currentTotals = window.NayzoraCart.getTotals();
          if (currentTotals.items.length === 0) {
            var fbEmpty = document.getElementById('checkoutFeedback');
            fbEmpty.className = 'form-feedback error';
            fbEmpty.textContent = 'Please add at least one product before placing your order.';
            return;
          }

          var orderId = Storage.generateId('NZ-ORD');
          var nowIso = new Date().toISOString();

          var newOrder = {
            id: orderId,
            userId: user ? user.id : null,
            customer: {
              name: name,
              email: email,
              phone: phone,
              address: address,
              city: city,
              state: stateVal,
              pin: pin,
              instructions: instructions
            },
            items: currentTotals.items.map(function (it) {
              return {
                productId: it.productId,
                name: it.name,
                size: it.size,
                colorName: it.colorName || '',
                colorHex: it.colorHex || '',
                image: it.image,
                price: it.price,
                quantity: it.quantity,
                lineTotal: it.lineTotal
              };
            }),
            subtotal: currentTotals.subtotal,
            discount: currentTotals.discount,
            couponCode: currentTotals.appliedCoupon ? currentTotals.appliedCoupon.code : null,
            shipping: currentTotals.shipping,
            total: currentTotals.total,
            paymentMethod: paymentMethod,
            status: 'Confirmed',
            createdAt: nowIso,
            statusHistory: {
              'Pending': nowIso,
              'Confirmed': nowIso
            }
          };

          // 1. Save order to LocalStorage
          var orders = Storage.getData(Storage.KEYS.ORDERS, []);
          orders.unshift(newOrder);
          Storage.saveData(Storage.KEYS.ORDERS, orders);

          // 2. Automatically deduct product inventory stock
          var products = Storage.getData(Storage.KEYS.PRODUCTS, []);
          currentTotals.items.forEach(function (it) {
            var prod = products.find(function (p) { return p.id === it.productId; });
            if (prod) {
              prod.stock = Math.max(0, (Number(prod.stock) || 0) - it.quantity);
            }
          });
          Storage.saveData(Storage.KEYS.PRODUCTS, products);

          // 3. Save guest customer to users directory if not already present (for Admin Customers sync)
          var users = Storage.getData(Storage.KEYS.USERS, []);
          if (!users.some(function (u) { return u.email.toLowerCase() === email.toLowerCase(); })) {
            users.push({
              id: Storage.generateId('USR'),
              name: name,
              email: email.toLowerCase(),
              phone: phone,
              password: 'guest-' + Date.now(),
              createdAt: nowIso.slice(0, 10),
              addresses: [{ id: Storage.generateId('ADDR'), label: 'Shipping', address: address, city: city, state: stateVal, pin: pin }]
            });
            Storage.saveData(Storage.KEYS.USERS, users);
          }

          // 4. Save last order ID in SessionStorage & clear cart
          Storage.saveSessionData('nayzora_last_order_id', orderId);
          window.NayzoraCart.clearCart();

          // 5. Redirect to order success page
          window.location.href = 'order-success.html?id=' + encodeURIComponent(orderId);
        });
      }
    }

    // Re-render checkout if Quick View adds an item to cart while on checkout.html
    window.addEventListener('nayzora:cart-updated', function () {
      captureDraftForm();
      renderCheckout(false);
    });

    renderCheckout(false);
  }

  window.NayzoraCheckout = {
    initCheckoutPage: initCheckoutPage
  };
})(window);
