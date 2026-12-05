/**
 * NAYZORA BEAUTY — Admin Store Settings Management
 */
(function (window, document) {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    if (document.body.getAttribute('data-admin-page') !== 'settings') return;
    var Admin = window.NayzoraAdmin;
    var Storage = window.NayzoraStorage;

    if (!Admin.renderAdminShell('admin-settings.html', 'Store Settings')) return;

    var s = Storage.getData(Storage.KEYS.SETTINGS, Storage.DEFAULTS.SETTINGS);
    document.getElementById('setBrandName').value = s.brandName || 'NAYZORA BEAUTY';
    document.getElementById('setTagline').value = s.tagline || 'Beauty That Feels Like You.';
    document.getElementById('setLogo').value = s.logo || '/src/assets/images/nayzora_brand_logo_1796184485242.jpg';
    document.getElementById('setEmail').value = s.contactEmail || '';
    document.getElementById('setPhone').value = s.phone || '';
    document.getElementById('setCurrency').value = s.currency || '₹';
    document.getElementById('setShippingCharge').value = s.shippingCharge !== undefined ? s.shippingCharge : 50;
    document.getElementById('setFreeThreshold').value = s.freeShippingThreshold !== undefined ? s.freeShippingThreshold : 999;
    document.getElementById('setAnnouncement').value = s.announcementBar || '';
    document.getElementById('setInstagram').value = s.instagram || '';
    document.getElementById('setFacebook').value = s.facebook || '';
    document.getElementById('setPinterest').value = s.pinterest || '';

    document.getElementById('adminSettingsForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var next = {
        brandName: document.getElementById('setBrandName').value.trim() || 'NAYZORA BEAUTY',
        tagline: document.getElementById('setTagline').value.trim() || 'Beauty That Feels Like You.',
        logo: document.getElementById('setLogo').value.trim() || '/src/assets/images/nayzora_brand_logo_1796184485242.jpg',
        contactEmail: document.getElementById('setEmail').value.trim(),
        phone: document.getElementById('setPhone').value.trim(),
        currency: document.getElementById('setCurrency').value.trim() || '₹',
        shippingCharge: Math.max(0, Number(document.getElementById('setShippingCharge').value) || 0),
        freeShippingThreshold: Math.max(0, Number(document.getElementById('setFreeThreshold').value) || 0),
        announcementBar: document.getElementById('setAnnouncement').value.trim(),
        instagram: document.getElementById('setInstagram').value.trim(),
        facebook: document.getElementById('setFacebook').value.trim(),
        pinterest: document.getElementById('setPinterest').value.trim()
      };
      Storage.saveData(Storage.KEYS.SETTINGS, next);
      Admin.showToast('Store settings saved and applied across storefront.');
    });
  });
})(window, document);
