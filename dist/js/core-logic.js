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
    'Couture Atelier'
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
        size: prod.size || 'Standard',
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

  return {
    LOW_STOCK_THRESHOLD: LOW_STOCK_THRESHOLD,
    QUALITY_GRADES: QUALITY_GRADES,
    ORDER_STATUSES: ORDER_STATUSES,
    ORDER_STAGE_DESCRIPTIONS: ORDER_STAGE_DESCRIPTIONS,
    getProductQualityGrade: getProductQualityGrade,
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
    createQuickViewStore: createQuickViewStore,
    validateEmail: validateEmail,
    validatePhone: validatePhone,
    validatePinCode: validatePinCode
  };
});
