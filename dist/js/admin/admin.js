/**
 * NAYZORA BEAUTY — Admin Panel Shared Core, Demo Auth Guard & Sidebar Shell
 * Demo credentials: admin@nayzora.com / admin123 (frontend demo session only)
 */
(function (window, document) {
  'use strict';

  var Storage = window.NayzoraStorage;
  var Logic = window.NayzoraLogic;

  function esc(str) {
    return String(str === null || str === undefined ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatMoney(amount) {
    var settings = Storage.getData(Storage.KEYS.SETTINGS, Storage.DEFAULTS.SETTINGS);
    return Logic.formatCurrency(amount, settings.currency || '₹');
  }

  function handleImgError(imgEl) {
    if (!imgEl || imgEl.dataset.fallbackApplied) return;
    imgEl.dataset.fallbackApplied = 'true';
    imgEl.src = 'assets/images/products/placeholder.svg';
  }

  function getAdminSession() {
    var s = Storage.getSessionData(Storage.KEYS.ADMIN, null);
    if (s && s.authenticated) return s;
    var persisted = Storage.getData(Storage.KEYS.ADMIN, null);
    if (persisted && persisted.authenticated) {
      Storage.saveSessionData(Storage.KEYS.ADMIN, persisted);
      return persisted;
    }
    return null;
  }

  function loginAdmin(email, password, remember) {
    var cleanEmail = String(email || '').trim().toLowerCase();
    if (cleanEmail === 'admin@nayzora.com' && password === 'admin123') {
      var session = {
        authenticated: true,
        email: cleanEmail,
        name: 'NAYZORA Admin',
        loggedInAt: new Date().toISOString()
      };
      Storage.saveSessionData(Storage.KEYS.ADMIN, session);
      if (remember) Storage.saveData(Storage.KEYS.ADMIN, session);
      else Storage.removeData(Storage.KEYS.ADMIN);
      return true;
    }
    return false;
  }

  function logoutAdmin() {
    Storage.removeSessionData(Storage.KEYS.ADMIN);
    Storage.removeData(Storage.KEYS.ADMIN);
    window.location.href = 'admin-login.html';
  }

  function requireAdminAuth() {
    if (!getAdminSession()) {
      window.location.href = 'admin-login.html';
      return false;
    }
    return true;
  }

  function showToast(message, type) {
    var container = document.getElementById('nayzoraToastContainer');
    if (!container) {
      container = document.createElement('div');
      container.id = 'nayzoraToastContainer';
      container.className = 'toast-container';
      document.body.appendChild(container);
    }
    var toast = document.createElement('div');
    toast.className = 'toast' + (type === 'error' ? ' error' : '');
    toast.innerHTML = '<span>' + esc(message) + '</span><button type="button" aria-label="Close" style="color:inherit;font-size:1.1rem">×</button>';
    toast.querySelector('button').addEventListener('click', function () { toast.remove(); });
    container.appendChild(toast);
    setTimeout(function () { if (toast.parentNode) toast.remove(); }, 3200);
  }

  function renderAdminShell(activeHref, pageTitle, actionHTML) {
    if (!requireAdminAuth()) return false;

    var sidebarMount = document.getElementById('adminSidebarMount');
    var topbarMount = document.getElementById('adminTopbarMount');
    var settings = Storage.getData(Storage.KEYS.SETTINGS, Storage.DEFAULTS.SETTINGS);

    var links = [
      { label: 'Dashboard', href: 'admin-dashboard.html' },
      { label: 'Products', href: 'admin-products.html' },
      { label: 'Add Product', href: 'admin-add-product.html' },
      { label: 'Categories', href: 'admin-categories.html' },
      { label: 'Orders', href: 'admin-orders.html' },
      { label: 'Customers', href: 'admin-customers.html' },
      { label: 'Coupons', href: 'admin-coupons.html' },
      { label: 'Inventory', href: 'admin-inventory.html' },
      { label: 'Reviews', href: 'admin-reviews.html' },
      { label: 'Reports', href: 'admin-reports.html' },
      { label: 'Website Content', href: 'admin-content.html' },
      { label: 'Settings', href: 'admin-settings.html' }
    ];

    if (sidebarMount) {
      sidebarMount.innerHTML =
        '<div class="admin-brand" style="display:flex;align-items:center;gap:12px">' +
          '<img src="' + esc(settings.logo || '/src/assets/images/nayzora_brand_logo_1796184485242.jpg') + '" alt="NAYZORA Logo" referrerpolicy="no-referrer" style="width:42px;height:42px;border-radius:8px;object-fit:cover;border:1px solid rgba(196,154,90,0.45);flex-shrink:0">' +
          '<div>' +
            '<a href="admin-dashboard.html">' + esc(settings.brandName || 'NAYZORA BEAUTY') + '</a>' +
            '<span>Admin Atelier</span>' +
          '</div>' +
        '</div>' +
        '<nav class="admin-nav" aria-label="Admin navigation">' +
          links.map(function (item) {
            return '<a href="' + item.href + '"' + (item.href === activeHref ? ' class="active"' : '') + '>' + item.label + '</a>';
          }).join('') +
        '</nav>' +
        '<div class="admin-sidebar-footer">' +
          '<a href="index.html" style="padding:9px 14px;font-size:0.84rem;color:var(--gold)">View Live Storefront →</a>' +
          '<button type="button" id="adminLogoutBtn" style="padding:9px 14px;font-size:0.84rem;color:#F0B5B0;text-align:left">Logout</button>' +
        '</div>';

      document.getElementById('adminLogoutBtn').addEventListener('click', logoutAdmin);
    }

    if (topbarMount) {
      topbarMount.innerHTML =
        '<div class="admin-topbar-left">' +
          '<button type="button" class="admin-menu-btn" id="adminSidebarToggle" aria-label="Toggle admin sidebar">☰</button>' +
          '<h1>' + esc(pageTitle) + '</h1>' +
        '</div>' +
        '<div class="admin-topbar-right">' +
          (actionHTML || '') +
          '<a href="index.html" class="btn btn-outline btn-sm">Storefront</a>' +
        '</div>';

      var toggleBtn = document.getElementById('adminSidebarToggle');
      if (toggleBtn && sidebarMount) {
        toggleBtn.addEventListener('click', function () {
          sidebarMount.classList.toggle('open');
        });
      }
    }

    return true;
  }

  function initAdminLoginPage() {
    var form = document.getElementById('adminLoginForm');
    if (!form) return;

    if (getAdminSession()) {
      window.location.href = 'admin-dashboard.html';
      return;
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var email = document.getElementById('adminEmail').value;
      var pass = document.getElementById('adminPassword').value;
      var remember = document.getElementById('adminRemember').checked;
      var fb = document.getElementById('adminLoginFeedback');

      if (loginAdmin(email, pass, remember)) {
        fb.className = 'form-feedback success';
        fb.textContent = 'Signed in. Opening dashboard...';
        setTimeout(function () { window.location.href = 'admin-dashboard.html'; }, 350);
      } else {
        fb.className = 'form-feedback error';
        fb.textContent = 'Invalid admin credentials. Use admin@nayzora.com and admin123.';
      }
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    if (document.body.getAttribute('data-admin-page') === 'login') {
      initAdminLoginPage();
    }
  });

  window.NayzoraAdmin = {
    esc: esc,
    formatMoney: formatMoney,
    handleImgError: handleImgError,
    getAdminSession: getAdminSession,
    loginAdmin: loginAdmin,
    logoutAdmin: logoutAdmin,
    requireAdminAuth: requireAdminAuth,
    showToast: showToast,
    renderAdminShell: renderAdminShell
  };
})(window, document);
