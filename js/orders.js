/**
 * NAYZORA BEAUTY — Customer Orders, Tracking & Order Details Controller
 */
(function (window) {
  'use strict';

  var Storage = window.NayzoraStorage;
  var Logic = window.NayzoraLogic;

  function getOrders() {
    return Storage.getData(Storage.KEYS.ORDERS, []);
  }

  function getOrderById(orderId) {
    return getOrders().find(function (o) { return o.id === orderId; }) || null;
  }

  function formatDate(iso) {
    if (!iso) return '';
    var d = new Date(iso);
    if (isNaN(d.getTime())) return iso;
    return d.toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' });
  }

  function formatTime(iso) {
    if (!iso) return '';
    var d = new Date(iso);
    if (isNaN(d.getTime())) return '';
    return d.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true });
  }

  function formatDateTime(iso) {
    if (!iso) return '';
    var d = new Date(iso);
    if (isNaN(d.getTime())) return iso;
    return formatDate(iso) + ' · ' + formatTime(iso);
  }

  function getHistory(order) {
    return Logic.ensureOrderStatusHistory ? Logic.ensureOrderStatusHistory(order) : (order.statusHistory || {});
  }

  function renderOrderSuccessPage() {
    var root = document.getElementById('orderSuccessRoot');
    if (!root) return;

    var params = new URLSearchParams(window.location.search);
    var id = params.get('id') || Storage.getSessionData('nayzora_last_order_id', null);
    var order = id ? getOrderById(id) : getOrders()[0];

    if (!order) {
      root.innerHTML =
        '<div class="empty-state">' +
          '<h2>No Recent Order Found</h2>' +
          '<p>Explore our collection to place your first beauty order.</p>' +
          '<a href="shop.html" class="btn btn-primary">Shop Collection</a>' +
        '</div>';
      return;
    }

    var esc = window.NayzoraProducts.escapeHtml;
    var formatPrice = window.NayzoraProducts.formatPrice;
    var history = getHistory(order);

    root.innerHTML =
      '<div class="success-card">' +
        '<div class="success-icon-ring" aria-hidden="true">' +
          '<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>' +
        '</div>' +
        '<span class="section-kicker">Order Confirmed</span>' +
        '<h1 style="font-size:2.1rem;margin-bottom:10px">Thank You, ' + esc(order.customer.name) + '</h1>' +
        '<p style="color:var(--espresso-soft)">Your NAYZORA BEAUTY ritual is being prepared with care. Your order reference is <strong class="tabular-nums">' + esc(order.id) + '</strong>.</p>' +
        '<div class="order-summary-grid">' +
          '<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;padding-bottom:16px;margin-bottom:16px;border-bottom:1px solid var(--border)">' +
            '<div><strong style="font-size:0.76rem;text-transform:uppercase;letter-spacing:0.1em;color:var(--espresso-muted);display:block">Order ID</strong><span class="tabular-nums">' + esc(order.id) + '</span></div>' +
            '<div><strong style="font-size:0.76rem;text-transform:uppercase;letter-spacing:0.1em;color:var(--espresso-muted);display:block">Confirmed Date</strong><span class="tabular-nums">' + esc(formatDateTime(history['Confirmed'] || order.createdAt)) + '</span></div>' +
            '<div><strong style="font-size:0.76rem;text-transform:uppercase;letter-spacing:0.1em;color:var(--espresso-muted);display:block">Payment Method</strong><span>' + esc(order.paymentMethod) + '</span></div>' +
            '<div><strong style="font-size:0.76rem;text-transform:uppercase;letter-spacing:0.1em;color:var(--espresso-muted);display:block">Status</strong><span class="status-label status-' + order.status.toLowerCase().replace(/\s+/g, '-') + '">' + esc(order.status) + '</span></div>' +
            '<div style="grid-column:1 / -1"><strong style="font-size:0.76rem;text-transform:uppercase;letter-spacing:0.1em;color:var(--espresso-muted);display:block">Delivery Address</strong><span>' + esc(order.customer.address) + ', ' + esc(order.customer.city) + ', ' + esc(order.customer.state) + ' — ' + esc(order.customer.pin) + '</span></div>' +
          '</div>' +
          '<div style="display:grid;gap:10px;margin-bottom:16px">' +
            order.items.map(function (it) {
              return (
                '<div style="display:flex;justify-content:space-between;font-size:0.9rem">' +
                  '<span>' + esc(it.name) + ' × ' + it.quantity + '</span>' +
                  '<strong class="tabular-nums">' + formatPrice(it.lineTotal) + '</strong>' +
                '</div>'
              );
            }).join('') +
          '</div>' +
          '<div class="summary-line"><span>Subtotal</span><strong>' + formatPrice(order.subtotal) + '</strong></div>' +
          (order.discount > 0 ? '<div class="summary-line discount"><span>Discount (' + esc(order.couponCode || 'Promo') + ')</span><strong>−' + formatPrice(order.discount) + '</strong></div>' : '') +
          '<div class="summary-line"><span>Shipping</span><strong>' + (order.shipping === 0 ? 'Complimentary' : formatPrice(order.shipping)) + '</strong></div>' +
          '<div class="summary-total"><span>Total Paid</span><span>' + formatPrice(order.total) + '</span></div>' +
        '</div>' +
        '<div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap">' +
          '<a href="shop.html" class="btn btn-outline">Continue Shopping</a>' +
          '<a href="order-details.html?id=' + encodeURIComponent(order.id) + '" class="btn btn-primary">Track Order &amp; Dates</a>' +
        '</div>' +
      '</div>';
  }

  function renderMyOrdersPage() {
    var root = document.getElementById('myOrdersRoot');
    if (!root) return;

    var user = window.NayzoraAuth ? window.NayzoraAuth.getCurrentUser() : null;
    var allOrders = getOrders();
    var orders = user
      ? allOrders.filter(function (o) {
          return o.userId === user.id || (o.customer && o.customer.email.toLowerCase() === user.email.toLowerCase());
        })
      : allOrders;

    if (orders.length === 0) {
      root.innerHTML =
        '<div class="empty-state">' +
          '<h2>No Orders Yet</h2>' +
          '<p>Once you place an order, you can track its journey from our atelier to your doorstep here.</p>' +
          '<a href="shop.html" class="btn btn-primary">Explore Collection</a>' +
        '</div>';
      return;
    }

    var esc = window.NayzoraProducts.escapeHtml;
    var formatPrice = window.NayzoraProducts.formatPrice;
    var flowStages = Logic.ORDER_STATUSES.filter(function (s) { return s !== 'Cancelled'; });
    var descriptions = Logic.ORDER_STAGE_DESCRIPTIONS || {};

    root.innerHTML =
      (!user ? '<p style="margin-bottom:20px;color:var(--espresso-soft);font-size:0.9rem">Showing orders stored in this browser. <a href="login.html" style="text-decoration:underline;font-weight:500">Sign in</a> to filter strictly by your customer account.</p>' : '') +
      orders.map(function (o) {
        var totalQty = o.items.reduce(function (s, it) { return s + (Number(it.quantity) || 0); }, 0);
        var statusClass = 'status-' + o.status.toLowerCase().replace(/\s+/g, '-');
        var history = getHistory(o);

        var milestoneStrip = '<div class="order-dates-strip" aria-label="Order tracking dates and times">' +
          flowStages.map(function (stage) {
            var dt = history[stage];
            var isCurrent = o.status === stage;
            var chipCls = 'order-date-chip' + (dt ? ' recorded' : '') + (isCurrent ? ' current' : '');
            var desc = descriptions[stage] || stage;
            return (
              '<div class="' + chipCls + '" title="' + esc(desc) + '">' +
                '<span class="order-date-label">' + esc(stage) + '</span>' +
                '<span class="order-date-val tabular-nums">' + (dt ? esc(formatDate(dt)) : '—') + '</span>' +
                '<span class="order-time-val tabular-nums' + (dt ? '' : ' pending') + '">' + (dt ? esc(formatTime(dt)) : 'Awaiting') + '</span>' +
              '</div>'
            );
          }).join('') +
          (history['Cancelled']
            ? '<div class="order-date-chip cancelled">' +
                '<span class="order-date-label">Cancelled</span>' +
                '<span class="order-date-val tabular-nums">' + esc(formatDate(history['Cancelled'])) + '</span>' +
                '<span class="order-time-val tabular-nums">' + esc(formatTime(history['Cancelled'])) + '</span>' +
              '</div>'
            : '') +
        '</div>';

        return (
          '<article class="order-card">' +
            '<div class="order-card-head">' +
              '<div>' +
                '<strong class="tabular-nums" style="font-size:1.05rem">' + esc(o.id) + '</strong>' +
                '<span style="color:var(--espresso-muted);font-size:0.84rem;margin-left:12px">Placed on ' + formatDateTime(o.createdAt) + '</span>' +
              '</div>' +
              '<span class="status-label ' + statusClass + '">' + esc(o.status) + '</span>' +
            '</div>' +
            milestoneStrip +
            '<div style="display:grid;gap:10px;margin:16px 0">' +
              o.items.map(function (it) {
                return (
                  '<div style="display:flex;align-items:center;justify-content:space-between;gap:14px">' +
                    '<div style="display:flex;align-items:center;gap:12px">' +
                      '<img src="' + esc(it.image) + '" alt="' + esc(it.name) + '" style="width:48px;height:48px;border-radius:4px;object-fit:cover;background:var(--ivory-soft)" onerror="window.NayzoraApp.handleImgError(this)">' +
                      '<div><div style="font-weight:500;font-size:0.92rem">' + esc(it.name) + '</div><div style="font-size:0.8rem;color:var(--espresso-muted)">Qty: ' + it.quantity + ' · ' + formatPrice(it.price) + '</div></div>' +
                    '</div>' +
                    '<strong class="tabular-nums">' + formatPrice(it.lineTotal) + '</strong>' +
                  '</div>'
                );
              }).join('') +
            '</div>' +
            '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;padding-top:14px;border-top:1px solid var(--border);font-size:0.88rem">' +
              '<div style="color:var(--espresso-soft)">Items: <strong>' + totalQty + '</strong> · Payment: <strong>' + esc(o.paymentMethod) + '</strong> · Total: <strong class="tabular-nums">' + formatPrice(o.total) + '</strong></div>' +
              '<a href="order-details.html?id=' + encodeURIComponent(o.id) + '" class="btn btn-outline btn-sm">Track Process &amp; Dates</a>' +
            '</div>' +
          '</article>'
        );
      }).join('');
  }

  function renderOrderDetailsPage() {
    var root = document.getElementById('orderDetailsRoot');
    if (!root) return;

    var params = new URLSearchParams(window.location.search);
    var id = params.get('id');
    var order = id ? getOrderById(id) : getOrders()[0];

    if (!order) {
      root.innerHTML =
        '<div class="empty-state">' +
          '<h2>Order Not Found</h2>' +
          '<p>We could not find an order matching that reference number.</p>' +
          '<a href="my-orders.html" class="btn btn-primary">Back to My Orders</a>' +
        '</div>';
      return;
    }

    var esc = window.NayzoraProducts.escapeHtml;
    var formatPrice = window.NayzoraProducts.formatPrice;
    var steps = Logic.ORDER_STATUSES.filter(function (s) { return s !== 'Cancelled'; });
    var currentIdx = steps.indexOf(order.status);
    var isCancelled = order.status === 'Cancelled';
    var history = getHistory(order);
    var descriptions = Logic.ORDER_STAGE_DESCRIPTIONS || {};

    var timelineHTML = isCancelled
      ? '<div style="padding:18px;background:var(--danger-bg);color:var(--danger);border-radius:var(--radius-xs);margin:20px 0;font-weight:500">This order was cancelled' + (history['Cancelled'] ? ' on ' + esc(formatDateTime(history['Cancelled'])) : '') + '.</div>'
      : '<div class="order-timeline">' +
          steps.map(function (st, idx) {
            var cls = idx < currentIdx ? 'done' : (idx === currentIdx ? 'current' : '');
            var stageDate = history[st];
            return (
              '<div class="timeline-step ' + cls + '" title="' + esc(descriptions[st] || st) + '">' +
                '<div class="timeline-dot">' + (idx <= currentIdx ? '✓' : idx + 1) + '</div>' +
                '<div class="timeline-label">' + esc(st) + '</div>' +
                '<div class="timeline-date tabular-nums">' + (stageDate ? esc(formatDate(stageDate)) : 'Awaiting') + '</div>' +
                (stageDate ? '<div class="timeline-time tabular-nums">' + esc(formatTime(stageDate)) + '</div>' : '') +
              '</div>'
            );
          }).join('') +
        '</div>';

    var logRows = Logic.ORDER_STATUSES.filter(function (st) {
      return st !== 'Cancelled' || Boolean(history['Cancelled']);
    }).map(function (st) {
      var ts = history[st];
      var isDone = Boolean(ts);
      return (
        '<tr class="' + (isDone ? 'process-row-done' : 'process-row-upcoming') + '">' +
          '<td><strong>' + esc(st) + '</strong></td>' +
          '<td>' + esc(descriptions[st] || '') + '</td>' +
          '<td class="tabular-nums">' + (isDone ? esc(formatDateTime(ts)) : '<span style="color:var(--espresso-muted)">Pending step</span>') + '</td>' +
          '<td><span class="status-label ' + (isDone ? 'status-delivered' : 'status-pending') + '">' + (isDone ? 'Completed' : 'Upcoming') + '</span></td>' +
        '</tr>'
      );
    }).join('');

    root.innerHTML =
      '<div class="order-card">' +
        '<div class="order-card-head">' +
          '<div>' +
            '<span class="section-kicker" style="margin-bottom:4px">Order Reference</span>' +
            '<h2 class="tabular-nums" style="font-size:1.6rem">' + esc(order.id) + '</h2>' +
            '<p style="font-size:0.86rem;color:var(--espresso-muted)">Placed on ' + formatDateTime(order.createdAt) + '</p>' +
          '</div>' +
          '<div style="text-align:right">' +
            '<span class="status-label status-' + order.status.toLowerCase().replace(/\s+/g, '-') + '" style="font-size:0.95rem">' + esc(order.status) + '</span>' +
            '<div style="margin-top:8px"><a href="my-orders.html" class="btn btn-outline btn-sm">All Orders</a></div>' +
          '</div>' +
        '</div>' +
        '<h3 style="font-size:1.15rem;margin-top:10px">Order Tracking Status</h3>' +
        timelineHTML +
        '<div class="process-log-box">' +
          '<h4 style="font-family:var(--font-sans);font-size:0.78rem;text-transform:uppercase;letter-spacing:0.12em;color:var(--gold-deep);margin-bottom:12px">All Order Process Dates</h4>' +
          '<div style="overflow-x:auto">' +
            '<table class="process-dates-table">' +
              '<thead><tr><th>Process Stage</th><th>Milestone Details</th><th>Date &amp; Time</th><th>State</th></tr></thead>' +
              '<tbody>' + logRows + '</tbody>' +
            '</table>' +
          '</div>' +
        '</div>' +
        '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:24px;margin:28px 0;padding:20px;background:var(--ivory);border-radius:var(--radius-xs);border:1px solid var(--border)">' +
          '<div>' +
            '<h4 style="font-family:var(--font-sans);font-size:0.78rem;text-transform:uppercase;letter-spacing:0.12em;color:var(--gold-deep);margin-bottom:8px">Shipping Address</h4>' +
            '<p style="font-size:0.9rem;color:var(--espresso-soft)"><strong>' + esc(order.customer.name) + '</strong><br>' + esc(order.customer.address) + '<br>' + esc(order.customer.city) + ', ' + esc(order.customer.state) + ' — ' + esc(order.customer.pin) + '<br>Phone: ' + esc(order.customer.phone) + '</p>' +
          '</div>' +
          '<div>' +
            '<h4 style="font-family:var(--font-sans);font-size:0.78rem;text-transform:uppercase;letter-spacing:0.12em;color:var(--gold-deep);margin-bottom:8px">Payment Details</h4>' +
            '<p style="font-size:0.9rem;color:var(--espresso-soft)">Method: <strong>' + esc(order.paymentMethod) + '</strong><br>Email: ' + esc(order.customer.email) + (order.customer.instructions ? '<br>Note: ' + esc(order.customer.instructions) : '') + '</p>' +
          '</div>' +
        '</div>' +
        '<h3 style="font-size:1.2rem;margin-bottom:14px">Ordered Products</h3>' +
        '<div style="display:grid;gap:14px;margin-bottom:24px">' +
          order.items.map(function (it) {
            return (
              '<div style="display:flex;align-items:center;justify-content:space-between;gap:16px;padding-bottom:14px;border-bottom:1px solid var(--border)">' +
                '<div style="display:flex;align-items:center;gap:14px">' +
                  '<img src="' + esc(it.image) + '" alt="' + esc(it.name) + '" style="width:60px;height:60px;border-radius:6px;object-fit:cover;background:var(--ivory-soft)" onerror="window.NayzoraApp.handleImgError(this)">' +
                  '<div><a href="product-details.html?id=' + encodeURIComponent(it.productId) + '" style="font-weight:500">' + esc(it.name) + '</a><div style="font-size:0.82rem;color:var(--espresso-muted)">Qty: ' + it.quantity + ' × ' + formatPrice(it.price) + '</div></div>' +
                '</div>' +
                '<strong class="tabular-nums">' + formatPrice(it.lineTotal) + '</strong>' +
              '</div>'
            );
          }).join('') +
        '</div>' +
        '<div style="max-width:340px;margin-left:auto">' +
          '<div class="summary-line"><span>Subtotal</span><strong>' + formatPrice(order.subtotal) + '</strong></div>' +
          (order.discount > 0 ? '<div class="summary-line discount"><span>Coupon Discount (' + esc(order.couponCode || 'Promo') + ')</span><strong>−' + formatPrice(order.discount) + '</strong></div>' : '') +
          '<div class="summary-line"><span>Shipping</span><strong>' + (order.shipping === 0 ? 'Complimentary' : formatPrice(order.shipping)) + '</strong></div>' +
          '<div class="summary-total"><span>Total Amount</span><span>' + formatPrice(order.total) + '</span></div>' +
        '</div>' +
      '</div>';
  }

  function formatEtaRange(eta) {
    if (!eta) return 'Calculating...';
    if (eta.isDelivered) {
      return eta.estimatedDate ? 'Delivered on ' + formatDateTime(eta.estimatedDate) : 'Delivered';
    }
    if (eta.isCancelled) {
      return eta.estimatedDate ? 'Cancelled on ' + formatDateTime(eta.estimatedDate) : 'Order Cancelled';
    }
    if (eta.daysRemaining === 0) {
      return 'Today · ' + formatDate(eta.etaRangeEnd);
    }
    var startStr = formatDate(eta.etaRangeStart);
    var endStr = formatDate(eta.etaRangeEnd);
    return startStr === endStr ? endStr : startStr + ' – ' + endStr;
  }

  function renderOrderLookupResult(result, esc, formatPrice, checkedAtIso) {
    var order = result.order;
    var history = result.history;
    var eta = result.estimatedDelivery;
    var steps = result.stages;
    var currentIdx = result.currentStageIndex;
    var isCancelled = order.status === 'Cancelled';
    var isDelivered = order.status === 'Delivered';
    var statusSlug = order.status.toLowerCase().replace(/\s+/g, '-');
    var descriptions = Logic.ORDER_STAGE_DESCRIPTIONS || {};
    var etaStateClass = isDelivered ? 'delivered' : (isCancelled ? 'cancelled' : 'in-transit');
    var etaHeadline = isDelivered
      ? 'Delivered to Your Doorstep'
      : (isCancelled ? 'Order Cancelled' : 'Estimated Delivery');

    var progressBarHTML = isCancelled
      ? ''
      : '<div class="order-eta-progress" role="progressbar" aria-valuenow="' + eta.progressPercent + '" aria-valuemin="0" aria-valuemax="100" aria-label="Order fulfillment progress">' +
          '<div class="order-eta-progress-fill" style="width:' + eta.progressPercent + '%"></div>' +
        '</div>';

    var timelineHTML = isCancelled
      ? '<div class="order-lookup-cancelled-note">This order was cancelled' + (history['Cancelled'] ? ' on ' + esc(formatDateTime(history['Cancelled'])) : '') + '. Contact our concierge if you need assistance.</div>'
      : '<div class="order-lookup-timeline" aria-label="Order fulfillment milestones">' +
          steps.map(function (stage, idx) {
            var stateCls = idx < currentIdx ? 'done' : (idx === currentIdx ? 'current' : 'upcoming');
            var stageTs = history[stage];
            return (
              '<div class="lookup-step ' + stateCls + '" title="' + esc(descriptions[stage] || stage) + '">' +
                '<div class="lookup-step-dot" aria-hidden="true">' + (idx <= currentIdx ? '✓' : (idx + 1)) + '</div>' +
                '<div class="lookup-step-label">' + esc(stage) + '</div>' +
                '<div class="lookup-step-date tabular-nums">' + (stageTs ? esc(formatDate(stageTs)) : 'Upcoming') + '</div>' +
                (stageTs ? '<div class="lookup-step-time tabular-nums">' + esc(formatTime(stageTs)) + '</div>' : '') +
              '</div>'
            );
          }).join('') +
        '</div>';

    var itemsHTML = (order.items || []).map(function (it) {
      return (
        '<div class="order-lookup-item">' +
          '<div class="order-lookup-item-left">' +
            '<img src="' + esc(it.image) + '" alt="' + esc(it.name) + '" onerror="window.NayzoraApp && window.NayzoraApp.handleImgError(this)">' +
            '<div>' +
              '<a href="product-details.html?id=' + encodeURIComponent(it.productId) + '" class="order-lookup-item-name">' + esc(it.name) + '</a>' +
              '<div class="order-lookup-item-meta">Qty ' + it.quantity + ' · ' + formatPrice(it.price) + ' each</div>' +
            '</div>' +
          '</div>' +
          '<strong class="tabular-nums">' + formatPrice(it.lineTotal) + '</strong>' +
        '</div>'
      );
    }).join('');

    return (
      '<div class="order-lookup-result" data-order-id="' + esc(order.id) + '" data-order-status="' + esc(order.status) + '">' +
        '<div class="order-lookup-result-head">' +
          '<div>' +
            '<span class="order-lookup-ref-label">Live Order Record</span>' +
            '<div class="order-lookup-ref-row">' +
              '<h3 class="tabular-nums">' + esc(order.id) + '</h3>' +
              '<span class="status-label status-' + esc(statusSlug) + '">' + esc(order.status) + '</span>' +
            '</div>' +
            '<p class="order-lookup-placed">Placed on ' + esc(formatDateTime(order.createdAt)) + ' · Last synced ' + esc(formatTime(checkedAtIso)) + '</p>' +
          '</div>' +
          '<div class="order-lookup-head-actions">' +
            '<button type="button" class="btn btn-outline btn-sm" data-lookup-refresh>Refresh Status</button>' +
            '<a href="order-details.html?id=' + encodeURIComponent(order.id) + '" class="btn btn-primary btn-sm">Full Tracking &amp; Dates</a>' +
          '</div>' +
        '</div>' +

        '<div class="order-eta-banner ' + etaStateClass + '">' +
          '<div class="order-eta-main">' +
            '<span class="order-eta-kicker">' + esc(etaHeadline) + '</span>' +
            '<div class="order-eta-date tabular-nums">' + esc(formatEtaRange(eta)) + '</div>' +
            '<p class="order-eta-note">' + esc(eta.currentLocationNote) + '</p>' +
          '</div>' +
          '<div class="order-eta-side">' +
            '<div class="order-eta-window">' + esc(eta.windowText) + '</div>' +
            '<div class="order-eta-dest">Destination: <strong>' + esc(order.customer.city) + ', ' + esc(order.customer.state) + ' — ' + esc(order.customer.pin) + '</strong></div>' +
          '</div>' +
          progressBarHTML +
        '</div>' +

        timelineHTML +

        '<div class="order-lookup-summary-grid">' +
          '<div class="order-lookup-items-box">' +
            '<h4>Items in This Order (' + (order.items ? order.items.length : 0) + ')</h4>' +
            '<div class="order-lookup-items-list">' + itemsHTML + '</div>' +
          '</div>' +
          '<div class="order-lookup-details-box">' +
            '<h4>Delivery &amp; Payment</h4>' +
            '<dl class="order-lookup-dl">' +
              '<div><dt>Recipient</dt><dd>' + esc(order.customer.name) + '</dd></div>' +
              '<div><dt>Address</dt><dd>' + esc(order.customer.address) + ', ' + esc(order.customer.city) + ' ' + esc(order.customer.pin) + '</dd></div>' +
              '<div><dt>Payment</dt><dd>' + esc(order.paymentMethod) + '</dd></div>' +
              '<div><dt>Total Paid</dt><dd class="tabular-nums"><strong>' + formatPrice(order.total) + '</strong></dd></div>' +
            '</dl>' +
          '</div>' +
        '</div>' +
      '</div>'
    );
  }

  function initOrderStatusLookup(containerId, options) {
    var mount = typeof containerId === 'string' ? document.getElementById(containerId) : containerId;
    if (!mount) return;

    var opts = options || {};
    var esc = window.NayzoraProducts.escapeHtml;
    var formatPrice = window.NayzoraProducts.formatPrice;
    var uid = opts.idPrefix || (mount.id || 'orderLookup');
    var idInputId = uid + '_orderId';
    var emailInputId = uid + '_email';
    var formId = uid + '_form';
    var errorId = uid + '_error';
    var resultId = uid + '_result';

    var currentUser = window.NayzoraAuth ? window.NayzoraAuth.getCurrentUser() : null;
    var params = new URLSearchParams(window.location.search);
    var prefillId = params.get('lookupId') || '';
    var prefillEmail = params.get('lookupEmail') || (currentUser ? currentUser.email : '');

    // Surface up to 3 recent orders in local browser storage as convenient 1-click sample lookups
    var recentOrders = getOrders().slice(0, 3);
    var sampleChipsHTML = recentOrders.length
      ? '<div class="order-lookup-samples">' +
          '<span class="order-lookup-samples-label">Recent orders on this device:</span>' +
          recentOrders.map(function (o) {
            return (
              '<button type="button" class="order-sample-btn" data-sample-id="' + esc(o.id) + '" data-sample-email="' + esc(o.customer && o.customer.email ? o.customer.email : '') + '">' +
                '<span class="tabular-nums">' + esc(o.id) + '</span>' +
                '<span class="order-sample-status">· ' + esc(o.status) + '</span>' +
              '</button>'
            );
          }).join('') +
        '</div>'
      : '';

    mount.innerHTML =
      '<div class="order-lookup-card" data-testid="order-status-lookup">' +
        '<div class="order-lookup-header">' +
          '<div>' +
            '<span class="section-kicker">Real-Time Order Concierge</span>' +
            '<h2 class="order-lookup-title">' + esc(opts.heading || 'Check Your Order Status') + '</h2>' +
            '<p class="order-lookup-subtitle">' + esc(opts.subtitle || 'Enter your Order ID and checkout email to view real-time fulfillment progress, milestone timestamps, and estimated delivery.') + '</p>' +
          '</div>' +
          (opts.compact ? '<a href="my-orders.html" class="link-arrow">View All Orders →</a>' : '') +
        '</div>' +

        '<form id="' + esc(formId) + '" class="order-lookup-form" novalidate>' +
          '<div class="order-lookup-field">' +
            '<label for="' + esc(idInputId) + '">Order ID</label>' +
            '<input type="text" id="' + esc(idInputId) + '" name="orderId" class="form-control" placeholder="e.g. NZ-ORD-8524" value="' + esc(prefillId) + '" autocomplete="off" required>' +
          '</div>' +
          '<div class="order-lookup-field">' +
            '<label for="' + esc(emailInputId) + '">Email Address</label>' +
            '<input type="email" id="' + esc(emailInputId) + '" name="email" class="form-control" placeholder="e.g. ananya@example.com" value="' + esc(prefillEmail) + '" autocomplete="email" required>' +
          '</div>' +
          '<div class="order-lookup-submit">' +
            '<button type="submit" class="btn btn-primary btn-full">Check Order Status</button>' +
          '</div>' +
        '</form>' +

        sampleChipsHTML +

        '<div id="' + esc(errorId) + '" class="order-lookup-error" role="alert" aria-live="assertive" hidden></div>' +
        '<div id="' + esc(resultId) + '" class="order-lookup-result-wrap" aria-live="polite"></div>' +
      '</div>';

    var formEl = document.getElementById(formId);
    var idInput = document.getElementById(idInputId);
    var emailInput = document.getElementById(emailInputId);
    var errorEl = document.getElementById(errorId);
    var resultEl = document.getElementById(resultId);
    var lastQuery = null;

    function executeLookup(orderIdVal, emailVal, announceRefresh) {
      var orders = getOrders();
      var res = Logic.lookupOrderByIdAndEmail(orderIdVal, emailVal, orders);
      if (!res.ok) {
        errorEl.textContent = res.error;
        errorEl.hidden = false;
        resultEl.innerHTML = '';
        lastQuery = null;
        return;
      }

      errorEl.textContent = '';
      errorEl.hidden = true;
      lastQuery = { orderId: orderIdVal, email: emailVal };
      resultEl.innerHTML = renderOrderLookupResult(res, esc, formatPrice, new Date().toISOString());

      var refreshBtn = resultEl.querySelector('[data-lookup-refresh]');
      if (refreshBtn) {
        refreshBtn.addEventListener('click', function () {
          executeLookup(orderIdVal, emailVal, true);
        });
      }
      if (announceRefresh && window.NayzoraApp) {
        window.NayzoraApp.showToast('Order ' + res.order.id + ' status refreshed: ' + res.order.status);
      }
    }

    formEl.addEventListener('submit', function (e) {
      e.preventDefault();
      executeLookup(idInput.value, emailInput.value, false);
    });

    mount.querySelectorAll('.order-sample-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var sId = btn.getAttribute('data-sample-id') || '';
        var sEmail = btn.getAttribute('data-sample-email') || '';
        idInput.value = sId;
        emailInput.value = sEmail;
        executeLookup(sId, sEmail, false);
      });
    });

    // Live sync if orders change in another tab (e.g. Admin updates status)
    window.addEventListener('storage', function (e) {
      if (e.key === Storage.KEYS.ORDERS && lastQuery) {
        executeLookup(lastQuery.orderId, lastQuery.email, false);
      }
    });

    if (prefillId && prefillEmail) {
      executeLookup(prefillId, prefillEmail, false);
    }
  }

  window.NayzoraOrders = {
    getOrders: getOrders,
    getOrderById: getOrderById,
    formatDate: formatDate,
    formatTime: formatTime,
    formatDateTime: formatDateTime,
    renderOrderSuccessPage: renderOrderSuccessPage,
    renderMyOrdersPage: renderMyOrdersPage,
    renderOrderDetailsPage: renderOrderDetailsPage,
    initOrderStatusLookup: initOrderStatusLookup
  };
})(window);
