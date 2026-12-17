/**
 * NAYZORA BEAUTY — Customer Authentication, Buyer & Seller Account Manager
 * Supports 2 Customer Account Types:
 *   1. Buyer Account  — Shop, wishlist, addresses, order tracking, and optional Seller upgrade.
 *   2. Seller Account — Direct product publishing, inventory/listing management, and seller sales tracking.
 * Uses LocalStorage for persistent users/products & SessionStorage for active sessions.
 */
(function (window) {
  'use strict';

  var Storage = window.NayzoraStorage;
  var Logic = window.NayzoraLogic;

  var SELLER_IMAGE_PRESETS = [
    { label: 'Skincare — Frosted White Cleanser Pump Photo', value: 'src/assets/images/skincare_cleanser_pump_1796442172779.jpg' },
    { label: 'Skincare — Frosted Amber Serum Studio Photo', value: 'src/assets/images/skincare_serum_photo_1796184487761.jpg' },
    { label: 'Skincare — Whipped Ceramide Moisturizer Jar Photo', value: 'src/assets/images/skincare_moisturizer_jar_1796442174367.jpg' },
    { label: 'Skincare — Daily SPF 50 Sunscreen Tube Photo', value: 'src/assets/images/skincare_sunscreen_tube_1796442175580.jpg' },
    { label: 'Skincare — 4-Piece Korean Routine Kit Photo', value: 'src/assets/images/skincare_korean_set_1796442175234.jpg' },
    { label: 'Skincare — 4-Piece Minimalist Alabaster White Kit Photo', value: 'src/assets/images/skincare_white_4piece_1796530072036.jpg' },
    { label: 'Skincare — Periwinkle, Amber & Espresso Serums Photo', value: 'src/assets/images/skincare_pastel_serums_1796530075091.jpg' },
    { label: 'Makeup — Heart-Shaped Magenta Velvet Gift Box Photo', value: 'src/assets/images/makeup_heart_giftbox_1796530069091.jpg' },
    { label: 'Makeup — Hot Fuchsia Polka-Dot Vanity Case Photo', value: 'src/assets/images/makeup_polka_vanity_1796530072011.jpg' },
    { label: 'Makeup — Multi-Color Blender Sponges & Brushes Photo', value: 'src/assets/images/makeup_sponges_brushes_1796530069509.jpg' },
    { label: 'Makeup — Golden Banana Powder, Compact & Noir Fixer Photo', value: 'src/assets/images/makeup_banana_compact_1796530070950.jpg' },
    { label: 'Makeup — Bridal 18-Piece Full-Face Makeup Hamper Photo', value: 'src/assets/images/makeup_bridal_kit_1796443489366.jpg' },
    { label: 'Makeup — BB Cream, CC Cream & Gel Primer Trio Photo', value: 'src/assets/images/makeup_bb_cc_primer_1796443490570.jpg' },
    { label: 'Makeup — Dewy Fixer Spray, Concealer & Loose Powder Photo', value: 'src/assets/images/makeup_fixer_spray_1796443489889.jpg' },
    { label: 'Makeup — 5-Shade Matte Liquid Lipstick Set Photo', value: 'src/assets/images/makeup_liquid_lipsticks_1796443489477.jpg' },
    { label: 'Makeup — Blush Quilted Vanity Makeup Case Photo', value: 'src/assets/images/makeup_vanity_case_1796443492417.jpg' },
    { label: 'Makeup — Faux-Mink Lashes, Eyeliner & Contour Edit Photo', value: 'src/assets/images/makeup_lashes_contour_1796443494731.jpg' },
    { label: 'Makeup — Rose-Gold Blush & Compact Photo', value: 'src/assets/images/makeup_blush_compact_1796442178828.jpg' },
    { label: 'Makeup — Emerald Velvet Lipstick & Blush Photo', value: 'src/assets/images/makeup_lipstick_photo_1796184487870.jpg' },
    { label: 'Skincare — Bakuchiol & Saffron Night Renewal Cream Photo', value: 'src/assets/images/skincare_bakuchiol_cream_1797521983122.jpg' },
    { label: 'Makeup — Champagne Silk Luminizer Highlighter Photo', value: 'src/assets/images/makeup_champagne_highlighter_1797521984120.jpg' },
    { label: 'Haircare — Botanical Shampoo & Conditioner Set Photo', value: 'src/assets/images/haircare_shampoo_set_1796442177064.jpg' },
    { label: 'Haircare — Keratin & Silk Peptide Hair Mask Jar Photo', value: 'src/assets/images/haircare_keratin_mask_1797521982862.jpg' },
    { label: 'Haircare — Rosemary & Redensyl Scalp Dropper Serum Photo', value: 'src/assets/images/haircare_scalp_serum_1797521980205.jpg' },
    { label: 'Haircare — Golden Botanical Elixir Photo', value: 'src/assets/images/haircare_elixir_photo_1796184489600.jpg' },
    { label: 'Bath & Body — Himalayan Rose & Sugar Body Polish Scrub Photo', value: 'src/assets/images/bath_rose_scrub_1797521983416.jpg' },
    { label: 'Bath & Body — Frosted Whipped Butter Jar Photo', value: 'src/assets/images/bath_body_butter_photo_1796184491091.jpg' },
    { label: 'Fragrance — Crystal Eau de Parfum Flacon Photo', value: 'src/assets/images/fragrance_parfum_photo_1796184492773.jpg' },
    { label: 'Fragrance — Velvet Oud & Damask Rose Extrait Flacon Photo', value: 'src/assets/images/perfume_oud_velvet_1797521987505.jpg' }
  ];

  function getUsers() {
    return Storage.getData(Storage.KEYS.USERS, []);
  }

  function saveUsers(users) {
    Storage.saveData(Storage.KEYS.USERS, users);
  }

  function getSession() {
    var s = Storage.getSessionData(Storage.KEYS.SESSION, null);
    if (s && s.userId) return s;
    var persisted = Storage.getData(Storage.KEYS.SESSION, null);
    if (persisted && persisted.userId) {
      Storage.saveSessionData(Storage.KEYS.SESSION, persisted);
      return persisted;
    }
    return null;
  }

  function getCurrentUser() {
    var session = getSession();
    if (!session) return null;
    var users = getUsers();
    var found = users.find(function (u) { return u.id === session.userId; }) || null;
    if (found && !found.accountType) {
      found.accountType = 'buyer';
    }
    return found;
  }

  function setSession(user, rememberMe) {
    var payload = {
      userId: user.id,
      email: user.email,
      name: user.name,
      accountType: user.accountType || 'buyer',
      shopName: user.shopName || '',
      loggedInAt: new Date().toISOString()
    };
    Storage.saveSessionData(Storage.KEYS.SESSION, payload);
    if (rememberMe) {
      Storage.saveData(Storage.KEYS.SESSION, payload);
    } else {
      Storage.removeData(Storage.KEYS.SESSION);
    }
  }

  function logout() {
    Storage.removeSessionData(Storage.KEYS.SESSION);
    Storage.removeData(Storage.KEYS.SESSION);
    if (window.NayzoraApp) window.NayzoraApp.showToast('You have been signed out.');
    window.location.href = 'login.html';
  }

  function initSignupPage() {
    var form = document.getElementById('signupForm');
    if (!form) return;

    var typeRadios = form.querySelectorAll('input[name="signupAccountType"]');
    var typeCards = form.querySelectorAll('[data-type-card]');
    var sellerFields = document.getElementById('sellerSignupFields');
    var submitBtn = document.getElementById('signupSubmitBtn');

    function syncAccountTypeUI() {
      var selected = 'buyer';
      typeRadios.forEach(function (r) { if (r.checked) selected = r.value; });
      typeCards.forEach(function (card) {
        card.classList.toggle('active', card.getAttribute('data-type-card') === selected);
      });
      if (sellerFields) {
        sellerFields.style.display = selected === 'seller' ? 'block' : 'none';
      }
      if (submitBtn) {
        submitBtn.textContent = selected === 'seller' ? 'Create Seller Account' : 'Create Buyer Account';
      }
    }

    typeRadios.forEach(function (r) {
      r.addEventListener('change', syncAccountTypeUI);
    });

    // Support URL param ?type=seller
    var params = new URLSearchParams(window.location.search);
    if (params.get('type') === 'seller') {
      typeRadios.forEach(function (r) { r.checked = (r.value === 'seller'); });
    }
    syncAccountTypeUI();

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var accountType = 'buyer';
      typeRadios.forEach(function (r) { if (r.checked) accountType = r.value; });

      var shopNameEl = document.getElementById('signupShopName');
      var shopBioEl = document.getElementById('signupShopBio');
      var shopName = shopNameEl ? shopNameEl.value.trim() : '';
      var shopBio = shopBioEl ? shopBioEl.value.trim() : '';

      var name = document.getElementById('signupName').value.trim();
      var email = document.getElementById('signupEmail').value.trim().toLowerCase();
      var phone = document.getElementById('signupPhone').value.trim();
      var password = document.getElementById('signupPassword').value;
      var confirm = document.getElementById('signupConfirm').value;
      var fb = document.getElementById('signupFeedback');

      document.querySelectorAll('.field-error').forEach(function (el) { el.textContent = ''; });
      fb.textContent = '';

      var valid = true;
      if (accountType === 'seller' && shopName.length < 2) {
        var errShop = document.getElementById('errSignupShopName');
        if (errShop) errShop.textContent = 'Please enter your seller store or brand name.';
        valid = false;
      }
      if (name.length < 2) {
        document.getElementById('errSignupName').textContent = 'Please enter your full name.';
        valid = false;
      }
      if (!Logic.validateEmail(email)) {
        document.getElementById('errSignupEmail').textContent = 'Please enter a valid email address.';
        valid = false;
      }
      if (!Logic.validatePhone(phone)) {
        document.getElementById('errSignupPhone').textContent = 'Please enter a valid 10-digit phone number.';
        valid = false;
      }
      if (password.length < 6) {
        document.getElementById('errSignupPassword').textContent = 'Password must be at least 6 characters.';
        valid = false;
      }
      if (password !== confirm) {
        document.getElementById('errSignupConfirm').textContent = 'Passwords do not match.';
        valid = false;
      }

      if (!valid) return;

      var users = getUsers();
      if (users.some(function (u) { return u.email.toLowerCase() === email; })) {
        document.getElementById('errSignupEmail').textContent = 'An account with this email already exists.';
        return;
      }

      var newUser = {
        id: Storage.generateId('USR'),
        name: name,
        email: email,
        phone: phone,
        password: password,
        accountType: accountType,
        shopName: accountType === 'seller' ? shopName : '',
        shopBio: accountType === 'seller' ? shopBio : '',
        createdAt: new Date().toISOString().slice(0, 10),
        addresses: []
      };

      users.push(newUser);
      saveUsers(users);
      setSession(newUser, true);

      fb.className = 'form-feedback success';
      fb.textContent = accountType === 'seller'
        ? 'Seller Account created! Opening your Seller Studio...'
        : 'Buyer Account created! Redirecting to your profile...';
      setTimeout(function () {
        window.location.href = 'account.html';
      }, 650);
    });
  }

  function initLoginPage() {
    var form = document.getElementById('loginForm');
    if (!form) return;

    if (getCurrentUser()) {
      window.location.href = 'account.html';
      return;
    }

    // One-click demo fill for Buyer or Seller accounts
    document.querySelectorAll('[data-demo-fill]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var emailVal = btn.getAttribute('data-demo-fill');
        document.getElementById('loginEmail').value = emailVal;
        document.getElementById('loginPassword').value = 'password123';
      });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var email = document.getElementById('loginEmail').value.trim().toLowerCase();
      var password = document.getElementById('loginPassword').value;
      var remember = document.getElementById('loginRemember').checked;
      var fb = document.getElementById('loginFeedback');

      fb.textContent = '';
      if (!Logic.validateEmail(email) || !password) {
        fb.className = 'form-feedback error';
        fb.textContent = 'Please enter a valid email and password.';
        return;
      }

      var users = getUsers();
      var match = users.find(function (u) {
        return u.email.toLowerCase() === email && u.password === password;
      });

      if (!match) {
        fb.className = 'form-feedback error';
        fb.textContent = 'Invalid email or password. Use ananya@example.com (Buyer) or meera@example.com (Seller) with password123.';
        return;
      }

      setSession(match, remember);
      fb.className = 'form-feedback success';
      fb.textContent = 'Welcome back, ' + match.name + ' (' + (match.accountType === 'seller' ? 'Seller Account' : 'Buyer Account') + ')!';

      var params = new URLSearchParams(window.location.search);
      var redirect = params.get('redirect') || 'account.html';
      setTimeout(function () {
        window.location.href = redirect;
      }, 450);
    });
  }

  function initAccountPage() {
    var root = document.getElementById('accountPageRoot');
    if (!root) return;

    var user = getCurrentUser();
    if (!user) {
      root.innerHTML =
        '<div class="empty-state">' +
          '<h2>Sign In to Your Buyer or Seller Account</h2>' +
          '<p>Buyers can manage delivery addresses, wishlist, and order tracking. Sellers can directly list and sell products on NAYZORA BEAUTY.</p>' +
          '<div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap">' +
            '<a href="login.html?redirect=account.html" class="btn btn-primary">Sign In</a>' +
            '<a href="signup.html" class="btn btn-outline">Create Buyer Account</a>' +
            '<a href="signup.html?type=seller" class="btn btn-gold">Open Seller Account</a>' +
          '</div>' +
        '</div>';
      return;
    }

    var esc = window.NayzoraProducts.escapeHtml;
    var formatPrice = window.NayzoraProducts.formatPrice;
    var editingProductId = null;
    var uploadedImageDataUrl = '';

    function getSellerProducts(uid) {
      var all = Storage.getData(Storage.KEYS.PRODUCTS, []);
      return all.filter(function (p) { return p.sellerId === uid; });
    }

    function getSellerOrders(uid) {
      var myProds = getSellerProducts(uid);
      var myIds = {};
      myProds.forEach(function (p) { myIds[p.id] = true; });
      var allOrders = Storage.getData(Storage.KEYS.ORDERS, []);
      var matched = [];
      allOrders.forEach(function (ord) {
        var sellerItems = (ord.items || []).filter(function (it) { return myIds[it.productId]; });
        if (sellerItems.length > 0) {
          var earned = sellerItems.reduce(function (sum, it) {
            return sum + (Number(it.lineTotal) || (Number(it.price) * Number(it.quantity)));
          }, 0);
          matched.push({
            order: ord,
            items: sellerItems,
            earned: earned
          });
        }
      });
      return matched;
    }

    function renderAccountShell(activeTab) {
      var u = getCurrentUser();
      if (!u) {
        window.location.href = 'login.html';
        return;
      }
      var isSeller = u.accountType === 'seller';
      var addrs = Array.isArray(u.addresses) ? u.addresses : [];
      var myOrders = Storage.getData(Storage.KEYS.ORDERS, []).filter(function (o) {
        return o.userId === u.id || (o.customer && o.customer.email.toLowerCase() === u.email.toLowerCase());
      });
      var wishlistCount = Storage.getData(Storage.KEYS.WISHLIST, []).length;
      var initials = u.name.split(' ').map(function (n) { return n[0]; }).join('').toUpperCase().slice(0, 2);

      var sellerProducts = isSeller ? getSellerProducts(u.id) : [];
      var sellerOrders = isSeller ? getSellerOrders(u.id) : [];
      var totalStockUnits = sellerProducts.reduce(function (acc, p) { return acc + (Number(p.stock) || 0); }, 0);
      var totalSellerRevenue = sellerOrders.reduce(function (acc, row) { return acc + row.earned; }, 0);

      var categories = Storage.getData(Storage.KEYS.CATEGORIES, []).filter(function (c) { return c.status !== 'Inactive'; });
      var editingProd = (isSeller && editingProductId)
        ? sellerProducts.find(function (p) { return p.id === editingProductId; }) || null
        : null;

      var panelHTML = '';

      if (activeTab === 'seller-sell' && isSeller) {
        var initImg = uploadedImageDataUrl || (editingProd ? editingProd.image : SELLER_IMAGE_PRESETS[0].value);
        panelHTML =
          '<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;flex-wrap:wrap;margin-bottom:20px">' +
            '<div>' +
              '<span class="section-kicker" style="margin-bottom:4px">Direct Seller Studio · ' + esc(u.shopName || u.name) + '</span>' +
              '<h2 style="font-size:1.65rem;margin-bottom:4px">' + (editingProd ? 'Edit Listed Product' : 'Sell a Product Directly') + '</h2>' +
              '<p style="color:var(--espresso-soft);font-size:0.9rem">Publish any beauty, skincare, makeup, haircare, bath, or fragrance product directly to the live NAYZORA BEAUTY store.</p>' +
            '</div>' +
            (editingProd ? '<button type="button" class="btn btn-outline btn-sm" id="cancelSellerEditBtn">Cancel Edit</button>' : '') +
          '</div>' +
          '<div class="seller-kpi-grid">' +
            '<div class="seller-kpi-card"><div class="seller-kpi-label">Your Live Listings</div><div class="seller-kpi-value tabular-nums">' + sellerProducts.length + '</div></div>' +
            '<div class="seller-kpi-card"><div class="seller-kpi-label">Total Stock Units</div><div class="seller-kpi-value tabular-nums">' + totalStockUnits + '</div></div>' +
            '<div class="seller-kpi-card"><div class="seller-kpi-label">Direct Sales Revenue</div><div class="seller-kpi-value tabular-nums">' + formatPrice(totalSellerRevenue) + '</div></div>' +
          '</div>' +
          '<form id="sellerAddProductForm" novalidate>' +
            '<div class="form-row">' +
              '<div class="form-group">' +
                '<label for="spName">Product Name *</label>' +
                '<input type="text" id="spName" class="form-control" placeholder="e.g. Saffron & Honey Organic Glow Serum" value="' + esc(editingProd ? editingProd.name : '') + '" required>' +
              '</div>' +
              '<div class="form-group">' +
                '<label for="spCategory">Category *</label>' +
                '<select id="spCategory" class="form-control">' +
                  categories.map(function (c) {
                    var sel = editingProd && editingProd.category === c.name ? ' selected' : '';
                    return '<option value="' + esc(c.name) + '"' + sel + '>' + esc(c.name) + '</option>';
                  }).join('') +
                '</select>' +
              '</div>' +
            '</div>' +
            '<div class="form-row">' +
              '<div class="form-group">' +
                '<label for="spSubcategory">Product Type / Subcategory *</label>' +
                '<input type="text" id="spSubcategory" class="form-control" placeholder="e.g. Serum, Lipstick, Face Oil, Soap Bar" value="' + esc(editingProd ? (editingProd.subcategory || '') : '') + '" required>' +
              '</div>' +
              '<div class="form-group">' +
                '<label for="spSize">Size / Weight *</label>' +
                '<input type="text" id="spSize" class="form-control" placeholder="e.g. 50 ml, 100 g, 3.8 g" value="' + esc(editingProd ? (editingProd.size || '') : '50 ml') + '" required>' +
              '</div>' +
            '</div>' +
            '<div class="form-group">' +
              '<label for="spQualityGrade">Product Quality Grade *</label>' +
              '<select id="spQualityGrade" class="form-control">' +
                ['Daily Essential', 'Botanical Reserve', 'Clinical Pro', 'Couture Atelier', 'Grand Reserve'].map(function (q) {
                  var currQ = editingProd ? (editingProd.qualityGrade || 'Botanical Reserve') : 'Botanical Reserve';
                  return '<option value="' + esc(q) + '"' + (currQ === q ? ' selected' : '') + '>' + esc(q) + '</option>';
                }).join('') +
              '</select>' +
            '</div>' +
            '<div class="form-row">' +
              '<div class="form-group">' +
                '<label for="spPrice">Selling Price (₹) *</label>' +
                '<input type="number" id="spPrice" class="form-control" min="1" placeholder="e.g. 899" value="' + esc(editingProd ? editingProd.price : '') + '" required>' +
              '</div>' +
              '<div class="form-group">' +
                '<label for="spOriginalPrice">Original MRP (₹, Optional)</label>' +
                '<input type="number" id="spOriginalPrice" class="form-control" min="1" placeholder="e.g. 1099" value="' + esc(editingProd ? (editingProd.originalPrice || '') : '') + '">' +
              '</div>' +
            '</div>' +
            '<div class="form-row">' +
              '<div class="form-group">' +
                '<label for="spStock">Available Stock Quantity *</label>' +
                '<input type="number" id="spStock" class="form-control" min="1" placeholder="e.g. 25" value="' + esc(editingProd ? editingProd.stock : 20) + '" required>' +
              '</div>' +
              '<div class="form-group">' +
                '<label for="spImagePreset">Product Visual Style</label>' +
                '<select id="spImagePreset" class="form-control">' +
                  SELLER_IMAGE_PRESETS.map(function (opt) {
                    var sel = initImg === opt.value ? ' selected' : '';
                    return '<option value="' + esc(opt.value) + '"' + sel + '>' + esc(opt.label) + '</option>';
                  }).join('') +
                '</select>' +
              '</div>' +
            '</div>' +
            '<div class="form-row" style="align-items:center">' +
              '<div class="form-group">' +
                '<label for="spImageUrl">Or Custom Image URL / Upload Photo</label>' +
                '<input type="url" id="spImageUrl" class="form-control" placeholder="https://... (optional)" value="' + (editingProd && editingProd.image && editingProd.image.indexOf('http') === 0 ? esc(editingProd.image) : '') + '" style="margin-bottom:8px">' +
                '<input type="file" id="spImageFile" accept="image/*" class="form-control" style="padding:8px">' +
              '</div>' +
              '<div class="form-group" style="display:flex;align-items:center;gap:14px">' +
                '<img id="spImgPreview" class="seller-img-preview" src="' + esc(initImg) + '" alt="Product preview">' +
                '<span style="font-size:0.8rem;color:var(--espresso-muted)">Live preview shown on the Shop &amp; Product pages immediately after publishing.</span>' +
              '</div>' +
            '</div>' +
            '<div class="form-group">' +
              '<label for="spDesc">Product Description *</label>' +
              '<textarea id="spDesc" class="form-control" rows="3" placeholder="Describe what makes your product special, texture, aroma, and finish..." required>' + esc(editingProd ? (editingProd.description || '') : '') + '</textarea>' +
            '</div>' +
            '<div class="form-row">' +
              '<div class="form-group">' +
                '<label for="spIngredients">Key Ingredients</label>' +
                '<input type="text" id="spIngredients" class="form-control" placeholder="e.g. Organic Saffron, Sweet Almond Oil, Vitamin E" value="' + esc(editingProd ? (editingProd.ingredients || '') : '') + '">' +
              '</div>' +
              '<div class="form-group">' +
                '<label for="spUsage">How to Use</label>' +
                '<input type="text" id="spUsage" class="form-control" placeholder="e.g. Massage 2–3 drops onto clean damp skin" value="' + esc(editingProd ? (editingProd.usage || '') : '') + '">' +
              '</div>' +
            '</div>' +
            '<div style="display:flex;gap:12px;flex-wrap:wrap;align-items:center">' +
              '<button type="submit" class="btn btn-primary btn-lg">' + (editingProd ? 'Save Product Updates' : 'Publish Product to Live Store') + '</button>' +
              '<button type="button" class="btn btn-outline" data-acc-tab="seller-products">Manage My Listings (' + sellerProducts.length + ')</button>' +
            '</div>' +
            '<div class="form-feedback" id="sellerProductFeedback" style="margin-top:12px"></div>' +
          '</form>';
      } else if (activeTab === 'seller-products' && isSeller) {
        panelHTML =
          '<div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:20px">' +
            '<div>' +
              '<h2 style="font-size:1.55rem;margin-bottom:4px">My Listed Products (' + sellerProducts.length + ')</h2>' +
              '<p style="color:var(--espresso-soft);font-size:0.9rem">Products you publish appear instantly for all Buyers across Shop, Category pages, and Search.</p>' +
            '</div>' +
            '<button type="button" class="btn btn-primary btn-sm" id="sellerNewListingBtn">+ Sell New Product</button>' +
          '</div>' +
          (sellerProducts.length === 0
            ? '<div class="empty-state" style="padding:36px 20px">' +
                '<h3>No products listed yet</h3>' +
                '<p>Publish your first product directly to the NAYZORA BEAUTY storefront in under a minute.</p>' +
                '<button type="button" class="btn btn-primary" id="sellerEmptySellBtn">Sell Your First Product</button>' +
              '</div>'
            : '<div class="seller-product-list">' +
                sellerProducts.map(function (p) {
                  var isActive = p.status !== 'Inactive';
                  return (
                    '<div class="seller-product-row">' +
                      '<img class="seller-product-thumb" src="' + esc(p.image) + '" alt="' + esc(p.name) + '" onerror="window.NayzoraApp.handleImgError(this)">' +
                      '<div>' +
                        '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:4px">' +
                          '<strong style="font-size:1rem;color:var(--espresso)">' + esc(p.name) + '</strong>' +
                          '<span class="account-role-badge ' + (isActive ? 'seller' : 'buyer') + '">' + (isActive ? 'Live' : 'Paused') + '</span>' +
                        '</div>' +
                        '<div style="font-size:0.84rem;color:var(--espresso-soft)">' +
                          esc(p.category) + (p.subcategory ? ' · ' + esc(p.subcategory) : '') + ' · ' +
                          '<strong>' + formatPrice(p.price) + '</strong> · Stock: <strong class="tabular-nums">' + p.stock + '</strong>' +
                        '</div>' +
                      '</div>' +
                      '<div class="seller-product-actions">' +
                        '<a href="product-details.html?id=' + encodeURIComponent(p.id) + '" class="btn btn-outline btn-sm">View Live</a>' +
                        '<button type="button" class="btn btn-outline btn-sm" data-seller-edit="' + esc(p.id) + '">Edit</button>' +
                        '<button type="button" class="btn btn-outline btn-sm" data-seller-toggle="' + esc(p.id) + '">' + (isActive ? 'Pause' : 'Activate') + '</button>' +
                        '<button type="button" class="btn btn-ghost btn-sm" style="color:var(--danger)" data-seller-del="' + esc(p.id) + '">Delete</button>' +
                      '</div>' +
                    '</div>'
                  );
                }).join('') +
              '</div>');
      } else if (activeTab === 'seller-orders' && isSeller) {
        panelHTML =
          '<h2 style="font-size:1.55rem;margin-bottom:6px">Customer Orders for Your Products (' + sellerOrders.length + ')</h2>' +
          '<p style="color:var(--espresso-soft);margin-bottom:22px;font-size:0.9rem">Track every buyer purchase containing items listed by <strong>' + esc(u.shopName || u.name) + '</strong>.</p>' +
          (sellerOrders.length === 0
            ? '<div class="empty-state" style="padding:36px 20px">' +
                '<h3>No customer sales yet</h3>' +
                '<p>Once a buyer orders one of your listed products, their order details and your earnings will appear here automatically.</p>' +
                '<a href="shop.html" class="btn btn-outline">Browse Live Storefront</a>' +
              '</div>'
            : '<div class="seller-product-list">' +
                sellerOrders.map(function (row) {
                  var o = row.order;
                  return (
                    '<div class="address-card">' +
                      '<div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:10px">' +
                        '<div><strong>' + esc(o.id) + '</strong> · <span style="font-size:0.84rem;color:var(--espresso-soft)">Buyer: ' + esc(o.customer ? o.customer.name : 'Customer') + '</span></div>' +
                        '<span class="account-role-badge seller">' + esc(o.status) + '</span>' +
                      '</div>' +
                      '<ul style="font-size:0.88rem;color:var(--espresso-soft);margin-bottom:10px;padding-left:18px;list-style:disc">' +
                        row.items.map(function (it) {
                          return '<li>' + esc(it.name) + ' × ' + it.quantity + ' (' + formatPrice(it.lineTotal || (it.price * it.quantity)) + ')</li>';
                        }).join('') +
                      '</ul>' +
                      '<div style="display:flex;justify-content:space-between;align-items:center;font-size:0.85rem">' +
                        '<span>Placed: ' + esc(new Date(o.createdAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })) + '</span>' +
                        '<strong>Your Earnings: ' + formatPrice(row.earned) + '</strong>' +
                      '</div>' +
                    '</div>'
                  );
                }).join('') +
              '</div>');
      } else if (activeTab === 'become-seller' && !isSeller) {
        panelHTML =
          '<span class="section-kicker" style="margin-bottom:4px">Upgrade Account</span>' +
          '<h2 style="font-size:1.6rem;margin-bottom:6px">Switch to a Seller Account</h2>' +
          '<p style="color:var(--espresso-soft);margin-bottom:22px;font-size:0.92rem">Activate your Seller Studio to publish and sell beauty products directly on NAYZORA BEAUTY while keeping all your Buyer orders, wishlist, and addresses.</p>' +
          '<form id="upgradeToSellerForm" novalidate>' +
            '<div class="form-group">' +
              '<label for="upgShopName">Your Seller Store / Brand Name *</label>' +
              '<input type="text" id="upgShopName" class="form-control" placeholder="e.g. Ananya Botanical Atelier" required>' +
            '</div>' +
            '<div class="form-group">' +
              '<label for="upgShopBio">What Products Will You Sell? (Optional)</label>' +
              '<textarea id="upgShopBio" class="form-control" rows="3" placeholder="e.g. Handcrafted herbal face oils, botanical lip balms, and artisanal soaps"></textarea>' +
            '</div>' +
            '<button type="submit" class="btn btn-gold btn-lg">Activate Seller Account Now</button>' +
            '<p class="form-feedback" id="upgradeSellerFeedback"></p>' +
          '</form>';
      } else if (activeTab === 'profile') {
        panelHTML =
          '<div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:6px">' +
            '<h2 style="font-size:1.55rem">Personal Information</h2>' +
            '<span class="account-role-badge ' + (isSeller ? 'seller' : 'buyer') + '">' + (isSeller ? 'Seller Account' : 'Buyer Account') + '</span>' +
          '</div>' +
          '<p style="color:var(--espresso-soft);margin-bottom:24px;font-size:0.9rem">Update your profile details used across NAYZORA BEAUTY.</p>' +
          '<form id="editProfileForm" novalidate>' +
            '<div class="form-row">' +
              '<div class="form-group"><label for="profName">Full Name</label><input type="text" id="profName" class="form-control" value="' + esc(u.name) + '" required></div>' +
              '<div class="form-group"><label for="profPhone">Phone Number</label><input type="tel" id="profPhone" class="form-control" value="' + esc(u.phone || '') + '" required></div>' +
            '</div>' +
            '<div class="form-group"><label for="profEmail">Email Address</label><input type="email" id="profEmail" class="form-control" value="' + esc(u.email) + '" readonly style="background:var(--ivory-soft)"></div>' +
            (isSeller
              ? '<div class="form-row">' +
                  '<div class="form-group"><label for="profShopName">Seller Store / Brand Name</label><input type="text" id="profShopName" class="form-control" value="' + esc(u.shopName || '') + '" required></div>' +
                  '<div class="form-group"><label for="profShopBio">Store Specialty</label><input type="text" id="profShopBio" class="form-control" value="' + esc(u.shopBio || '') + '"></div>' +
                '</div>'
              : '') +
            '<button type="submit" class="btn btn-primary">Save Changes</button>' +
            '<p class="form-feedback" id="profileFeedback"></p>' +
          '</form>' +
          (!isSeller
            ? '<div class="seller-upgrade-banner">' +
                '<h3 style="font-size:1.2rem;margin-bottom:6px">Want to Sell Your Own Products?</h3>' +
                '<p style="font-size:0.88rem;color:var(--espresso-soft);margin-bottom:14px">You are currently signed in with a <strong>Buyer Account</strong>. Upgrade to a <strong>Seller Account</strong> in one click to list and sell products directly to NAYZORA BEAUTY customers.</p>' +
                '<button type="button" class="btn btn-gold btn-sm" data-acc-tab="become-seller">Become a Seller →</button>' +
              '</div>'
            : '');
      } else if (activeTab === 'addresses') {
        panelHTML =
          '<h2 style="font-size:1.55rem;margin-bottom:6px">Saved Addresses</h2>' +
          '<p style="color:var(--espresso-soft);margin-bottom:24px;font-size:0.9rem">Manage your shipping destinations for faster checkout.</p>' +
          (addrs.length
            ? '<div class="address-grid">' + addrs.map(function (a) {
                return (
                  '<div class="address-card">' +
                    '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">' +
                      '<strong>' + esc(a.label || 'Address') + '</strong>' +
                      '<button type="button" class="btn btn-ghost btn-sm" data-del-addr="' + esc(a.id) + '" style="color:var(--danger)">Delete</button>' +
                    '</div>' +
                    '<p style="font-size:0.88rem;color:var(--espresso-soft)">' + esc(a.address) + '<br>' + esc(a.city) + ', ' + esc(a.state) + ' — ' + esc(a.pin) + '</p>' +
                  '</div>'
                );
              }).join('') + '</div>'
            : '<p style="color:var(--espresso-muted);margin-bottom:20px">No saved addresses yet. Add one below.</p>') +
          '<h3 style="font-size:1.18rem;margin:18px 0 14px">Add New Address</h3>' +
          '<form id="addAddressForm" novalidate>' +
            '<div class="form-row">' +
              '<div class="form-group"><label for="addrLabel">Label (e.g. Home, Office)</label><input type="text" id="addrLabel" class="form-control" placeholder="Home" required></div>' +
              '<div class="form-group"><label for="addrPin">PIN Code</label><input type="text" id="addrPin" class="form-control" placeholder="400050" maxlength="6" required></div>' +
            '</div>' +
            '<div class="form-group"><label for="addrStreet">Street Address</label><input type="text" id="addrStreet" class="form-control" placeholder="Apartment, Street, Area" required></div>' +
            '<div class="form-row">' +
              '<div class="form-group"><label for="addrCity">City</label><input type="text" id="addrCity" class="form-control" required></div>' +
              '<div class="form-group"><label for="addrState">State</label><input type="text" id="addrState" class="form-control" required></div>' +
            '</div>' +
            '<button type="submit" class="btn btn-primary">Save Address</button>' +
            '<p class="form-feedback" id="addrFeedback"></p>' +
          '</form>';
      }

      root.innerHTML =
        '<div class="account-layout">' +
          '<aside class="account-sidebar">' +
            '<div class="account-user-box">' +
              '<div class="account-avatar">' + esc(initials) + '</div>' +
              '<div style="margin-bottom:6px"><span class="account-role-badge ' + (isSeller ? 'seller' : 'buyer') + '">' + (isSeller ? 'Seller Account' : 'Buyer Account') + '</span></div>' +
              '<h2 style="font-size:1.2rem;margin-bottom:2px">' + esc(u.name) + '</h2>' +
              (isSeller && u.shopName ? '<p style="font-size:0.84rem;font-weight:600;color:var(--gold-deep);margin-bottom:2px">' + esc(u.shopName) + '</p>' : '') +
              '<p style="font-size:0.82rem;color:var(--espresso-muted)">' + esc(u.email) + '</p>' +
            '</div>' +
            '<nav class="account-nav" aria-label="Account sections">' +
              (isSeller
                ? '<button type="button" data-acc-tab="seller-sell" class="' + (activeTab === 'seller-sell' ? 'active' : '') + '">Sell a Product <span>+</span></button>' +
                  '<button type="button" data-acc-tab="seller-products" class="' + (activeTab === 'seller-products' ? 'active' : '') + '">My Listings <span>(' + sellerProducts.length + ')</span></button>' +
                  '<button type="button" data-acc-tab="seller-orders" class="' + (activeTab === 'seller-orders' ? 'active' : '') + '">Seller Sales <span>(' + sellerOrders.length + ')</span></button>'
                : '<button type="button" data-acc-tab="become-seller" class="' + (activeTab === 'become-seller' ? 'active' : '') + '">Become a Seller <span>→</span></button>') +
              '<button type="button" data-acc-tab="profile" class="' + (activeTab === 'profile' ? 'active' : '') + '">Personal Profile</button>' +
              '<button type="button" data-acc-tab="addresses" class="' + (activeTab === 'addresses' ? 'active' : '') + '">Addresses <span>(' + addrs.length + ')</span></button>' +
              '<a href="my-orders.html">My Orders <span>(' + myOrders.length + ')</span></a>' +
              '<a href="wishlist.html">Wishlist <span>(' + wishlistCount + ')</span></a>' +
              '<button type="button" id="accountLogoutBtn" style="color:var(--danger);margin-top:8px">Sign Out</button>' +
            '</nav>' +
          '</aside>' +
          '<div class="account-panel">' + panelHTML + '</div>' +
        '</div>';

      // Bind tab buttons
      root.querySelectorAll('[data-acc-tab]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var targetTab = btn.getAttribute('data-acc-tab');
          if (targetTab !== 'seller-sell') {
            editingProductId = null;
            uploadedImageDataUrl = '';
          }
          renderAccountShell(targetTab);
        });
      });

      document.getElementById('accountLogoutBtn').addEventListener('click', logout);

      // Seller Direct-Sell Form handlers
      var sellForm = document.getElementById('sellerAddProductForm');
      if (sellForm) {
        var presetSel = document.getElementById('spImagePreset');
        var urlInput = document.getElementById('spImageUrl');
        var fileInput = document.getElementById('spImageFile');
        var previewImg = document.getElementById('spImgPreview');

        if (presetSel) {
          presetSel.addEventListener('change', function () {
            uploadedImageDataUrl = '';
            if (urlInput) urlInput.value = '';
            if (previewImg) previewImg.src = presetSel.value;
          });
        }
        if (urlInput) {
          urlInput.addEventListener('input', function () {
            var val = urlInput.value.trim();
            if (val && previewImg) previewImg.src = val;
            else if (previewImg && presetSel) previewImg.src = presetSel.value;
          });
        }
        if (fileInput) {
          fileInput.addEventListener('change', function () {
            var file = fileInput.files && fileInput.files[0];
            if (!file) return;
            var reader = new FileReader();
            reader.onload = function (ev) {
              uploadedImageDataUrl = ev.target.result;
              if (previewImg) previewImg.src = uploadedImageDataUrl;
            };
            reader.readAsDataURL(file);
          });
        }

        var cancelEditBtn = document.getElementById('cancelSellerEditBtn');
        if (cancelEditBtn) {
          cancelEditBtn.addEventListener('click', function () {
            editingProductId = null;
            uploadedImageDataUrl = '';
            renderAccountShell('seller-sell');
          });
        }

        sellForm.addEventListener('submit', function (e) {
          e.preventDefault();
          var name = document.getElementById('spName').value.trim();
          var category = document.getElementById('spCategory').value;
          var subcategory = document.getElementById('spSubcategory').value.trim() || 'Signature';
          var size = document.getElementById('spSize').value.trim() || 'Standard';
          var qualityGradeEl = document.getElementById('spQualityGrade');
          var qualityGrade = qualityGradeEl ? qualityGradeEl.value : 'Botanical Reserve';
          var price = Number(document.getElementById('spPrice').value);
          var originalPrice = Number(document.getElementById('spOriginalPrice').value) || Math.round(price * 1.15);
          var stock = parseInt(document.getElementById('spStock').value, 10);
          var desc = document.getElementById('spDesc').value.trim();
          var ingredients = document.getElementById('spIngredients').value.trim() || 'Crafted with clean botanical ingredients by ' + (u.shopName || u.name) + '.';
          var usage = document.getElementById('spUsage').value.trim() || 'Apply gently as part of your daily beauty ritual.';
          var customUrl = urlInput ? urlInput.value.trim() : '';
          var imgSrc = uploadedImageDataUrl || customUrl || (presetSel ? presetSel.value : SELLER_IMAGE_PRESETS[0].value);
          var fb = document.getElementById('sellerProductFeedback');

          if (name.length < 3 || !price || price <= 0 || !stock || stock <= 0 || desc.length < 10) {
            fb.className = 'form-feedback error';
            fb.textContent = 'Please enter a valid product name, selling price, stock quantity, and short description (at least 10 characters).';
            return;
          }

          var allProds = Storage.getData(Storage.KEYS.PRODUCTS, []);
          var sellerBrand = u.shopName || u.name;

          if (editingProd) {
            allProds = allProds.map(function (p) {
              if (p.id === editingProd.id && p.sellerId === u.id) {
                p.name = name;
                p.brand = sellerBrand;
                p.sellerName = sellerBrand;
                p.category = category;
                p.subcategory = subcategory;
                p.qualityGrade = qualityGrade;
                p.size = size;
                p.price = price;
                p.originalPrice = Math.max(price, originalPrice);
                p.stock = stock;
                p.image = imgSrc;
                p.gallery = [imgSrc];
                p.description = desc;
                p.ingredients = ingredients;
                p.usage = usage;
              }
              return p;
            });
            Storage.saveData(Storage.KEYS.PRODUCTS, allProds);
            var savedId = editingProd.id;
            editingProductId = null;
            uploadedImageDataUrl = '';
            window.NayzoraApp.showToast('Product updated live on the storefront!');
            renderAccountShell('seller-products');
            return savedId;
          } else {
            var newId = Storage.generateId('NZS');
            var newProduct = {
              id: newId,
              sku: 'SEL-' + newId.slice(-5),
              name: name,
              brand: sellerBrand,
              sellerId: u.id,
              sellerName: sellerBrand,
              category: category,
              subcategory: subcategory,
              qualityGrade: qualityGrade,
              price: price,
              originalPrice: Math.max(price, originalPrice),
              image: imgSrc,
              gallery: [imgSrc],
              rating: 5.0,
              reviewCount: 0,
              stock: stock,
              size: size,
              description: desc,
              ingredients: ingredients,
              benefits: ['Directly crafted and sold by ' + sellerBrand, 'Freshly packed and dispatched with tracking'],
              usage: usage,
              keywords: [category.toLowerCase(), subcategory.toLowerCase(), sellerBrand.toLowerCase(), name.toLowerCase()],
              status: 'Active',
              featured: false,
              bestSeller: false,
              newArrival: true,
              createdAt: new Date().toISOString().slice(0, 10)
            };
            allProds.unshift(newProduct);
            Storage.saveData(Storage.KEYS.PRODUCTS, allProds);
            uploadedImageDataUrl = '';
            window.NayzoraApp.showToast('"' + name + '" is now live for sale!');
            fb.className = 'form-feedback success';
            fb.innerHTML = 'Published! <strong>' + esc(name) + '</strong> is live on the store — <a href="product-details.html?id=' + encodeURIComponent(newId) + '" style="text-decoration:underline;font-weight:600">View Live Product →</a>';
            sellForm.reset();
            document.getElementById('spStock').value = 20;
            document.getElementById('spSize').value = '50 ml';
            if (previewImg && presetSel) previewImg.src = presetSel.value;
            // Refresh KPI counters gently on next tab switch or update count text
            var listingsBtn = root.querySelector('[data-acc-tab="seller-products"]');
            if (listingsBtn) {
              var newCount = getSellerProducts(u.id).length;
              listingsBtn.innerHTML = 'My Listings <span>(' + newCount + ')</span>';
            }
          }
        });
      }

      // Seller Listings action buttons
      var newListBtn = document.getElementById('sellerNewListingBtn');
      if (newListBtn) newListBtn.addEventListener('click', function () { editingProductId = null; renderAccountShell('seller-sell'); });
      var emptySellBtn = document.getElementById('sellerEmptySellBtn');
      if (emptySellBtn) emptySellBtn.addEventListener('click', function () { editingProductId = null; renderAccountShell('seller-sell'); });

      root.querySelectorAll('[data-seller-edit]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          editingProductId = btn.getAttribute('data-seller-edit');
          uploadedImageDataUrl = '';
          renderAccountShell('seller-sell');
        });
      });

      root.querySelectorAll('[data-seller-toggle]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var pid = btn.getAttribute('data-seller-toggle');
          var allProds = Storage.getData(Storage.KEYS.PRODUCTS, []).map(function (p) {
            if (p.id === pid && p.sellerId === u.id) {
              p.status = p.status === 'Inactive' ? 'Active' : 'Inactive';
            }
            return p;
          });
          Storage.saveData(Storage.KEYS.PRODUCTS, allProds);
          window.NayzoraApp.showToast('Listing visibility updated.');
          renderAccountShell('seller-products');
        });
      });

      root.querySelectorAll('[data-seller-del]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var pid = btn.getAttribute('data-seller-del');
          var allProds = Storage.getData(Storage.KEYS.PRODUCTS, []).filter(function (p) {
            return !(p.id === pid && p.sellerId === u.id);
          });
          Storage.saveData(Storage.KEYS.PRODUCTS, allProds);
          window.NayzoraApp.showToast('Product removed from store.');
          renderAccountShell('seller-products');
        });
      });

      // Buyer -> Seller Upgrade form
      var upgradeForm = document.getElementById('upgradeToSellerForm');
      if (upgradeForm) {
        upgradeForm.addEventListener('submit', function (e) {
          e.preventDefault();
          var shopName = document.getElementById('upgShopName').value.trim();
          var shopBio = document.getElementById('upgShopBio').value.trim();
          var fb = document.getElementById('upgradeSellerFeedback');
          if (shopName.length < 2) {
            fb.className = 'form-feedback error';
            fb.textContent = 'Please enter a Seller Store or Brand Name (at least 2 characters).';
            return;
          }
          var users = getUsers().map(function (item) {
            if (item.id === u.id) {
              item.accountType = 'seller';
              item.shopName = shopName;
              item.shopBio = shopBio;
            }
            return item;
          });
          saveUsers(users);
          setSession(
            { id: u.id, email: u.email, name: u.name, accountType: 'seller', shopName: shopName },
            Boolean(Storage.getData(Storage.KEYS.SESSION))
          );
          window.NayzoraApp.showToast('Seller Account activated! You can now publish products directly.');
          renderAccountShell('seller-sell');
        });
      }

      // Personal Profile edit
      var profForm = document.getElementById('editProfileForm');
      if (profForm) {
        profForm.addEventListener('submit', function (e) {
          e.preventDefault();
          var newName = document.getElementById('profName').value.trim();
          var newPhone = document.getElementById('profPhone').value.trim();
          var newShopNameEl = document.getElementById('profShopName');
          var newShopBioEl = document.getElementById('profShopBio');
          var newShopName = newShopNameEl ? newShopNameEl.value.trim() : (u.shopName || '');
          var newShopBio = newShopBioEl ? newShopBioEl.value.trim() : (u.shopBio || '');
          var fb = document.getElementById('profileFeedback');
          if (newName.length < 2 || !Logic.validatePhone(newPhone) || (isSeller && newShopName.length < 2)) {
            fb.className = 'form-feedback error';
            fb.textContent = 'Please provide a valid name, 10-digit phone number' + (isSeller ? ', and store name.' : '.');
            return;
          }
          var users = getUsers().map(function (item) {
            if (item.id === u.id) {
              item.name = newName;
              item.phone = newPhone;
              if (isSeller) {
                item.shopName = newShopName;
                item.shopBio = newShopBio;
              }
            }
            return item;
          });
          saveUsers(users);
          setSession(
            { id: u.id, email: u.email, name: newName, accountType: u.accountType, shopName: newShopName },
            Boolean(Storage.getData(Storage.KEYS.SESSION))
          );
          window.NayzoraApp.showToast('Profile updated successfully.');
          renderAccountShell('profile');
        });
      }

      // Addresses form
      var addrForm = document.getElementById('addAddressForm');
      if (addrForm) {
        addrForm.addEventListener('submit', function (e) {
          e.preventDefault();
          var label = document.getElementById('addrLabel').value.trim();
          var street = document.getElementById('addrStreet').value.trim();
          var city = document.getElementById('addrCity').value.trim();
          var stateVal = document.getElementById('addrState').value.trim();
          var pin = document.getElementById('addrPin').value.trim();
          var fb = document.getElementById('addrFeedback');

          if (!label || !street || !city || !stateVal || !Logic.validatePinCode(pin)) {
            fb.className = 'form-feedback error';
            fb.textContent = 'Please fill all fields including a valid 6-digit PIN code.';
            return;
          }
          var users = getUsers().map(function (item) {
            if (item.id === u.id) {
              item.addresses = item.addresses || [];
              item.addresses.push({
                id: Storage.generateId('ADDR'),
                label: label,
                address: street,
                city: city,
                state: stateVal,
                pin: pin
              });
            }
            return item;
          });
          saveUsers(users);
          window.NayzoraApp.showToast('Address added.');
          renderAccountShell('addresses');
        });
      }

      root.querySelectorAll('[data-del-addr]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var aid = btn.getAttribute('data-del-addr');
          var users = getUsers().map(function (item) {
            if (item.id === u.id) {
              item.addresses = (item.addresses || []).filter(function (a) { return a.id !== aid; });
            }
            return item;
          });
          saveUsers(users);
          window.NayzoraApp.showToast('Address removed.');
          renderAccountShell('addresses');
        });
      });
    }

    // Sellers land directly on their Direct-Sell Studio; Buyers land on Personal Profile
    renderAccountShell(user.accountType === 'seller' ? 'seller-sell' : 'profile');
  }

  window.NayzoraAuth = {
    getCurrentUser: getCurrentUser,
    logout: logout,
    initSignupPage: initSignupPage,
    initLoginPage: initLoginPage,
    initAccountPage: initAccountPage
  };
})(window);
