/**
 * NAYZORA BEAUTY — Checkout Validation, Stock Deduction & Order Creation
 */
(function (window) {
  'use strict';

  var Storage = window.NayzoraStorage;
  var Logic = window.NayzoraLogic;

  function initCheckoutPage() {
    var root = document.getElementById('checkoutPageRoot');
    if (!root) return;

    var totals = window.NayzoraCart.getTotals();
    var esc = window.NayzoraProducts.escapeHtml;
    var formatPrice = window.NayzoraProducts.formatPrice;

    if (totals.items.length === 0) {
      root.innerHTML =
        '<div class="empty-state">' +
          '<h2>Your Bag is Empty</h2>' +
          '<p>Add beauty essentials to your bag before proceeding to checkout.</p>' +
          '<a href="shop.html" class="btn btn-primary btn-lg">Explore Shop</a>' +
        '</div>';
      return;
    }

    var user = window.NayzoraAuth ? window.NayzoraAuth.getCurrentUser() : null;
    var savedAddr = user && Array.isArray(user.addresses) && user.addresses[0] ? user.addresses[0] : {};

    root.innerHTML =
      '<div class="checkout-layout">' +
        '<form id="checkoutForm" class="checkout-card" novalidate>' +
          '<h2 style="font-size:1.5rem;margin-bottom:18px">Delivery Information</h2>' +
          '<div class="form-row">' +
            '<div class="form-group">' +
              '<label for="chkName">Full Name *</label>' +
              '<input type="text" id="chkName" class="form-control" value="' + esc(user ? user.name : '') + '" required>' +
              '<span class="field-error" id="errChkName"></span>' +
            '</div>' +
            '<div class="form-group">' +
              '<label for="chkEmail">Email Address *</label>' +
              '<input type="email" id="chkEmail" class="form-control" value="' + esc(user ? user.email : '') + '" required>' +
              '<span class="field-error" id="errChkEmail"></span>' +
            '</div>' +
          '</div>' +
          '<div class="form-row">' +
            '<div class="form-group">' +
              '<label for="chkPhone">Phone Number *</label>' +
              '<input type="tel" id="chkPhone" class="form-control" value="' + esc(user ? user.phone : '') + '" placeholder="10-digit mobile number" required>' +
              '<span class="field-error" id="errChkPhone"></span>' +
            '</div>' +
            '<div class="form-group">' +
              '<label for="chkPin">PIN Code *</label>' +
              '<input type="text" id="chkPin" class="form-control" value="' + esc(savedAddr.pin || '') + '" maxlength="6" placeholder="6-digit PIN" required>' +
              '<span class="field-error" id="errChkPin"></span>' +
            '</div>' +
          '</div>' +
          '<div class="form-group">' +
            '<label for="chkAddress">Street Address *</label>' +
            '<input type="text" id="chkAddress" class="form-control" value="' + esc(savedAddr.address || '') + '" placeholder="House / Flat, Street, Landmark" required>' +
            '<span class="field-error" id="errChkAddress"></span>' +
          '</div>' +
          '<div class="form-row">' +
            '<div class="form-group">' +
              '<label for="chkCity">City *</label>' +
              '<input type="text" id="chkCity" class="form-control" value="' + esc(savedAddr.city || '') + '" required>' +
              '<span class="field-error" id="errChkCity"></span>' +
            '</div>' +
            '<div class="form-group">' +
              '<label for="chkState">State *</label>' +
              '<input type="text" id="chkState" class="form-control" value="' + esc(savedAddr.state || '') + '" required>' +
              '<span class="field-error" id="errChkState"></span>' +
            '</div>' +
          '</div>' +
          '<div class="form-group">' +
            '<label for="chkInstructions">Delivery Instructions (Optional)</label>' +
            '<textarea id="chkInstructions" class="form-control" style="min-height:80px" placeholder="Gate code, preferred time, or gift note..."></textarea>' +
          '</div>' +

          '<h2 style="font-size:1.5rem;margin:28px 0 12px">Payment Option</h2>' +
          '<p style="font-size:0.84rem;color:var(--espresso-muted);margin-bottom:12px">Demo checkout experience — no real payment is processed.</p>' +
          '<div class="payment-options">' +
            '<label class="payment-option">' +
              '<input type="radio" name="paymentMethod" value="Cash on Delivery" checked>' +
              '<div><strong>Cash on Delivery</strong><div style="font-size:0.82rem;color:var(--espresso-soft)">Pay in cash or UPI upon delivery at your doorstep.</div></div>' +
            '</label>' +
            '<label class="payment-option">' +
              '<input type="radio" name="paymentMethod" value="UPI Demo">' +
              '<div><strong>UPI Demo</strong><div style="font-size:0.82rem;color:var(--espresso-soft)">Simulated instant UPI confirmation (e.g. yourname@upi).</div></div>' +
            '</label>' +
            '<label class="payment-option">' +
              '<input type="radio" name="paymentMethod" value="Card Demo">' +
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
                    '<div><div style="font-weight:500">' + esc(it.name) + '</div><div style="font-size:0.78rem;color:var(--espresso-muted)">Qty ' + it.quantity + '</div></div>' +
                  '</div>' +
                  '<strong class="tabular-nums">' + formatPrice(it.lineTotal) + '</strong>' +
                '</div>'
              );
            }).join('') +
          '</div>' +
          '<div class="summary-line"><span>Subtotal</span><strong>' + formatPrice(totals.subtotal) + '</strong></div>' +
          (totals.discount > 0 ? '<div class="summary-line discount"><span>Coupon (' + esc(totals.appliedCoupon.code) + ')</span><strong>−' + formatPrice(totals.discount) + '</strong></div>' : '') +
          '<div class="summary-line"><span>Shipping</span><strong>' + (totals.shipping === 0 ? 'Complimentary' : formatPrice(totals.shipping)) + '</strong></div>' +
          '<div class="summary-total"><span>Total Payable</span><span>' + formatPrice(totals.total) + '</span></div>' +
          '<div style="margin-top:16px"><a href="cart.html" class="link-arrow">Edit Bag or Coupon</a></div>' +
        '</aside>' +
      '</div>';

    // Dynamic demo payment fields
    var extraEl = document.getElementById('paymentExtraFields');
    document.querySelectorAll('input[name="paymentMethod"]').forEach(function (radio) {
      radio.addEventListener('change', function () {
        if (radio.value === 'UPI Demo') {
          extraEl.innerHTML =
            '<div class="payment-demo-fields">' +
              '<div class="form-group" style="margin-bottom:0"><label for="upiId">Demo UPI ID</label><input type="text" id="upiId" class="form-control" placeholder="yourname@upi" value="nayzora.guest@upi"></div>' +
            '</div>';
        } else if (radio.value === 'Card Demo') {
          extraEl.innerHTML =
            '<div class="payment-demo-fields">' +
              '<div class="form-group"><label for="cardNum">Demo Card Number</label><input type="text" id="cardNum" class="form-control" placeholder="4242 •••• •••• 4242" value="4242 4242 4242 4242"></div>' +
              '<div class="form-row"><div class="form-group" style="margin-bottom:0"><label for="cardExp">Expiry</label><input type="text" id="cardExp" class="form-control" value="12/29"></div><div class="form-group" style="margin-bottom:0"><label for="cardCvv">CVV</label><input type="password" id="cardCvv" class="form-control" value="123" maxlength="4"></div></div>' +
            '</div>';
        } else {
          extraEl.innerHTML = '';
        }
      });
    });

    document.getElementById('checkoutForm').addEventListener('submit', function (e) {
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
      var orderId = Storage.generateId('NZ-ORD');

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
        createdAt: new Date().toISOString(),
        statusHistory: {
          'Pending': new Date().toISOString(),
          'Confirmed': new Date().toISOString()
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
          createdAt: new Date().toISOString().slice(0, 10),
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

  window.NayzoraCheckout = {
    initCheckoutPage: initCheckoutPage
  };
})(window);
