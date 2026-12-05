/**
 * NAYZORA BEAUTY — Admin Website Content Management (Hero, Banners & Merchandising Flags)
 */
(function (window, document) {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    if (document.body.getAttribute('data-admin-page') !== 'content') return;
    var Admin = window.NayzoraAdmin;
    var Storage = window.NayzoraStorage;

    if (!Admin.renderAdminShell('admin-content.html', 'Website Content Management')) return;

    var content = Storage.getData(Storage.KEYS.CONTENT, Storage.DEFAULTS.CONTENT);
    document.getElementById('cntHeroKicker').value = content.heroKicker || '';
    document.getElementById('cntHeroHeading').value = content.heroHeading || '';
    document.getElementById('cntHeroDesc').value = content.heroDescription || '';
    document.getElementById('cntHeroImage').value = content.heroImage || '';
    document.getElementById('cntPromoKicker').value = content.promoKicker || '';
    document.getElementById('cntPromoHeading').value = content.promoHeading || '';
    document.getElementById('cntPromoText').value = content.promoText || '';

    document.getElementById('adminContentForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var next = {
        heroKicker: document.getElementById('cntHeroKicker').value.trim(),
        heroHeading: document.getElementById('cntHeroHeading').value.trim() || 'Discover Your Beauty Ritual',
        heroDescription: document.getElementById('cntHeroDesc').value.trim(),
        heroImage: document.getElementById('cntHeroImage').value.trim() || '/src/assets/images/skincare_serum_photo_1796184487761.jpg',
        promoKicker: document.getElementById('cntPromoKicker').value.trim(),
        promoHeading: document.getElementById('cntPromoHeading').value.trim(),
        promoText: document.getElementById('cntPromoText').value.trim(),
        promoCode: content.promoCode || 'NAYZORA20'
      };
      Storage.saveData(Storage.KEYS.CONTENT, next);
      Admin.showToast('Homepage hero & promotional content saved.');
    });

    // Merchandising quick-selector for Featured / Best Sellers / New Arrivals
    var merchBody = document.getElementById('merchandisingBody');
    function renderMerch() {
      var products = Storage.getData(Storage.KEYS.PRODUCTS, []);
      merchBody.innerHTML = products.map(function (p) {
        return (
          '<tr>' +
            '<td><strong>' + Admin.esc(p.name) + '</strong><div style="font-size:0.76rem;color:var(--espresso-muted)">' + Admin.esc(p.category) + '</div></td>' +
            '<td><input type="checkbox" data-merch="featured" data-id="' + Admin.esc(p.id) + '"' + (p.featured ? ' checked' : '') + ' aria-label="Featured ' + Admin.esc(p.name) + '"></td>' +
            '<td><input type="checkbox" data-merch="bestSeller" data-id="' + Admin.esc(p.id) + '"' + (p.bestSeller ? ' checked' : '') + ' aria-label="Best Seller ' + Admin.esc(p.name) + '"></td>' +
            '<td><input type="checkbox" data-merch="newArrival" data-id="' + Admin.esc(p.id) + '"' + (p.newArrival ? ' checked' : '') + ' aria-label="New Arrival ' + Admin.esc(p.name) + '"></td>' +
          '</tr>'
        );
      }).join('');
    }

    merchBody.addEventListener('change', function (e) {
      var cb = e.target.closest('[data-merch]');
      if (!cb) return;
      var pid = cb.getAttribute('data-id');
      var field = cb.getAttribute('data-merch');
      var products = Storage.getData(Storage.KEYS.PRODUCTS, []).map(function (p) {
        if (p.id === pid) p[field] = cb.checked;
        return p;
      });
      Storage.saveData(Storage.KEYS.PRODUCTS, products);
      Admin.showToast('Homepage section curation updated.');
    });

    renderMerch();
  });
})(window, document);
