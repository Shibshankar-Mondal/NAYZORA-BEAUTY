/**
 * NAYZORA BEAUTY — Admin Order Management
 */
(function (window, document) {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    if (document.body.getAttribute('data-admin-page') !== 'orders') return;
    var Admin = window.NayzoraAdmin;
    var Storage = window.NayzoraStorage;
    var Logic = window.NayzoraLogic;

    if (!Admin.renderAdminShell('admin-orders.html', 'Order Management')) return;

    var tbody = document.getElementById('adminOrdersBody');
    var searchEl = document.getElementById('adminOrderSearch');
    var statusEl = document.getElementById('adminOrderStatusFilter');
    var modal = document.getElementById('adminOrderModal');
    var modalBody = document.getElementById('adminOrderModalBody');

    if (statusEl) {
      statusEl.innerHTML = '<option value="All">All Statuses</option>' +
        Logic.ORDER_STATUSES.map(function (s) { return '<option value="' + s + '">' + s + '</option>'; }).join('');
    }

    function toDateTimeLocalValue(iso) {
      if (!iso) return '';
      var d = new Date(iso);
      if (isNaN(d.getTime())) return '';
      var pad = function (n) { return String(n).padStart(2, '0'); };
      return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) + 'T' + pad(d.getHours()) + ':' + pad(d.getMinutes());
    }

    function fmtShort(iso) {
      if (!iso) return '—';
      var d = new Date(iso);
      if (isNaN(d.getTime())) return iso;
      return d.toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' });
    }

    function renderTable() {
      var orders = Storage.getData(Storage.KEYS.ORDERS, []);
      var q = (searchEl ? searchEl.value : '').trim().toLowerCase();
      var st = statusEl ? statusEl.value : 'All';

      var list = orders.filter(function (o) {
        if (st !== 'All' && o.status !== st) return false;
        if (q && (o.id + ' ' + o.customer.name + ' ' + o.customer.email).toLowerCase().indexOf(q) === -1) return false;
        return true;
      });

      if (list.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" style="text-align:center;padding:32px;color:var(--espresso-muted)">No orders match your filter.</td></tr>';
        return;
      }

      tbody.innerHTML = list.map(function (o) {
        var hist = Logic.ensureOrderStatusHistory ? Logic.ensureOrderStatusHistory(o) : (o.statusHistory || {});
        var dateStr = fmtShort(o.createdAt);
        var confirmedStr = hist['Confirmed'] ? fmtShort(hist['Confirmed']) : '—';
        var processingStr = hist['Processing'] ? fmtShort(hist['Processing']) : '—';
        var currentStageDate = hist[o.status] ? fmtShort(hist[o.status]) : dateStr;
        return (
          '<tr>' +
            '<td class="tabular-nums"><strong>' + Admin.esc(o.id) + '</strong></td>' +
            '<td><div>' + Admin.esc(o.customer.name) + '</div><div style="font-size:0.76rem;color:var(--espresso-muted)">' + Admin.esc(o.customer.email) + '</div></td>' +
            '<td class="tabular-nums">' +
              '<div>' + dateStr + '</div>' +
              '<div style="font-size:0.73rem;color:var(--espresso-muted)">Conf: ' + confirmedStr + ' · Proc: ' + processingStr + '</div>' +
            '</td>' +
            '<td class="tabular-nums"><strong>' + Admin.formatMoney(o.total) + '</strong></td>' +
            '<td>' + Admin.esc(o.paymentMethod) + '</td>' +
            '<td>' +
              '<select class="form-control" style="min-height:34px;padding:4px 8px;font-size:0.82rem;width:auto" data-order-status="' + Admin.esc(o.id) + '" aria-label="Status for ' + Admin.esc(o.id) + '">' +
                Logic.ORDER_STATUSES.map(function (s) {
                  return '<option value="' + s + '"' + (o.status === s ? ' selected' : '') + '>' + s + '</option>';
                }).join('') +
              '</select>' +
              '<div style="font-size:0.72rem;color:var(--espresso-muted);margin-top:4px">' + Admin.esc(o.status) + ': ' + currentStageDate + '</div>' +
            '</td>' +
            '<td><div class="table-actions">' +
              '<button type="button" class="btn btn-outline btn-sm" data-view-order="' + Admin.esc(o.id) + '">Details &amp; Dates</button>' +
              (o.status !== 'Cancelled' ? '<button type="button" class="btn btn-ghost btn-sm" style="color:var(--danger)" data-cancel-order="' + Admin.esc(o.id) + '">Cancel</button>' : '') +
            '</div></td>' +
          '</tr>'
        );
      }).join('');
    }

    tbody.addEventListener('change', function (e) {
      var sel = e.target.closest('[data-order-status]');
      if (!sel) return;
      var oid = sel.getAttribute('data-order-status');
      var newStatus = sel.value;
      var orders = Storage.getData(Storage.KEYS.ORDERS, []).map(function (o) {
        if (o.id === oid) {
          o.status = newStatus;
          o.statusHistory = Logic.buildOrderStatusHistory(o, newStatus);
        }
        return o;
      });
      Storage.saveData(Storage.KEYS.ORDERS, orders);
      Admin.showToast('Order ' + oid + ' updated to ' + newStatus + ' with process date recorded.');
      renderTable();
    });

    function openOrderModal(vid) {
      var order = Storage.getData(Storage.KEYS.ORDERS, []).find(function (o) { return o.id === vid; });
      if (!order || !modal || !modalBody) return;
      var hist = Logic.ensureOrderStatusHistory ? Logic.ensureOrderStatusHistory(order) : (order.statusHistory || {});

      modalBody.innerHTML =
        '<h2 style="font-size:1.5rem;margin-bottom:6px">Order ' + Admin.esc(order.id) + '</h2>' +
        '<p style="color:var(--espresso-muted);font-size:0.86rem;margin-bottom:18px">Status: <strong>' + Admin.esc(order.status) + '</strong> · Payment: ' + Admin.esc(order.paymentMethod) + '</p>' +
        '<div style="background:var(--ivory);padding:16px;border-radius:6px;margin-bottom:18px;font-size:0.88rem">' +
          '<strong>' + Admin.esc(order.customer.name) + '</strong> (' + Admin.esc(order.customer.email) + ' · ' + Admin.esc(order.customer.phone) + ')<br>' +
          Admin.esc(order.customer.address) + ', ' + Admin.esc(order.customer.city) + ', ' + Admin.esc(order.customer.state) + ' — ' + Admin.esc(order.customer.pin) +
        '</div>' +
        '<form id="adminProcessDatesForm" data-order-id="' + Admin.esc(order.id) + '" style="background:var(--ivory);padding:16px;border-radius:6px;border:1px solid var(--border);margin-bottom:18px">' +
          '<h3 style="font-size:1.05rem;margin-bottom:10px">Order Process Dates (All Stages)</h3>' +
          '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px">' +
            Logic.ORDER_STATUSES.map(function (st) {
              var safeKey = st.replace(/\s+/g, '_');
              return (
                '<div class="form-group" style="margin-bottom:0">' +
                  '<label for="stageDate_' + safeKey + '" style="font-size:0.76rem;text-transform:uppercase;letter-spacing:0.08em;color:var(--espresso-muted)">' + Admin.esc(st) + ' Date</label>' +
                  '<input type="datetime-local" id="stageDate_' + safeKey + '" data-stage-input="' + Admin.esc(st) + '" class="form-control" style="min-height:36px;font-size:0.82rem;padding:6px 8px" value="' + toDateTimeLocalValue(hist[st]) + '">' +
                '</div>'
              );
            }).join('') +
          '</div>' +
          '<div style="margin-top:12px;display:flex;justify-content:flex-end">' +
            '<button type="submit" class="btn btn-primary btn-sm">Save All Process Dates</button>' +
          '</div>' +
        '</form>' +
        '<table class="admin-table" style="margin-bottom:16px"><thead><tr><th>Item</th><th>Qty</th><th>Total</th></tr></thead><tbody>' +
          order.items.map(function (it) {
            return '<tr><td>' + Admin.esc(it.name) + '</td><td class="tabular-nums">' + it.quantity + '</td><td class="tabular-nums">' + Admin.formatMoney(it.lineTotal) + '</td></tr>';
          }).join('') +
        '</tbody></table>' +
        '<div style="text-align:right;font-size:0.92rem">' +
          '<div>Subtotal: ' + Admin.formatMoney(order.subtotal) + '</div>' +
          (order.discount > 0 ? '<div style="color:var(--success)">Discount (' + Admin.esc(order.couponCode || '') + '): −' + Admin.formatMoney(order.discount) + '</div>' : '') +
          '<div>Shipping: ' + (order.shipping === 0 ? 'Complimentary' : Admin.formatMoney(order.shipping)) + '</div>' +
          '<div style="font-size:1.1rem;font-weight:600;margin-top:6px">Total: ' + Admin.formatMoney(order.total) + '</div>' +
        '</div>';

      var datesForm = document.getElementById('adminProcessDatesForm');
      if (datesForm) {
        datesForm.addEventListener('submit', function (ev) {
          ev.preventDefault();
          var targetId = datesForm.getAttribute('data-order-id');
          var newHistory = {};
          datesForm.querySelectorAll('[data-stage-input]').forEach(function (inp) {
            var stage = inp.getAttribute('data-stage-input');
            if (inp.value) {
              var parsed = new Date(inp.value);
              if (!isNaN(parsed.getTime())) {
                newHistory[stage] = parsed.toISOString();
              }
            }
          });
          var orders = Storage.getData(Storage.KEYS.ORDERS, []).map(function (o) {
            if (o.id === targetId) {
              o.statusHistory = newHistory;
            }
            return o;
          });
          Storage.saveData(Storage.KEYS.ORDERS, orders);
          Admin.showToast('Process dates saved for ' + targetId + '.');
          renderTable();
        });
      }

      modal.classList.add('open');
    }

    tbody.addEventListener('click', function (e) {
      var cancelBtn = e.target.closest('[data-cancel-order]');
      if (cancelBtn) {
        var cid = cancelBtn.getAttribute('data-cancel-order');
        var orders = Storage.getData(Storage.KEYS.ORDERS, []).map(function (o) {
          if (o.id === cid) {
            o.status = 'Cancelled';
            o.statusHistory = Logic.buildOrderStatusHistory(o, 'Cancelled');
          }
          return o;
        });
        Storage.saveData(Storage.KEYS.ORDERS, orders);
        Admin.showToast('Order ' + cid + ' cancelled.');
        renderTable();
        return;
      }

      var viewBtn = e.target.closest('[data-view-order]');
      if (viewBtn) {
        openOrderModal(viewBtn.getAttribute('data-view-order'));
      }
    });

    if (modal) {
      document.getElementById('closeAdminOrderModal').addEventListener('click', function () { modal.classList.remove('open'); });
      modal.addEventListener('click', function (e) { if (e.target === modal) modal.classList.remove('open'); });
    }

    if (searchEl) searchEl.addEventListener('input', renderTable);
    if (statusEl) statusEl.addEventListener('change', renderTable);
    renderTable();
  });
})(window, document);
