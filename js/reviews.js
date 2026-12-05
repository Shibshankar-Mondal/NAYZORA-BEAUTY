/**
 * NAYZORA BEAUTY — Customer Reviews Manager (LocalStorage)
 */
(function (window) {
  'use strict';

  var Storage = window.NayzoraStorage;

  function getAllReviews() {
    return Storage.getData(Storage.KEYS.REVIEWS, []);
  }

  function getProductReviews(productId) {
    return getAllReviews().filter(function (r) {
      return r.productId === productId && r.status === 'Approved';
    });
  }

  function submitReview(productId, payload) {
    var reviews = getAllReviews();
    var entry = {
      id: Storage.generateId('REV'),
      productId: productId,
      author: payload.author.trim(),
      rating: Math.max(1, Math.min(5, parseInt(payload.rating, 10) || 5)),
      title: payload.title.trim(),
      comment: payload.comment.trim(),
      status: 'Approved',
      createdAt: new Date().toISOString().slice(0, 10)
    };
    reviews.unshift(entry);
    Storage.saveData(Storage.KEYS.REVIEWS, reviews);

    // Update product rating & reviewCount cleanly
    var products = Storage.getData(Storage.KEYS.PRODUCTS, []);
    var prod = products.find(function (p) { return p.id === productId; });
    if (prod) {
      var prodReviews = reviews.filter(function (r) { return r.productId === productId && r.status === 'Approved'; });
      var avg = prodReviews.reduce(function (s, r) { return s + r.rating; }, 0) / prodReviews.length;
      prod.rating = Math.round(avg * 10) / 10;
      prod.reviewCount = Math.max((prod.reviewCount || 0) + 1, prodReviews.length);
      Storage.saveData(Storage.KEYS.PRODUCTS, products);
    }

    return entry;
  }

  function renderProductReviewsList(productId) {
    var listEl = document.getElementById('pdpReviewsList');
    if (!listEl) return;
    var reviews = getProductReviews(productId);
    var countBadge = document.getElementById('pdpReviewTabCount');
    if (countBadge) countBadge.textContent = reviews.length;

    if (reviews.length === 0) {
      listEl.innerHTML =
        '<div style="padding:24px 0;color:var(--espresso-soft)">' +
          '<p>Be the first to share your thoughts on this NAYZORA BEAUTY essential.</p>' +
        '</div>';
      return;
    }

    var esc = window.NayzoraProducts.escapeHtml;
    var stars = window.NayzoraProducts.renderStars;
    listEl.innerHTML = reviews.map(function (r) {
      return (
        '<article class="review-item">' +
          '<div class="review-item-head">' +
            '<strong>' + esc(r.author) + '</strong>' +
            '<span style="font-size:0.78rem;color:var(--espresso-muted)">' + esc(r.createdAt) + '</span>' +
          '</div>' +
          '<div class="stars" style="margin-bottom:6px">' + stars(r.rating) + '</div>' +
          '<div class="review-item-title">' + esc(r.title) + '</div>' +
          '<p style="color:var(--espresso-soft);font-size:0.92rem">' + esc(r.comment) + '</p>' +
        '</article>'
      );
    }).join('');
  }

  function initProductReviewWidget(productId) {
    renderProductReviewsList(productId);

    var form = document.getElementById('pdpReviewForm');
    if (!form) return;

    // Pre-fill author if customer is logged in
    var currentUser = window.NayzoraAuth ? window.NayzoraAuth.getCurrentUser() : null;
    if (currentUser && document.getElementById('reviewAuthor')) {
      document.getElementById('reviewAuthor').value = currentUser.name;
    }

    var picker = document.getElementById('reviewStarPicker');
    var ratingInput = document.getElementById('reviewRatingVal');
    if (picker && ratingInput) {
      picker.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-star]');
        if (!btn) return;
        var val = parseInt(btn.getAttribute('data-star'), 10);
        ratingInput.value = val;
        picker.querySelectorAll('[data-star]').forEach(function (s) {
          s.classList.toggle('selected', parseInt(s.getAttribute('data-star'), 10) <= val);
        });
      });
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var author = document.getElementById('reviewAuthor').value.trim();
      var title = document.getElementById('reviewTitle').value.trim();
      var comment = document.getElementById('reviewComment').value.trim();
      var rating = ratingInput ? ratingInput.value : 5;
      var fb = document.getElementById('reviewFormFeedback');

      if (!author || !title || !comment) {
        fb.className = 'form-feedback error';
        fb.textContent = 'Please complete your name, review title, and comment.';
        return;
      }

      submitReview(productId, { author: author, title: title, comment: comment, rating: rating });
      form.reset();
      if (currentUser) document.getElementById('reviewAuthor').value = currentUser.name;
      if (ratingInput) ratingInput.value = '5';
      if (picker) picker.querySelectorAll('[data-star]').forEach(function (s) { s.classList.add('selected'); });

      fb.className = 'form-feedback success';
      fb.textContent = 'Thank you! Your review has been published.';
      renderProductReviewsList(productId);
      if (window.NayzoraApp) window.NayzoraApp.showToast('Review submitted. Thank you!');
    });
  }

  window.NayzoraReviews = {
    getAllReviews: getAllReviews,
    getProductReviews: getProductReviews,
    submitReview: submitReview,
    initProductReviewWidget: initProductReviewWidget
  };
})(window);
