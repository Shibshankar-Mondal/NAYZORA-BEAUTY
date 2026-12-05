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

  window.NayzoraOrders = {
    getOrders: getOrders,
    getOrderById: getOrderById,
    formatDate: formatDate,
    formatTime: formatTime,
    formatDateTime: formatDateTime,
    renderOrderSuccessPage: renderOrderSuccessPage,
    renderMyOrdersPage: renderMyOrdersPage,
    renderOrderDetailsPage: renderOrderDetailsPage
  };
})(window);
