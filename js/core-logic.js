/**
 * NAYZORA BEAUTY — Pure Domain Logic (UMD: Browser window.NayzoraLogic & Node tests)
 * Handles pricing, shipping rules, coupon validation, filtering/sorting,
 * inventory thresholds, dashboard metrics, and form validation.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.NayzoraLogic = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : window, function () {
  'use strict';

  var LOW_STOCK_THRESHOLD = 10;
  var QUALITY_GRADES = [
    'Daily Essential',
    'Botanical Reserve',
    'Clinical Pro',
    'Couture Atelier',
    'Grand Reserve'
  ];
  var ORDER_STATUSES = [
    'Pending',
    'Confirmed',
    'Processing',
    'Shipped',
    'Reached CPD Center',
    'Out for Delivery',
    'Delivered',
    'Cancelled'
  ];

  function getProductQualityGrade(product) {
    if (!product) return 'Botanical Reserve';
    if (product.qualityGrade && QUALITY_GRADES.indexOf(product.qualityGrade) !== -1) {
      return product.qualityGrade;
    }
    var price = Number(product.price) || 0;
    var name = String(product.name || '').toLowerCase();
    var sub = String(product.subcategory || '').toLowerCase();
    if (price >= 1800 || name.indexOf('extrait') !== -1 || name.indexOf('24k') !== -1 || name.indexOf('couture') !== -1) {
      return 'Couture Atelier';
    }
    if (
      price >= 1150 ||
      name.indexOf('retinol') !== -1 ||
      name.indexOf('peptide') !== -1 ||
      name.indexOf('niacinamide') !== -1 ||
      name.indexOf('salicylic') !== -1 ||
      name.indexOf('azelaic') !== -1 ||
      name.indexOf('vitamin c') !== -1 ||
      name.indexOf('keratin') !== -1 ||
      sub.indexOf('serum') !== -1
    ) {
      return 'Clinical Pro';
    }
    if (price < 750) {
      return 'Daily Essential';
    }
    return 'Botanical Reserve';
  }

  var QUALITY_PROFILE_META = {
    'Daily Essential': {
      tierRank: 1,
      standardCode: 'Clean Daily Standard',
      puritySeal: 'pH-Balanced · Paraben & Sulfate-Free · Cruelty-Free',
      baseNote: 'Gentle everyday clean formula tested for barrier comfort and sensitive daily wear.'
    },
    'Botanical Reserve': {
      tierRank: 2,
      standardCode: 'Cold-Pressed Reserve',
      puritySeal: '100% Botanical Actives · Small-Batch · Mineral-Pure',
      baseNote: 'Small-batch cold-pressed botanical actives harvested at peak potency with clean emollients.'
    },
    'Clinical Pro': {
      tierRank: 3,
      standardCode: 'Derm-Active Clinical',
      puritySeal: 'Dermatologist Evaluated · Bio-Active Grade · Non-Comedogenic',
      baseNote: 'Targeted multi-active concentrations formulated with clinical stability and barrier support.'
    },
    'Couture Atelier': {
      tierRank: 4,
      standardCode: 'Haute Atelier Edition',
      puritySeal: 'Fine Botanical Absolutes · Artisan Crafted · Sealed Batch',
      baseNote: 'Elevated luxury craftsmanship blending rare botanicals, jewel compacts, and fine-fragrance artistry.'
    },
    'Grand Reserve': {
      tierRank: 5,
      standardCode: 'Grand Cru Pure Lab',
      puritySeal: 'ISO-22716 Audited · Triple-Purified Actives · Micro-Batch Lot',
      baseNote: 'Our pinnacle Grand Reserve standard combining maximum active bio-availability with lab-audited purity.'
    }
  };

  function getProductQualityProfile(product) {
    var grade = getProductQualityGrade(product);
    var meta = QUALITY_PROFILE_META[grade] || QUALITY_PROFILE_META['Botanical Reserve'];
    var cat = String((product && (product.wbCategory || product.category)) || 'Beauty').toLowerCase();
    var categoryAssurance = 'Lab-audited clean formulation & cruelty-free guarantee';
    if (cat.indexOf('fragrance') !== -1 || cat.indexOf('perfum') !== -1) {
      categoryAssurance = 'IFRA-compliant botanical absolutes · Macerated in small lots';
    } else if (cat.indexOf('hair') !== -1) {
      categoryAssurance = 'Zero harsh sulfates, silicones, or mineral oil buildup';
    } else if (cat.indexOf('bath') !== -1 || cat.indexOf('body') !== -1) {
      categoryAssurance = 'Cold-whipped organic lipids · Gentle micro-polishing grade';
    } else if (cat.indexOf('makeup') !== -1 || cat.indexOf('lip') !== -1 || cat.indexOf('eye') !== -1) {
      categoryAssurance = 'Talc-free micronized mineral pigments · Cushion skin-first wear';
    } else {
      categoryAssurance = 'Dermatologist patch-tested · Microbiome & barrier friendly';
    }

    return {
      grade: grade,
      tierRank: meta.tierRank,
      standardCode: meta.standardCode,
      puritySeal: meta.puritySeal,
      summary: meta.baseNote,
      checks: [
        'Batch Freshness & Seal Verified',
        categoryAssurance,
        '100% Cruelty-Free & Clean Sourced'
      ]
    };
  }

  function roundMoney(value) {
    return Math.round((Number(value) || 0) * 100) / 100;
  }

  function formatCurrency(amount, symbol) {
    var curr = symbol || '₹';
    var num = roundMoney(amount);
    var formatted = Number.isInteger(num)
      ? num.toLocaleString('en-IN')
      : num.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    return curr + formatted;
  }

  function getDiscountPercent(price, originalPrice) {
    var p = Number(price) || 0;
    var op = Number(originalPrice) || 0;
    if (op <= p || op <= 0) return 0;
    return Math.round(((op - p) / op) * 100);
  }

  function calculateShipping(subtotal, settings) {
    var sub = Number(subtotal) || 0;
    if (sub <= 0) return 0;
    var charge = settings && settings.shippingCharge !== undefined ? Number(settings.shippingCharge) : 50;
    var threshold = settings && settings.freeShippingThreshold !== undefined ? Number(settings.freeShippingThreshold) : 999;
    return sub > threshold ? 0 : charge;
  }

  function getInventoryStatus(stock) {
    var qty = Number(stock) || 0;
    if (qty <= 0) return 'Out of Stock';
    if (qty <= LOW_STOCK_THRESHOLD) return 'Low Stock';
    return 'In Stock';
  }

  function validateCoupon(code, subtotal, coupons, todayStr) {
    var normalized = String(code || '').trim().toUpperCase();
    if (!normalized) {
      return { valid: false, discount: 0, message: 'Please enter a coupon code.' };
    }
    var list = Array.isArray(coupons) ? coupons : [];
    var coupon = list.find(function (c) {
      return c && String(c.code || '').trim().toUpperCase() === normalized;
    });
    if (!coupon) {
      return { valid: false, discount: 0, message: 'Invalid coupon code.' };
    }
    if (coupon.status && String(coupon.status).toLowerCase() !== 'active') {
      return { valid: false, discount: 0, message: 'This coupon is currently inactive.' };
    }

    var refDate = todayStr || new Date().toISOString().slice(0, 10);
    if (coupon.expiryDate && String(coupon.expiryDate) < refDate) {
      return { valid: false, discount: 0, message: 'This coupon has expired.' };
    }

    var sub = Number(subtotal) || 0;
    var minOrder = Number(coupon.minOrder) || 0;
    if (sub < minOrder) {
      return {
        valid: false,
        discount: 0,
        message: 'Minimum order of ' + formatCurrency(minOrder) + ' required for ' + coupon.code + '.'
      };
    }

    var discount = 0;
    if (coupon.discountType === 'fixed') {
      discount = Math.min(sub, Number(coupon.discountValue) || 0);
    } else {
      discount = (sub * (Number(coupon.discountValue) || 0)) / 100;
      var maxCap = Number(coupon.maxDiscount) || 0;
      if (maxCap > 0) {
        discount = Math.min(discount, maxCap);
      }
      discount = Math.min(sub, discount);
    }
    discount = roundMoney(discount);

    return {
      valid: true,
      discount: discount,
      coupon: coupon,
      message: 'Coupon ' + coupon.code + ' applied — you saved ' + formatCurrency(discount) + '.'
    };
  }

  function calculateCartTotals(cartItems, products, coupon, settings, todayStr) {
    var cart = Array.isArray(cartItems) ? cartItems : [];
    var catalog = Array.isArray(products) ? products : [];
    var items = [];
    var subtotal = 0;
    var itemCount = 0;

    cart.forEach(function (entry) {
      var prod = catalog.find(function (p) { return p.id === entry.productId; });
      if (!prod) return;
      var qty = Math.max(1, parseInt(entry.quantity, 10) || 1);
      var price = Number(prod.price) || 0;
      var lineTotal = roundMoney(price * qty);
      subtotal = roundMoney(subtotal + lineTotal);
      itemCount += qty;
      items.push({
        productId: prod.id,
        name: prod.name,
        brand: prod.brand,
        category: prod.category || '',
        size: prod.size || 'Standard',
        colorName: prod.colorName || '',
        colorHex: prod.colorHex || '',
        image: prod.image,
        price: price,
        stock: Number(prod.stock) || 0,
        quantity: qty,
        lineTotal: lineTotal
      });
    });

    var discount = 0;
    var appliedCoupon = null;
    if (coupon && subtotal > 0) {
      var check = validateCoupon(coupon.code, subtotal, [coupon], todayStr);
      if (check.valid) {
        discount = check.discount;
        appliedCoupon = check.coupon;
      }
    }

    var shipping = calculateShipping(subtotal, settings);
    var total = roundMoney(Math.max(0, subtotal - discount) + shipping);

    return {
      items: items,
      itemCount: itemCount,
      subtotal: subtotal,
      discount: discount,
      appliedCoupon: appliedCoupon,
      shipping: shipping,
      total: total
    };
  }

  function filterAndSortProducts(products, options) {
    var list = Array.isArray(products) ? products : [];
    var opts = options || {};

    var filtered = list.filter(function (p) {
      if (!p) return false;
      if (p.status && String(p.status).toLowerCase() === 'inactive') return false;

      if (opts.category && opts.category !== 'All') {
        if (String(p.category || '').toLowerCase() !== String(opts.category).toLowerCase()) return false;
      }

      if (opts.brand && opts.brand !== 'All') {
        if (String(p.brand || '').toLowerCase() !== String(opts.brand).toLowerCase()) return false;
      }

      if (opts.quality && opts.quality !== 'All') {
        if (getProductQualityGrade(p).toLowerCase() !== String(opts.quality).toLowerCase()) return false;
      }

      if (opts.minPrice !== undefined && opts.minPrice !== '' && opts.minPrice !== null) {
        if ((Number(p.price) || 0) < Number(opts.minPrice)) return false;
      }

      if (opts.maxPrice !== undefined && opts.maxPrice !== '' && opts.maxPrice !== null) {
        if ((Number(p.price) || 0) > Number(opts.maxPrice)) return false;
      }

      if (opts.minRating && Number(opts.minRating) > 0) {
        if ((Number(p.rating) || 0) < Number(opts.minRating)) return false;
      }

      if (opts.availability === 'in-stock' && (Number(p.stock) || 0) <= 0) {
        return false;
      }
      if (opts.availability === 'low-stock' && ((Number(p.stock) || 0) <= 0 || (Number(p.stock) || 0) > LOW_STOCK_THRESHOLD)) {
        return false;
      }
      if (opts.availability === 'out-of-stock' && (Number(p.stock) || 0) > 0) {
        return false;
      }

      if (opts.search && String(opts.search).trim()) {
        var q = String(opts.search).trim().toLowerCase();
        var haystack = [
          p.name,
          p.brand,
          p.category,
          p.subcategory,
          getProductQualityGrade(p),
          getProductQualityProfile(p).standardCode,
          p.description,
          p.shortDescription,
          p.ingredients,
          p.sku
        ].join(' ').toLowerCase();
        if (haystack.indexOf(q) === -1) return false;
      }

      return true;
    });

    var sort = opts.sort || 'popularity';
    var sorted = filtered.slice();
    sorted.sort(function (a, b) {
      if (sort === 'price-asc') return (Number(a.price) || 0) - (Number(b.price) || 0);
      if (sort === 'price-desc') return (Number(b.price) || 0) - (Number(a.price) || 0);
      if (sort === 'rating') return (Number(b.rating) || 0) - (Number(a.rating) || 0);
      if (sort === 'newest') {
        var da = String(a.createdAt || '');
        var db = String(b.createdAt || '');
        if (db !== da) return db.localeCompare(da);
        return (b.newArrival ? 1 : 0) - (a.newArrival ? 1 : 0);
      }
      // Default: popularity
      var scoreA = (Number(a.reviewCount) || 0) + (a.bestSeller ? 50 : 0);
      var scoreB = (Number(b.reviewCount) || 0) + (b.bestSeller ? 50 : 0);
      return scoreB - scoreA;
    });

    return sorted;
  }

  function calculateDashboardMetrics(orders, products, users) {
    var orderList = Array.isArray(orders) ? orders : [];
    var productList = Array.isArray(products) ? products : [];
    var userList = Array.isArray(users) ? users : [];

    var statusBreakdown = {};
    ORDER_STATUSES.forEach(function (st) { statusBreakdown[st] = 0; });

    var totalRevenue = 0;
    var totalUnitsSold = 0;
    var pendingOrders = 0;

    orderList.forEach(function (o) {
      var st = o.status || 'Pending';
      if (statusBreakdown[st] !== undefined) {
        statusBreakdown[st] += 1;
      } else {
        statusBreakdown[st] = 1;
      }
      if (st === 'Pending' || st === 'Confirmed' || st === 'Processing') {
        pendingOrders += 1;
      }
      if (st !== 'Cancelled') {
        totalRevenue = roundMoney(totalRevenue + (Number(o.total) || 0));
        (o.items || []).forEach(function (it) {
          totalUnitsSold += Number(it.quantity) || 0;
        });
      }
    });

    var lowStockProducts = productList.filter(function (p) {
      return (Number(p.stock) || 0) <= LOW_STOCK_THRESHOLD;
    }).length;

    return {
      totalRevenue: totalRevenue,
      totalUnitsSold: totalUnitsSold,
      totalOrders: orderList.length,
      totalProducts: productList.length,
      totalCustomers: userList.length,
      pendingOrders: pendingOrders,
      lowStockProducts: lowStockProducts,
      statusBreakdown: statusBreakdown
    };
  }

  function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email || '').trim());
  }

  function validatePhone(phone) {
    var digits = String(phone || '').replace(/\D/g, '');
    return digits.length >= 10 && digits.length <= 13;
  }

  function validatePinCode(pin) {
    return /^\d{6}$/.test(String(pin || '').trim());
  }

  var ORDER_STAGE_DESCRIPTIONS = {
    'Pending': 'Order received by NAYZORA BEAUTY atelier',
    'Confirmed': 'Order verified & payment method confirmed',
    'Processing': 'Order processed, quality-checked & gift-packed',
    'Shipped': 'Dispatched from our Mumbai studio with courier tracking',
    'Reached CPD Center': 'Arrived at Central Processing & Distribution (CPD) Center',
    'Out for Delivery': 'With our local delivery specialist en route to you',
    'Delivered': 'Finally delivered to your doorstep',
    'Cancelled': 'Order cancelled'
  };

  function ensureOrderStatusHistory(order) {
    if (!order) return {};
    var history = Object.assign({}, order.statusHistory || {});
    var baseMs = new Date(order.createdAt || Date.now()).getTime();
    if (isNaN(baseMs)) baseMs = Date.now();

    if (!history['Pending']) {
      history['Pending'] = new Date(baseMs).toISOString();
    }

    var flow = ORDER_STATUSES.filter(function (s) { return s !== 'Cancelled'; });
    if (order.status === 'Cancelled') {
      if (!history['Cancelled']) {
        history['Cancelled'] = new Date(baseMs + 3600 * 1000).toISOString();
      }
      return history;
    }

    var targetIdx = flow.indexOf(order.status);
    if (targetIdx > 0) {
      var stepOffsetsHours = [0, 2, 10, 24, 38, 52, 60];
      for (var i = 1; i <= targetIdx; i++) {
        var st = flow[i];
        if (!history[st]) {
          var prevIdx = -1;
          var prevMs = baseMs;
          for (var p = i - 1; p >= 0; p--) {
            if (history[flow[p]]) {
              var parsedPrev = new Date(history[flow[p]]).getTime();
              if (!isNaN(parsedPrev)) {
                prevIdx = p;
                prevMs = parsedPrev;
                break;
              }
            }
          }
          var nextIdx = -1;
          var nextMs = NaN;
          for (var n = i + 1; n <= targetIdx; n++) {
            if (history[flow[n]]) {
              var parsedNext = new Date(history[flow[n]]).getTime();
              if (!isNaN(parsedNext)) {
                nextIdx = n;
                nextMs = parsedNext;
                break;
              }
            }
          }
          var computedMs;
          if (prevIdx !== -1 && nextIdx !== -1 && nextMs > prevMs) {
            computedMs = prevMs + Math.round(((nextMs - prevMs) * (i - prevIdx)) / (nextIdx - prevIdx));
          } else {
            var offsetMs = (stepOffsetsHours[i] || i * 8) * 3600 * 1000;
            computedMs = Math.max(baseMs + offsetMs, prevMs + 3600 * 1000);
          }
          history[st] = new Date(computedMs).toISOString();
        }
      }
    }
    return history;
  }

  function buildOrderStatusHistory(order, newStatus, timestampIso) {
    var nowIso = timestampIso || new Date().toISOString();
    var history = ensureOrderStatusHistory(order);
    if (newStatus === 'Cancelled') {
      history['Cancelled'] = nowIso;
      return history;
    }
    delete history['Cancelled'];
    var flow = ORDER_STATUSES.filter(function (s) { return s !== 'Cancelled'; });
    var targetIdx = flow.indexOf(newStatus);
    if (targetIdx >= 0) {
      for (var i = 0; i <= targetIdx; i++) {
        var stage = flow[i];
        if (i === targetIdx) {
          history[stage] = nowIso;
        } else if (!history[stage]) {
          history[stage] = nowIso;
        }
      }
    }
    return history;
  }

  function createQuickViewStore(initialState) {
    var state = Object.assign(
      {
        isOpen: false,
        productId: null,
        quantity: 1,
        activeImageIndex: 0
      },
      initialState || {}
    );
    var listeners = [];

    function getState() {
      return Object.assign({}, state);
    }

    function notify() {
      var snapshot = getState();
      listeners.slice().forEach(function (fn) {
        try {
          fn(snapshot);
        } catch (err) {
          // Keep store resilient if a subscriber throws
        }
      });
    }

    function subscribe(listener) {
      if (typeof listener !== 'function') return function () {};
      listeners.push(listener);
      return function unsubscribe() {
        var idx = listeners.indexOf(listener);
        if (idx !== -1) listeners.splice(idx, 1);
      };
    }

    function open(productId) {
      if (!productId) return getState();
      state = {
        isOpen: true,
        productId: String(productId),
        quantity: 1,
        activeImageIndex: 0
      };
      notify();
      return getState();
    }

    function close() {
      if (!state.isOpen && state.productId === null) return getState();
      state = {
        isOpen: false,
        productId: null,
        quantity: 1,
        activeImageIndex: 0
      };
      notify();
      return getState();
    }

    function setQuantity(qty, maxStock) {
      var parsed = parseInt(qty, 10);
      if (isNaN(parsed) || parsed < 1) parsed = 1;
      var cap = parseInt(maxStock, 10);
      if (!isNaN(cap) && cap > 0) {
        parsed = Math.min(parsed, cap);
      } else {
        parsed = Math.min(parsed, 99);
      }
      if (parsed === state.quantity) return getState();
      state = Object.assign({}, state, { quantity: parsed });
      notify();
      return getState();
    }

    function setActiveImage(index) {
      var idx = parseInt(index, 10);
      if (isNaN(idx) || idx < 0) idx = 0;
      if (idx === state.activeImageIndex) return getState();
      state = Object.assign({}, state, { activeImageIndex: idx });
      notify();
      return getState();
    }

    return {
      getState: getState,
      subscribe: subscribe,
      open: open,
      close: close,
      setQuantity: setQuantity,
      setActiveImage: setActiveImage
    };
  }

  var COLOR_EDITION_PALETTE = [
    { colorName: 'Blush Ivory', colorHex: '#E8B7C2' },
    { colorName: 'Magenta Noir', colorHex: '#B91C5C' },
    { colorName: 'Champagne Gold', colorHex: '#D6B87A' },
    { colorName: 'Rose Berry', colorHex: '#DE5D83' },
    { colorName: 'Terracotta Sand', colorHex: '#C87A56' },
    { colorName: 'Periwinkle Sky', colorHex: '#89A8E0' },
    { colorName: 'Botanical Mint', colorHex: '#7BAE8F' },
    { colorName: 'Sunlit Amber', colorHex: '#E59A38' },
    { colorName: 'Lavender Mist', colorHex: '#B8A1D9' },
    { colorName: 'Deep Maroon Wine', colorHex: '#7A1C33' },
    { colorName: 'Crimson Ruby', colorHex: '#C62828' },
    { colorName: 'Midnight Noir', colorHex: '#1E2329' },
    { colorName: 'Hot Fuchsia', colorHex: '#E91E63' },
    { colorName: 'Sky Azure', colorHex: '#3B82C4' },
    { colorName: 'Soft Peach Nude', colorHex: '#EBB19A' },
    { colorName: 'Alabaster Pearl', colorHex: '#ECEAE2' }
  ];

  function ensureDistinctProductColors(products) {
    var list = Array.isArray(products) ? products : [];
    var groups = {};

    list.forEach(function (p) {
      if (!p) return;
      var groupKey = String(p.productGroup || p.subcategory || p.name || '').trim().toLowerCase();
      if (!groupKey) return;
      if (!groups[groupKey]) groups[groupKey] = [];
      groups[groupKey].push(p);
    });

    Object.keys(groups).forEach(function (key) {
      var items = groups[key];
      if (items.length < 2) return;
      var usedHex = {};
      var usedName = {};

      items.forEach(function (p) {
        var hex = String(p.colorHex || '').trim().toLowerCase();
        var name = String(p.colorName || '').trim().toLowerCase();
        if (hex && name && !usedHex[hex] && !usedName[name]) {
          usedHex[hex] = true;
          usedName[name] = true;
          return;
        }
        var pick = null;
        for (var i = 0; i < COLOR_EDITION_PALETTE.length; i++) {
          var cand = COLOR_EDITION_PALETTE[i];
          var cHex = cand.colorHex.toLowerCase();
          var cName = cand.colorName.toLowerCase();
          if (!usedHex[cHex] && !usedName[cName]) {
            pick = cand;
            break;
          }
        }
        if (pick) {
          p.colorName = pick.colorName;
          p.colorHex = pick.colorHex;
          usedHex[pick.colorHex.toLowerCase()] = true;
          usedName[pick.colorName.toLowerCase()] = true;
        }
      });
    });

    return list;
  }

  function estimateOrderDelivery(order, nowIso) {
    if (!order) return null;
    var status = order.status || 'Pending';
    var history = ensureOrderStatusHistory(order);
    var flow = ORDER_STATUSES.filter(function (s) { return s !== 'Cancelled'; });
    var stageIdx = flow.indexOf(status);
    var note = ORDER_STAGE_DESCRIPTIONS[status] || 'Tracking update in progress';

    if (status === 'Delivered') {
      var deliveredIso = history['Delivered'] || order.createdAt || new Date().toISOString();
      return {
        status: 'Delivered',
        isDelivered: true,
        isCancelled: false,
        estimatedDate: deliveredIso,
        etaRangeStart: deliveredIso,
        etaRangeEnd: deliveredIso,
        windowText: 'Delivered',
        daysRemaining: 0,
        progressPercent: 100,
        currentLocationNote: note
      };
    }

    if (status === 'Cancelled') {
      return {
        status: 'Cancelled',
        isDelivered: false,
        isCancelled: true,
        estimatedDate: history['Cancelled'] || null,
        etaRangeStart: null,
        etaRangeEnd: null,
        windowText: 'Order Cancelled',
        daysRemaining: null,
        progressPercent: 0,
        currentLocationNote: note
      };
    }

    var stageEtaMap = {
      'Pending': { minDays: 4, maxDays: 6, windowText: '4–6 business days' },
      'Confirmed': { minDays: 4, maxDays: 5, windowText: '4–5 business days' },
      'Processing': { minDays: 3, maxDays: 4, windowText: '3–4 business days' },
      'Shipped': { minDays: 2, maxDays: 3, windowText: '2–3 business days' },
      'Reached CPD Center': { minDays: 1, maxDays: 2, windowText: '1–2 business days' },
      'Out for Delivery': { minDays: 0, maxDays: 0, windowText: 'Arriving today by 8:00 PM' }
    };
    var cfg = stageEtaMap[status] || stageEtaMap['Pending'];

    var latestStageMs = new Date(history[status] || order.createdAt || Date.now()).getTime();
    if (isNaN(latestStageMs)) latestStageMs = Date.now();
    var refNowMs = nowIso ? new Date(nowIso).getTime() : Date.now();
    if (isNaN(refNowMs)) refNowMs = Date.now();
    var anchorMs = Math.max(latestStageMs, refNowMs);

    var dayMs = 24 * 3600 * 1000;
    var startIso = new Date(anchorMs + cfg.minDays * dayMs).toISOString();
    var endIso = new Date(anchorMs + cfg.maxDays * dayMs).toISOString();
    var progressPercent = stageIdx <= 0
      ? 12
      : Math.min(95, Math.round((stageIdx / (flow.length - 1)) * 100));

    return {
      status: status,
      isDelivered: false,
      isCancelled: false,
      estimatedDate: endIso,
      etaRangeStart: startIso,
      etaRangeEnd: endIso,
      windowText: cfg.windowText,
      daysRemaining: cfg.maxDays,
      progressPercent: progressPercent,
      currentLocationNote: note
    };
  }

  function lookupOrderByIdAndEmail(orderId, email, orders, nowIso) {
    var rawId = String(orderId || '').trim();
    var rawEmail = String(email || '').trim();

    if (!rawId) {
      return {
        ok: false,
        code: 'MISSING_ORDER_ID',
        error: 'Please enter your Order ID (for example, NZ-ORD-8524).'
      };
    }
    if (!rawEmail) {
      return {
        ok: false,
        code: 'MISSING_EMAIL',
        error: 'Please enter the email address used during checkout.'
      };
    }
    if (!validateEmail(rawEmail)) {
      return {
        ok: false,
        code: 'INVALID_EMAIL',
        error: 'Please enter a valid email address.'
      };
    }

    var normId = rawId.toUpperCase();
    var normEmail = rawEmail.toLowerCase();
    var list = Array.isArray(orders) ? orders : [];

    var match = list.find(function (o) {
      if (!o || !o.id || !o.customer || !o.customer.email) return false;
      return (
        String(o.id).trim().toUpperCase() === normId &&
        String(o.customer.email).trim().toLowerCase() === normEmail
      );
    });

    if (!match) {
      return {
        ok: false,
        code: 'NOT_FOUND',
        error: 'No order matched that Order ID and email address. Please verify both details and try again.'
      };
    }

    var flow = ORDER_STATUSES.filter(function (s) { return s !== 'Cancelled'; });
    var history = ensureOrderStatusHistory(match);
    var estimatedDelivery = estimateOrderDelivery(match, nowIso);
    var currentStageIndex = flow.indexOf(match.status);

    return {
      ok: true,
      order: match,
      history: history,
      estimatedDelivery: estimatedDelivery,
      currentStageIndex: currentStageIndex,
      stages: flow
    };
  }

  function parseIngredientList(ingredients) {
    if (Array.isArray(ingredients)) {
      return ingredients
        .map(function (item) { return String(item || '').trim(); })
        .filter(function (item) { return item.length > 0; });
    }
    var raw = String(ingredients || '').trim();
    if (!raw) return [];

    // Split on commas or semicolons outside parentheses so notes like "Vitamin C (10%)" stay intact
    var parts = [];
    var current = '';
    var depth = 0;
    for (var i = 0; i < raw.length; i++) {
      var ch = raw.charAt(i);
      if (ch === '(') depth++;
      else if (ch === ')' && depth > 0) depth--;

      if ((ch === ',' || ch === ';') && depth === 0) {
        if (current.trim()) parts.push(current.trim());
        current = '';
      } else {
        current += ch;
      }
    }
    if (current.trim()) parts.push(current.trim());

    var seen = {};
    var unique = [];
    parts.forEach(function (token) {
      var cleaned = token.replace(/\.$/, '').trim();
      var key = cleaned.toLowerCase();
      if (cleaned && !seen[key]) {
        seen[key] = true;
        unique.push(cleaned);
      }
    });
    return unique;
  }

  var SHOWCASE_FILM_CHAPTERS = [
    { key: 'intro', label: 'NAYZORA Atelier', start: 0, end: 2.5 },
    { key: 'skincare', label: 'Skincare Elixirs', start: 2.5, end: 15.38 },
    { key: 'gifts', label: 'Korean & Gift Sets', start: 15.38, end: 23.21 },
    { key: 'makeup', label: 'Velvet Makeup', start: 23.21, end: 39.88 },
    { key: 'tools', label: 'Tools & Vanities', start: 39.88, end: 45.21 },
    { key: 'rituals', label: 'Hair · Body · Parfum', start: 45.21, end: 61.88 },
    { key: 'outro', label: 'Signature Collection', start: 61.88, end: 999 }
  ];

  function getShowcaseChapterForTime(seconds) {
    var t = Math.max(0, Number(seconds) || 0);
    for (var i = 0; i < SHOWCASE_FILM_CHAPTERS.length; i++) {
      var ch = SHOWCASE_FILM_CHAPTERS[i];
      if (t >= ch.start && t < ch.end) return ch;
    }
    return SHOWCASE_FILM_CHAPTERS[0];
  }

  function getDeliveryProcessGuide(subtotal, settings, nowIso) {
    var sub = roundMoney(Math.max(0, Number(subtotal) || 0));
    var charge = settings && settings.shippingCharge !== undefined ? Number(settings.shippingCharge) : 50;
    var threshold = settings && settings.freeShippingThreshold !== undefined ? Number(settings.freeShippingThreshold) : 999;
    var shippingCost = sub > 0 ? calculateShipping(sub, settings) : charge;
    var isFreeShipping = sub > threshold;
    var remainingForFree = isFreeShipping ? 0 : roundMoney(Math.max(0, threshold - sub + 1));

    var baseMs = nowIso ? new Date(nowIso).getTime() : Date.now();
    if (isNaN(baseMs)) baseMs = Date.now();
    var dayMs = 24 * 3600 * 1000;
    var minDays = 3;
    var maxDays = 5;
    var estimatedStartIso = new Date(baseMs + minDays * dayMs).toISOString();
    var estimatedEndIso = new Date(baseMs + maxDays * dayMs).toISOString();

    return {
      shippingCost: shippingCost,
      freeShippingThreshold: threshold,
      isFreeShipping: isFreeShipping,
      remainingForFree: remainingForFree,
      shippingTierLabel: isFreeShipping
        ? 'Complimentary Express Atelier Delivery'
        : 'Standard Tracked Courier (' + formatCurrency(charge) + ' — Free above ' + formatCurrency(threshold) + ')',
      estimatedStartIso: estimatedStartIso,
      estimatedEndIso: estimatedEndIso,
      estimatedWindowLabel: '3–5 business days',
      dispatchOrigin: 'Mumbai Botanical Atelier',
      packagingNote: 'Every beauty item is freshly inspected, wrapped in cushioned temperature-safe eco-luxury packaging, and tamper-sealed.',
      paymentOptionsSummary: 'Cash on Delivery (Cash or UPI at doorstep), UPI Demo, and Card Demo accepted.',
      trackingNote: 'Track every stage live anytime using your Order ID and checkout email on the My Orders page.',
      steps: [
        {
          step: '01',
          stage: 'Confirmed',
          title: 'Order Confirmation',
          timing: 'Instant',
          description: 'Receive your unique Order ID (NZ-ORD-XXXX) and digital order summary immediately upon checkout.'
        },
        {
          step: '02',
          stage: 'Processing',
          title: 'Atelier Packing & Quality Check',
          timing: 'Within 24 hrs',
          description: 'Each item is verified for freshness, cushioned in protective botanical-luxury wrapping, and tamper-sealed.'
        },
        {
          step: '03',
          stage: 'Shipped',
          title: 'Courier Dispatch',
          timing: 'Day 1–2',
          description: 'Handed over from our Mumbai Atelier to our tracked courier partner with live status updates.'
        },
        {
          step: '04',
          stage: 'Reached CPD Center',
          title: 'CPD Regional Hub Scan',
          timing: 'Day 2–3',
          description: 'Parcel arrives at your Central Processing & Distribution (CPD) hub and is sorted for city dispatch.'
        },
        {
          step: '05',
          stage: 'Delivered',
          title: 'Out for Delivery & Doorstep Handover',
          timing: 'Day 3–5',
          description: 'Our local delivery specialist calls before arrival for doorstep handover (COD cash/UPI or prepaid).'
        }
      ]
    };
  }

  var WB_CATEGORY_STOREFRONT_MAP = {
    'Face & Makeup': 'Makeup',
    'Eye & Brow Makeup': 'Makeup',
    'Lip Products': 'Makeup',
    'Skincare': 'Skincare',
    'Creams & Facials': 'Skincare',
    'Hair Care': 'Haircare',
    'Body Care': 'Bath & Body',
    'Nail Care': 'Makeup',
    'Fragrances': 'Fragrance',
    'Beauty Tools & Accessories': 'Makeup',
    'Premium Beauty Collection': 'Skincare'
  };

  var SUBCATEGORY_SUGGESTIONS_BY_WB_CATEGORY = {
    'Creams & Facials': [
      'Day Creams',
      'Night Creams',
      'Facial Kits & Sets',
      'Facial Masks & Peels',
      'Brightening & Glow Creams',
      'Sensitive & Barrier Creams',
      'Anti-Aging & Firming Creams',
      'Under-Eye & Neck Creams'
    ],
    'Skincare': ['Cleansers', 'Serums', 'Moisturizers', 'Sunscreen', 'Toners', 'Face Oils'],
    'Face & Makeup': ['Primer', 'Foundation', 'BB Cream', 'CC Cream', 'Concealer', 'Blush', 'Compact Powder', 'Setting Spray'],
    'Eye & Brow Makeup': ['Eyeshadow Palettes', 'Eyeliner', 'Kajal', 'Mascara', 'Eyebrow Pencil', 'Brow Gel'],
    'Lip Products': ['Matte Lipstick', 'Liquid Lipstick', 'Lip Gloss', 'Lip Oil', 'Lip Balm'],
    'Hair Care': ['Shampoo', 'Conditioner', 'Hair Oil', 'Hair Serum', 'Hair Mask'],
    'Body Care': ['Body Wash', 'Body Lotion', 'Body Butter', 'Body Scrub', 'Body Mist'],
    'Nail Care': ['Nail Polish', 'Gel Nail Set', 'Cuticle Oil', 'Nail Strengthener'],
    'Fragrances': [
      'Premium Perfumes',
      'Eau de Parfum',
      'Eau de Toilette',
      'Floral & Rose Perfumes',
      "Women's Perfume Gift Sets",
      'Roll-On Parfum Oils',
      "Women's Body Mist",
      'Luxury Fragrances'
    ],
    'Beauty Tools & Accessories': ['Makeup Brushes', 'Facial Rollers', 'Gua Sha', 'Makeup Organizers'],
    'Premium Beauty Collection': ['Luxury Skincare Kits', 'Korean Beauty Products', 'Premium Makeup Sets', 'Bridal Gift Sets']
  };

  function validateNewProductInput(input) {
    var data = input || {};
    var name = String(data.name || '').trim();
    var price = Number(data.price);
    var origRaw = data.originalPrice;
    var originalPrice = (origRaw === '' || origRaw === null || origRaw === undefined) ? price : Number(origRaw);
    var stock = Number(data.stock);
    var category = String(data.category || '').trim();

    if (name.length < 2) {
      return { ok: false, error: 'Please enter a product name (at least 2 characters).' };
    }
    if (!category) {
      return { ok: false, error: 'Please choose a product category.' };
    }
    if (isNaN(price) || price <= 0) {
      return { ok: false, error: 'Please enter a valid selling price greater than 0.' };
    }
    if (isNaN(originalPrice) || originalPrice < 0) {
      return { ok: false, error: 'Original price cannot be negative.' };
    }
    if (isNaN(stock) || stock < 0) {
      return { ok: false, error: 'Please enter a valid stock quantity (0 or more).' };
    }
    return { ok: true };
  }

  function buildNewProductRecord(input, idGeneratorFn) {
    var data = input || {};
    var validation = validateNewProductInput(data);
    if (!validation.ok) {
      throw new Error(validation.error);
    }

    var name = String(data.name).trim();
    var wbCategory = String(data.wbCategory || '').trim();
    var category = String(data.category || (wbCategory ? WB_CATEGORY_STOREFRONT_MAP[wbCategory] : '') || 'Skincare').trim();
    var subcategory = String(data.subcategory || 'Signature').trim();
    var brand = String(data.brand || 'NAYZORA Atelier').trim();
    var price = roundMoney(Number(data.price));
    var rawOrig = data.originalPrice;
    var parsedOrig = (rawOrig === '' || rawOrig === null || rawOrig === undefined) ? price : roundMoney(Number(rawOrig));
    var originalPrice = Math.max(price, parsedOrig);
    var stock = Math.max(0, parseInt(data.stock, 10) || 0);
    var size = String(data.size || '50 ml').trim();
    var qualityGrade = QUALITY_GRADES.indexOf(data.qualityGrade) !== -1 ? data.qualityGrade : 'Botanical Reserve';
    var image = String(data.image || '').trim() || 'src/assets/images/skincare_moisturizer_jar_1796442174367.jpg';
    var description = String(data.description || '').trim() || 'Crafted in small batches by NAYZORA BEAUTY for luminous everyday rituals.';
    var ingredients = String(data.ingredients || '').trim() || 'Botanical actives, hyaluronic moisture complex, and clean emollients.';
    var usage = String(data.usage || '').trim() || 'Apply gently as part of your daily beauty ritual.';

    var benefits = [];
    if (Array.isArray(data.benefits)) {
      benefits = data.benefits.map(function (b) { return String(b || '').trim(); }).filter(Boolean);
    } else if (typeof data.benefits === 'string' && data.benefits.trim()) {
      benefits = data.benefits.split(/\r?\n/).map(function (b) { return b.trim(); }).filter(Boolean);
    }
    if (!benefits.length) {
      benefits = ['Dermatologically tested gentle formula', '100% cruelty-free small-batch blend'];
    }

    var id = typeof idGeneratorFn === 'function'
      ? idGeneratorFn()
      : ('NZP-U-' + Date.now().toString(36).toUpperCase());
    var skuPrefix = category.slice(0, 2).toUpperCase() || 'NZ';

    var keywords = [
      name.toLowerCase(),
      brand.toLowerCase(),
      category.toLowerCase(),
      subcategory.toLowerCase()
    ];
    if (wbCategory) {
      keywords.push(wbCategory.toLowerCase());
      keywords.push('girls & women');
      if (wbCategory === 'Creams & Facials') {
        keywords.push('cream & fascias', 'creams and facials', 'all sets');
      }
    }

    return {
      id: id,
      sku: 'NZ-' + skuPrefix + '-' + id.slice(-4),
      name: name,
      brand: brand,
      category: category,
      wbCategory: wbCategory || '',
      subcategory: subcategory,
      qualityGrade: qualityGrade,
      price: price,
      originalPrice: originalPrice,
      rating: 4.9,
      reviewCount: 1,
      stock: stock,
      size: size,
      image: image,
      gallery: [image],
      description: description,
      ingredients: ingredients,
      benefits: benefits,
      usage: usage,
      keywords: keywords.filter(Boolean),
      status: data.status === 'Inactive' ? 'Inactive' : 'Active',
      featured: Boolean(data.featured),
      bestSeller: Boolean(data.bestSeller),
      newArrival: data.newArrival !== undefined ? Boolean(data.newArrival) : true,
      userAdded: true,
      createdAt: String(data.createdAt || new Date().toISOString().slice(0, 10)),
      reviews: []
    };
  }

  var MAX_COMPARE_ITEMS = 4;

  function normalizeIngredientKey(token) {
    var raw = String(token || '').toLowerCase();
    // Remove parenthetical notes, percentages, and extra punctuation for cross-product matching
    raw = raw.replace(/\([^)]*\)/g, ' ');
    raw = raw.replace(/\b\d+(?:\.\d+)?%\b/g, ' ');
    raw = raw.replace(/\b\d+(?:\.\d+)?\b/g, ' ');
    raw = raw.replace(/[^a-z\s+-]/g, ' ');
    raw = raw.replace(/\s+/g, ' ').trim();
    return raw;
  }

  function toggleCompareId(currentIds, productId, maxItems) {
    var max = Number(maxItems) > 0 ? Number(maxItems) : MAX_COMPARE_ITEMS;
    var list = Array.isArray(currentIds) ? currentIds.filter(Boolean).map(String) : [];
    var id = String(productId || '').trim();
    if (!id) {
      return { ids: list, added: false, removed: false, limitReached: false, maxItems: max };
    }
    var idx = list.indexOf(id);
    if (idx !== -1) {
      var next = list.slice(0, idx).concat(list.slice(idx + 1));
      return { ids: next, added: false, removed: true, limitReached: false, maxItems: max };
    }
    if (list.length >= max) {
      return { ids: list.slice(), added: false, removed: false, limitReached: true, maxItems: max };
    }
    return { ids: list.concat([id]), added: true, removed: false, limitReached: false, maxItems: max };
  }

  function buildProductComparisonMatrix(products) {
    var input = Array.isArray(products) ? products.filter(Boolean) : [];
    var seenIds = {};
    var unique = [];
    input.forEach(function (p) {
      if (!p || !p.id) return;
      var pid = String(p.id);
      if (seenIds[pid] || unique.length >= MAX_COMPARE_ITEMS) return;
      seenIds[pid] = true;
      unique.push(p);
    });

    var items = unique.map(function (p) {
      var price = roundMoney(Number(p.price) || 0);
      var orig = roundMoney(Math.max(price, Number(p.originalPrice) || price));
      var ingList = parseIngredientList(p.ingredients);
      var ingKeyMap = {};
      ingList.forEach(function (label) {
        var k = normalizeIngredientKey(label) || label.toLowerCase();
        if (k && !ingKeyMap[k]) ingKeyMap[k] = label;
      });
      var benefits = Array.isArray(p.benefits)
        ? p.benefits.map(function (b) { return String(b || '').trim(); }).filter(Boolean)
        : (typeof p.benefits === 'string' && p.benefits.trim()
            ? p.benefits.split(/\r?\n|;/).map(function (b) { return b.trim(); }).filter(Boolean)
            : []);
      var profile = getProductQualityProfile(p);
      var stock = Number(p.stock);
      if (isNaN(stock)) stock = 20;

      return {
        id: String(p.id),
        name: String(p.name || 'Beauty Product'),
        brand: String(p.brand || 'NAYZORA BEAUTY'),
        category: String(p.wbCategory || p.category || 'Beauty'),
        storefrontCategory: String(p.category || 'Beauty'),
        subcategory: String(p.subcategory || ''),
        image: String(p.image || ''),
        price: price,
        originalPrice: orig,
        discountPercent: getDiscountPercent(price, orig),
        rating: Number(p.rating) || 0,
        reviewCount: Number(p.reviewCount) || 0,
        size: String(p.size || 'Standard'),
        stock: stock,
        stockStatus: getInventoryStatus(stock),
        colorName: String(p.colorName || ''),
        colorHex: String(p.colorHex || ''),
        qualityProfile: profile,
        ingredients: ingList,
        ingredientKeyMap: ingKeyMap,
        benefits: benefits,
        usage: String(p.usage || ''),
        description: String(p.description || '')
      };
    });

    var minPrice = Infinity;
    var maxPrice = -Infinity;
    var highestRating = -Infinity;
    var highestDiscount = 0;
    var highestDiscountId = null;
    var topRank = -Infinity;

    var priceSet = {};
    var ratingSet = {};
    var qualitySet = {};
    var sizeSet = {};
    var catSet = {};

    items.forEach(function (it) {
      if (it.price > 0 && it.price < minPrice) minPrice = it.price;
      if (it.price > maxPrice) maxPrice = it.price;
      if (it.rating > highestRating) highestRating = it.rating;
      if (it.discountPercent > highestDiscount) {
        highestDiscount = it.discountPercent;
        highestDiscountId = it.id;
      }
      if (it.qualityProfile && it.qualityProfile.tierRank > topRank) {
        topRank = it.qualityProfile.tierRank;
      }
      priceSet[String(it.price)] = true;
      ratingSet[String(it.rating.toFixed(1))] = true;
      qualitySet[it.qualityProfile.grade] = true;
      sizeSet[it.size.toLowerCase()] = true;
      catSet[it.category.toLowerCase()] = true;
    });

    var hasMultiple = items.length >= 2;
    var hasPriceDiff = hasMultiple && Object.keys(priceSet).length > 1;
    var hasRatingDiff = hasMultiple && Object.keys(ratingSet).length > 1;
    var hasQualityDiff = hasMultiple && Object.keys(qualitySet).length > 1;

    var lowestPriceIds = hasPriceDiff
      ? items.filter(function (it) { return it.price === minPrice; }).map(function (it) { return it.id; })
      : [];
    var highestRatedIds = hasRatingDiff
      ? items.filter(function (it) { return it.rating.toFixed(1) === highestRating.toFixed(1); }).map(function (it) { return it.id; })
      : [];
    var topQualityIds = hasQualityDiff
      ? items.filter(function (it) { return it.qualityProfile && it.qualityProfile.tierRank === topRank; }).map(function (it) { return it.id; })
      : [];

    var highlights = {
      lowestPriceId: lowestPriceIds.length ? lowestPriceIds[0] : null,
      lowestPriceIds: lowestPriceIds,
      highestRatedId: highestRatedIds.length ? highestRatedIds[0] : null,
      highestRatedIds: highestRatedIds,
      highestDiscountId: hasMultiple && highestDiscount > 0 ? highestDiscountId : null,
      topQualityId: topQualityIds.length ? topQualityIds[0] : null,
      topQualityIds: topQualityIds,
      hasPriceDiff: hasPriceDiff,
      hasRatingDiff: hasRatingDiff,
      hasQualityDiff: hasQualityDiff,
      hasSizeDiff: hasMultiple && Object.keys(sizeSet).length > 1,
      hasCategoryDiff: hasMultiple && Object.keys(catSet).length > 1
    };

    var priceSpread = {
      min: isFinite(minPrice) ? minPrice : 0,
      max: isFinite(maxPrice) ? maxPrice : 0,
      diff: isFinite(minPrice) && isFinite(maxPrice) ? roundMoney(maxPrice - minPrice) : 0
    };

    var ingBuckets = {};
    var ingOrder = [];
    items.forEach(function (it) {
      Object.keys(it.ingredientKeyMap).forEach(function (key) {
        if (!ingBuckets[key]) {
          ingBuckets[key] = {
            key: key,
            label: it.ingredientKeyMap[key],
            presence: {},
            count: 0
          };
          ingOrder.push(key);
        }
        if (!ingBuckets[key].presence[it.id]) {
          ingBuckets[key].presence[it.id] = it.ingredientKeyMap[key];
          ingBuckets[key].count += 1;
        }
      });
    });

    var ingredientMatrix = ingOrder.map(function (key) {
      var bucket = ingBuckets[key];
      return {
        key: bucket.key,
        label: bucket.label,
        presence: bucket.presence,
        count: bucket.count,
        isShared: hasMultiple && bucket.count >= 2,
        isSharedByAll: hasMultiple && bucket.count === items.length,
        isUnique: bucket.count === 1
      };
    });

    ingredientMatrix.sort(function (a, b) {
      if (b.count !== a.count) return b.count - a.count;
      return a.label.localeCompare(b.label);
    });

    var sharedIngredients = ingredientMatrix.filter(function (row) { return row.isShared; });
    var uniqueIngredientCount = ingredientMatrix.filter(function (row) { return row.isUnique; }).length;

    return {
      items: items,
      count: items.length,
      maxItems: MAX_COMPARE_ITEMS,
      highlights: highlights,
      priceSpread: priceSpread,
      ingredientMatrix: ingredientMatrix,
      sharedIngredients: sharedIngredients,
      uniqueIngredientCount: uniqueIngredientCount
    };
  }

  function computeHeroParallaxOffsets(scrollY, heroHeight) {
    var h = Number(heroHeight);
    var safeHeight = (!isNaN(h) && h > 0) ? h : 720;
    var sy = Number(scrollY);
    var clampedScroll = (!isNaN(sy) && sy > 0) ? sy : 0;
    var rawProgress = clampedScroll / safeHeight;
    var progress = Math.min(Math.max(rawProgress, 0), 1);
    var extended = Math.min(Math.max(rawProgress, 0), 1.25);

    var round2 = function (n) { var r = Math.round(n * 100) / 100; return r === 0 ? 0 : r; };
    var filmOpacity = round2(1 - Math.max(0, (extended - 0.55) / 0.7) * 0.25);

    return {
      progress: round2(progress),
      filmY: round2(extended * 10),
      videoY: round2(progress * -5),
      videoScale: round2(1 + progress * 0.08),
      chipsY: round2(extended * 2),
      trustY: round2(extended * 12),
      heroImgY: round2(progress * 26),
      heroImgScale: round2(1.05 + progress * 0.06),
      filmOpacity: Math.min(1, Math.max(0.75, filmOpacity))
    };
  }

  function resolveHeroFilmAction(state) {
    var s = state || {};
    var readyState = Number(s.readyState) || 0;
    var networkState = Number(s.networkState) || 0;
    var hasError = Boolean(s.hasError) || networkState === 3;
    var paused = Boolean(s.paused);
    var autoplayBlocked = Boolean(s.autoplayBlocked);
    var timedOut = Boolean(s.timedOut);
    var triedAllSources = Boolean(s.triedAllSources);

    if (hasError) {
      return triedAllSources ? 'fallback-reel' : 'retry-alt-source';
    }
    if (readyState >= 2) {
      if (autoplayBlocked && paused) return 'show-play-button';
      return 'play';
    }
    if (timedOut) {
      return triedAllSources ? 'fallback-reel' : 'retry-alt-source';
    }
    return 'wait';
  }

  return {
    LOW_STOCK_THRESHOLD: LOW_STOCK_THRESHOLD,
    MAX_COMPARE_ITEMS: MAX_COMPARE_ITEMS,
    QUALITY_GRADES: QUALITY_GRADES,
    ORDER_STATUSES: ORDER_STATUSES,
    ORDER_STAGE_DESCRIPTIONS: ORDER_STAGE_DESCRIPTIONS,
    COLOR_EDITION_PALETTE: COLOR_EDITION_PALETTE,
    WB_CATEGORY_STOREFRONT_MAP: WB_CATEGORY_STOREFRONT_MAP,
    SUBCATEGORY_SUGGESTIONS_BY_WB_CATEGORY: SUBCATEGORY_SUGGESTIONS_BY_WB_CATEGORY,
    getProductQualityGrade: getProductQualityGrade,
    getProductQualityProfile: getProductQualityProfile,
    formatCurrency: formatCurrency,
    getDiscountPercent: getDiscountPercent,
    calculateShipping: calculateShipping,
    getInventoryStatus: getInventoryStatus,
    validateCoupon: validateCoupon,
    calculateCartTotals: calculateCartTotals,
    filterAndSortProducts: filterAndSortProducts,
    calculateDashboardMetrics: calculateDashboardMetrics,
    ensureOrderStatusHistory: ensureOrderStatusHistory,
    buildOrderStatusHistory: buildOrderStatusHistory,
    estimateOrderDelivery: estimateOrderDelivery,
    lookupOrderByIdAndEmail: lookupOrderByIdAndEmail,
    parseIngredientList: parseIngredientList,
    normalizeIngredientKey: normalizeIngredientKey,
    toggleCompareId: toggleCompareId,
    buildProductComparisonMatrix: buildProductComparisonMatrix,
    SHOWCASE_FILM_CHAPTERS: SHOWCASE_FILM_CHAPTERS,
    getShowcaseChapterForTime: getShowcaseChapterForTime,
    resolveHeroFilmAction: resolveHeroFilmAction,
    computeHeroParallaxOffsets: computeHeroParallaxOffsets,
    getDeliveryProcessGuide: getDeliveryProcessGuide,
    createQuickViewStore: createQuickViewStore,
    ensureDistinctProductColors: ensureDistinctProductColors,
    validateNewProductInput: validateNewProductInput,
    buildNewProductRecord: buildNewProductRecord,
    validateEmail: validateEmail,
    validatePhone: validatePhone,
    validatePinCode: validatePinCode
  };
});
