/**
 * NAYZORA BEAUTY — Global Storefront Bootstrap, Header/Footer, Search, Animations & Homepage
 */
(function (window, document) {
  'use strict';

  var Storage = window.NayzoraStorage;
  var Logic = window.NayzoraLogic;

  function getSettings() {
    return Storage.getData(Storage.KEYS.SETTINGS, Storage.DEFAULTS.SETTINGS);
  }

  function getContent() {
    return Storage.getData(Storage.KEYS.CONTENT, Storage.DEFAULTS.CONTENT);
  }

  function esc(str) {
    return window.NayzoraProducts ? window.NayzoraProducts.escapeHtml(str) : String(str || '');
  }

  function handleImgError(imgEl) {
    if (!imgEl || imgEl.dataset.fallbackApplied) return;
    imgEl.dataset.fallbackApplied = 'true';
    imgEl.src = 'assets/images/products/placeholder.svg';
  }

  function showToast(message, type) {
    var container = document.getElementById('nayzoraToastContainer');
    if (!container) {
      container = document.createElement('div');
      container.id = 'nayzoraToastContainer';
      container.className = 'toast-container';
      container.setAttribute('aria-live', 'polite');
      document.body.appendChild(container);
    }
    var toast = document.createElement('div');
    toast.className = 'toast' + (type === 'error' ? ' error' : '');
    toast.innerHTML = '<span>' + esc(message) + '</span><button type="button" aria-label="Dismiss notification" style="color:inherit;font-size:1.1rem">×</button>';
    toast.querySelector('button').addEventListener('click', function () { toast.remove(); });
    container.appendChild(toast);
    setTimeout(function () {
      if (toast.parentNode) toast.remove();
    }, 3400);
  }

  function ensureBrandFavicon(logoUrl) {
    if (!logoUrl) return;
    var link = document.querySelector('link[rel="icon"]');
    if (!link) {
      link = document.createElement('link');
      link.rel = 'icon';
      document.head.appendChild(link);
    }
    link.type = 'image/jpeg';
    link.href = logoUrl;
  }

  function renderHeader() {
    var mount = document.getElementById('siteHeaderMount');
    if (!mount) return;
    var settings = getSettings();
    ensureBrandFavicon(settings.logo || 'src/assets/images/nayzora_brand_logo_1796184485242.jpg');
    var currentFile = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();

    var navItems = [
      { label: 'Home', href: 'index.html' },
      { label: 'Shop', href: 'shop.html' },
      { label: 'Skincare', href: 'skincare.html' },
      { label: 'Makeup', href: 'makeup.html' },
      { label: 'Haircare', href: 'haircare.html' },
      { label: 'Bath & Body', href: 'bath-body.html' },
      { label: 'Fragrance', href: 'fragrance.html' },
      { label: 'About Us', href: 'about.html' },
      { label: 'Contact', href: 'contact.html' }
    ];

    mount.innerHTML =
      '<div class="announcement-bar">' +
        '<span>' + esc(settings.announcementBar) + '</span>' +
        '<a href="shop.html">Shop Now</a>' +
      '</div>' +
      '<header class="site-header" id="siteHeader">' +
        '<div class="container header-main">' +
          '<div class="header-left">' +
            '<button type="button" class="icon-btn mobile-menu-toggle" id="mobileMenuOpenBtn" aria-label="Open navigation menu">' +
              '<svg viewBox="0 0 24 24"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>' +
            '</button>' +
            '<div class="header-search-wrap">' +
              '<form class="header-search-form" id="headerSearchForm" role="search">' +
                '<input type="search" id="headerSearchInput" class="header-search-input" placeholder="Search 100+ rituals..." autocomplete="off" aria-label="Search products">' +
                '<button type="button" id="headerSearchClear" class="header-search-clear" aria-label="Clear search">×</button>' +
              '</form>' +
              '<div class="search-suggestions" id="headerSearchSuggestions" role="listbox"></div>' +
            '</div>' +
          '</div>' +
          '<a href="index.html" class="brand-masthead">' +
            '<img class="brand-logo-mark" src="' + esc(settings.logo || 'src/assets/images/nayzora_brand_logo_1796184485242.jpg') + '" alt="' + esc(settings.brandName || 'NAYZORA BEAUTY') + ' Logo" referrerpolicy="no-referrer">' +
            '<span class="brand-masthead-text">' +
              '<span class="brand-wordmark">' + esc(settings.brandName || 'NAYZORA BEAUTY') + '</span>' +
              '<span class="brand-sublabel">Botanical Luxury Atelier</span>' +
            '</span>' +
          '</a>' +
          '<div class="header-actions">' +
            '<a href="account.html" class="icon-btn" id="headerAccountLink" aria-label="Customer Account">' +
              '<svg viewBox="0 0 24 24"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>' +
            '</a>' +
            '<a href="wishlist.html" class="icon-btn" aria-label="Wishlist">' +
              '<svg viewBox="0 0 24 24"><path d="M12 20.5s-7.5-4.6-9.5-9.1C1.1 8.3 2.9 5 6.3 5c2 0 3.5 1.1 4.4 2.4L12 9l1.3-1.6C14.2 6.1 15.7 5 17.7 5c3.4 0 5.2 3.3 3.8 6.4-2 4.5-9.5 9.1-9.5 9.1z"/></svg>' +
              '<span class="icon-badge empty" id="headerWishlistCount">0</span>' +
            '</a>' +
            '<a href="cart.html" class="icon-btn" aria-label="Shopping Bag">' +
              '<svg viewBox="0 0 24 24"><path d="M6 7h12l1.5 13h-15L6 7z"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/></svg>' +
              '<span class="icon-badge empty" id="headerCartCount">0</span>' +
            '</a>' +
          '</div>' +
        '</div>' +
        '<div class="header-nav-bar">' +
          '<nav class="container main-nav" aria-label="Main navigation">' +
            navItems.map(function (item) {
              var active = currentFile === item.href || (currentFile === '' && item.href === 'index.html');
              return '<a href="' + item.href + '"' + (active ? ' class="active"' : '') + '>' + item.label + '</a>';
            }).join('') +
          '</nav>' +
        '</div>' +
      '</header>' +
      '<div class="site-header-spacer" id="siteHeaderSpacer" aria-hidden="true"></div>' +
      '<div class="mobile-nav-drawer" id="mobileNavDrawer" aria-hidden="true">' +
        '<div class="mobile-nav-backdrop" id="mobileNavBackdrop"></div>' +
        '<div class="mobile-nav-panel">' +
          '<div class="mobile-nav-header">' +
            '<span style="display:inline-flex;align-items:center;gap:10px">' +
              '<img class="brand-logo-mark" style="width:32px;height:32px" src="' + esc(settings.logo || 'src/assets/images/nayzora_brand_logo_1796184485242.jpg') + '" alt="Logo" referrerpolicy="no-referrer">' +
              '<span class="brand-wordmark" style="font-size:1.05rem">' + esc(settings.brandName || 'NAYZORA BEAUTY') + '</span>' +
            '</span>' +
            '<button type="button" class="icon-btn" id="mobileMenuCloseBtn" aria-label="Close navigation menu">×</button>' +
          '</div>' +
          '<form id="mobileSearchForm" class="header-search-form">' +
            '<input type="search" id="mobileSearchInput" class="header-search-input" placeholder="Search skincare, makeup..." aria-label="Search products">' +
          '</form>' +
          '<div class="mobile-nav-links">' +
            navItems.map(function (item) { return '<a href="' + item.href + '">' + item.label + '</a>'; }).join('') +
          '</div>' +
          '<div class="mobile-nav-footer">' +
            '<a href="account.html" class="btn btn-outline btn-full">My Account</a>' +
            '<a href="my-orders.html" class="btn btn-primary btn-full">Track Orders</a>' +
          '</div>' +
        '</div>' +
      '</div>';

    // Mobile drawer handlers
    var drawer = document.getElementById('mobileNavDrawer');
    function openDrawer() {
      drawer.classList.add('open');
      drawer.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    }
    function closeDrawer() {
      drawer.classList.remove('open');
      drawer.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }
    document.getElementById('mobileMenuOpenBtn').addEventListener('click', openDrawer);
    document.getElementById('mobileMenuCloseBtn').addEventListener('click', closeDrawer);
    document.getElementById('mobileNavBackdrop').addEventListener('click', closeDrawer);

    // Live Search & Suggestions
    var searchForm = document.getElementById('headerSearchForm');
    var searchInput = document.getElementById('headerSearchInput');
    var searchClear = document.getElementById('headerSearchClear');
    var suggestionsBox = document.getElementById('headerSearchSuggestions');

    function updateSuggestions() {
      var q = searchInput.value.trim();
      searchClear.classList.toggle('visible', q.length > 0);
      if (!q) {
        suggestionsBox.classList.remove('open');
        suggestionsBox.innerHTML = '';
        return;
      }
      var products = window.NayzoraProducts.getAllProducts(false);
      var matches = Logic.filterAndSortProducts(products, { search: q }).slice(0, 5);
      if (matches.length === 0) {
        suggestionsBox.innerHTML = '<div class="search-empty">No rituals found for "' + esc(q) + '".</div>';
      } else {
        suggestionsBox.innerHTML = matches.map(function (p) {
          return (
            '<a class="search-suggestion-item" href="product-details.html?id=' + encodeURIComponent(p.id) + '">' +
              '<img src="' + esc(p.image) + '" alt="' + esc(p.name) + '" referrerpolicy="no-referrer" onerror="window.NayzoraApp.handleImgError(this)">' +
              '<div class="search-suggestion-meta">' +
                '<div class="search-suggestion-title">' + esc(p.name) + '</div>' +
                '<div class="search-suggestion-sub">' + esc(p.category) + ' · ' + window.NayzoraProducts.formatPrice(p.price) + '</div>' +
              '</div>' +
            '</a>'
          );
        }).join('') +
        '<a class="search-suggestion-item" href="shop.html?search=' + encodeURIComponent(q) + '" style="justify-content:center;font-size:0.82rem;font-weight:600;color:var(--gold-deep)">View all results for "' + esc(q) + '" →</a>';
      }
      suggestionsBox.classList.add('open');
    }

    searchInput.addEventListener('input', updateSuggestions);
    searchClear.addEventListener('click', function () {
      searchInput.value = '';
      updateSuggestions();
      searchInput.focus();
    });
    searchForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var q = searchInput.value.trim();
      if (q) window.location.href = 'shop.html?search=' + encodeURIComponent(q);
    });
    document.getElementById('mobileSearchForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var q = document.getElementById('mobileSearchInput').value.trim();
      if (q) window.location.href = 'shop.html?search=' + encodeURIComponent(q);
    });
    document.addEventListener('click', function (e) {
      if (!e.target.closest('.header-search-wrap')) {
        suggestionsBox.classList.remove('open');
      }
    });

    // Cross-browser reliable sticky navbar at top: 10px
    var announcementBar = mount.querySelector('.announcement-bar');
    var header = document.getElementById('siteHeader');
    var spacer = document.getElementById('siteHeaderSpacer');

    function syncStickyHeader() {
      if (!header) return;
      var barHeight = announcementBar ? announcementBar.offsetHeight : 0;
      var stickThreshold = Math.max(barHeight - 10, 0);
      var shouldStick = window.scrollY > stickThreshold;
      header.classList.toggle('scrolled', window.scrollY > 12);
      if (shouldStick) {
        if (spacer && !header.classList.contains('is-stuck')) {
          spacer.style.height = header.offsetHeight + 'px';
        }
        header.classList.add('is-stuck');
      } else {
        header.classList.remove('is-stuck');
        if (spacer) spacer.style.height = '0px';
      }
    }

    window.addEventListener('scroll', syncStickyHeader, { passive: true });
    window.addEventListener('resize', function () {
      if (header && spacer && header.classList.contains('is-stuck')) {
        spacer.style.height = header.offsetHeight + 'px';
      }
      syncStickyHeader();
    }, { passive: true });
    syncStickyHeader();
  }

  function renderFooter() {
    var mount = document.getElementById('siteFooterMount');
    if (!mount) return;
    var settings = getSettings();

    mount.innerHTML =
      '<footer class="site-footer">' +
        '<div class="container">' +
          '<div class="footer-grid">' +
            '<div>' +
              '<a href="index.html" class="footer-brand-lockup">' +
                '<img class="brand-logo-mark footer-logo-mark" src="' + esc(settings.logo || 'src/assets/images/nayzora_brand_logo_1796184485242.jpg') + '" alt="' + esc(settings.brandName || 'NAYZORA BEAUTY') + ' Logo" referrerpolicy="no-referrer">' +
                '<span class="footer-brand">' + esc(settings.brandName || 'NAYZORA BEAUTY') + '</span>' +
              '</a>' +
              '<p class="footer-tagline">' + esc(settings.tagline || 'Beauty That Feels Like You.') + ' Thoughtfully formulated skincare, velvet cosmetics, and fine botanical fragrances.</p>' +
              '<p style="font-size:0.82rem;color:rgba(250,247,242,0.68)">' + esc(settings.contactEmail) + '<br>' + esc(settings.phone) + '</p>' +
            '</div>' +
            '<div class="footer-col">' +
              '<h4>Shop</h4>' +
              '<ul class="footer-links">' +
                '<li><a href="shop.html">Shop All</a></li>' +
                '<li><a href="skincare.html">Skincare</a></li>' +
                '<li><a href="makeup.html">Makeup</a></li>' +
                '<li><a href="haircare.html">Haircare</a></li>' +
                '<li><a href="bath-body.html">Bath &amp; Body</a></li>' +
                '<li><a href="fragrance.html">Fragrance</a></li>' +
              '</ul>' +
            '</div>' +
            '<div class="footer-col">' +
              '<h4>Customer Service</h4>' +
              '<ul class="footer-links">' +
                '<li><a href="contact.html">Contact</a></li>' +
                '<li><a href="faq.html">FAQ</a></li>' +
                '<li><a href="return-policy.html">Shipping &amp; Returns</a></li>' +
                '<li><a href="my-orders.html#orderStatusLookup">Track Order Status</a></li>' +
                '<li><a href="my-orders.html">My Orders</a></li>' +
                '<li><a href="account.html">My Account</a></li>' +
              '</ul>' +
            '</div>' +
            '<div class="footer-col">' +
              '<h4>About &amp; Social</h4>' +
              '<ul class="footer-links">' +
                '<li><a href="about.html">About Us</a></li>' +
                '<li><a href="privacy.html">Privacy Policy</a></li>' +
                '<li><a href="terms.html">Terms &amp; Conditions</a></li>' +
                '<li><a href="' + esc(settings.instagram || '#') + '" target="_blank" rel="noopener noreferrer">Instagram</a></li>' +
                '<li><a href="' + esc(settings.facebook || '#') + '" target="_blank" rel="noopener noreferrer">Facebook</a></li>' +
                '<li><a href="' + esc(settings.pinterest || '#') + '" target="_blank" rel="noopener noreferrer">Pinterest</a></li>' +
              '</ul>' +
            '</div>' +
            '<div class="footer-col">' +
              '<h4>Newsletter</h4>' +
              '<p style="font-size:0.84rem;color:rgba(250,247,242,0.72);margin-bottom:14px">Join for early access to ritual launches and private offers.</p>' +
              '<form class="footer-newsletter-form" id="footerNewsletterForm" novalidate>' +
                '<input type="email" id="footerNewsletterEmail" placeholder="Enter your email" aria-label="Email address for newsletter" required>' +
                '<button type="submit" class="btn btn-gold btn-sm">Subscribe</button>' +
                '<span id="footerNewsletterFeedback" style="font-size:0.8rem;min-height:18px;color:var(--gold)"></span>' +
              '</form>' +
            '</div>' +
          '</div>' +
          '<div class="footer-bottom">' +
            '<span>© ' + new Date().getFullYear() + ' ' + esc(settings.brandName || 'NAYZORA BEAUTY') + '. All rights reserved.</span>' +
            '<div style="display:flex;gap:18px">' +
              '<a href="privacy.html">Privacy</a>' +
              '<a href="terms.html">Terms</a>' +
              '<a href="admin-login.html">Admin Portal</a>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</footer>' +
      '<div class="modal-overlay" id="nayzoraQuickViewModal" role="dialog" aria-modal="true" aria-label="Product Quick View" aria-hidden="true" data-quick-view-open="false">' +
        '<div class="modal-dialog quick-view-dialog">' +
          '<button type="button" class="modal-close" id="quickViewCloseBtn" aria-label="Close quick view">×</button>' +
          '<div class="quick-view-body"></div>' +
        '</div>' +
      '</div>';

    var footerForm = document.getElementById('footerNewsletterForm');
    if (footerForm) {
      footerForm.addEventListener('submit', function (e) {
        e.preventDefault();
        handleNewsletterSubmit(
          document.getElementById('footerNewsletterEmail'),
          document.getElementById('footerNewsletterFeedback')
        );
      });
    }

    var qvModal = document.getElementById('nayzoraQuickViewModal');
    var qvClose = document.getElementById('quickViewCloseBtn');
    var closeQv = function () {
      if (window.NayzoraQuickView) window.NayzoraQuickView.close();
      else if (window.NayzoraProducts) window.NayzoraProducts.closeQuickView();
    };
    if (qvClose) qvClose.addEventListener('click', closeQv);
    if (qvModal) {
      qvModal.addEventListener('click', function (e) {
        if (e.target === qvModal) closeQv();
      });
    }
  }

  function handleNewsletterSubmit(inputEl, feedbackEl) {
    var email = (inputEl.value || '').trim().toLowerCase();
    if (!Logic.validateEmail(email)) {
      feedbackEl.style.color = '#E8A5A0';
      feedbackEl.textContent = 'Please enter a valid email address.';
      return;
    }
    var list = Storage.getData(Storage.KEYS.NEWSLETTER, []);
    if (list.indexOf(email) === -1) {
      list.push(email);
      Storage.saveData(Storage.KEYS.NEWSLETTER, list);
    }
    inputEl.value = '';
    feedbackEl.style.color = '#84C6A0';
    feedbackEl.textContent = 'Thank you for joining the NAYZORA BEAUTY circle.';
    showToast('Subscribed to NAYZORA BEAUTY newsletter!');
  }

  function updateHeaderCounts() {
    var cartBadge = document.getElementById('headerCartCount');
    if (cartBadge && window.NayzoraCart) {
      var count = window.NayzoraCart.getCartCount();
      cartBadge.textContent = count;
      cartBadge.classList.toggle('empty', count === 0);
    }
    var wishBadge = document.getElementById('headerWishlistCount');
    if (wishBadge && window.NayzoraWishlist) {
      var wCount = window.NayzoraWishlist.getWishlist().length;
      wishBadge.textContent = wCount;
      wishBadge.classList.toggle('empty', wCount === 0);
    }
  }

  function bindGlobalProductActions() {
    document.addEventListener('click', function (e) {
      var addBtn = e.target.closest('[data-add-cart]');
      if (addBtn) {
        var pid = addBtn.getAttribute('data-add-cart');
        window.NayzoraCart.addToCart(pid, 1);
        return;
      }
      var wishBtn = e.target.closest('[data-wishlist-toggle]');
      if (wishBtn) {
        var wid = wishBtn.getAttribute('data-wishlist-toggle');
        window.NayzoraWishlist.toggleWishlist(wid);
        return;
      }
      var qvBtn = e.target.closest('[data-quick-view]');
      if (qvBtn) {
        e.preventDefault();
        var qvId = qvBtn.getAttribute('data-quick-view');
        if (window.NayzoraQuickView) {
          window.NayzoraQuickView.open(qvId);
        } else if (window.NayzoraProducts) {
          window.NayzoraProducts.openQuickView(qvId);
        }
        return;
      }
      var addProdTrigger = e.target.closest('[data-open-add-product]');
      if (addProdTrigger) {
        e.preventDefault();
        if (window.NayzoraProducts && window.NayzoraProducts.openAddProductModal) {
          window.NayzoraProducts.openAddProductModal({
            category: addProdTrigger.getAttribute('data-default-category') || undefined,
            wbCategory: addProdTrigger.getAttribute('data-default-wb-category') || undefined
          });
        }
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        if (window.NayzoraQuickView) {
          window.NayzoraQuickView.close();
        } else if (window.NayzoraProducts) {
          window.NayzoraProducts.closeQuickView();
        }
        if (window.NayzoraProducts && window.NayzoraProducts.closeAddProductModal) {
          window.NayzoraProducts.closeAddProductModal();
        }
      }
    });
  }

  function initSectionHeaderReveals(root) {
    var scope = root || document;
    var headers = scope.querySelectorAll('.section-header, .wb-header');
    if (!headers.length) return;

    var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion || !('IntersectionObserver' in window)) {
      headers.forEach(function (h) {
        h.classList.add('sh-reveal', 'sh-revealed');
      });
      return;
    }

    var headerObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('sh-revealed');
          headerObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.2,
      rootMargin: '0px 0px -56px 0px'
    });

    headers.forEach(function (header) {
      if (header.classList.contains('sh-revealed')) return;
      header.classList.add('sh-reveal');
      headerObserver.observe(header);
    });
  }

  function initHeroScrollParallax() {
    var heroSection = document.querySelector('.hero-section');
    var film = document.getElementById('heroProductFilm');
    var trustStrip = document.getElementById('heroTrustStrip');
    if (!heroSection || (!film && !trustStrip)) return;

    var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) {
      if (film) film.classList.add('is-in-view', 'is-parallax-ready');
      if (trustStrip) trustStrip.classList.add('is-trust-visible');
      return;
    }

    function markFilmInView() {
      if (!film || film.classList.contains('is-in-view')) return;
      film.classList.add('is-in-view');
      window.setTimeout(function () {
        if (film) film.classList.add('is-parallax-ready');
      }, 820);
    }

    function markTrustVisible() {
      if (!trustStrip || trustStrip.classList.contains('is-trust-visible')) return;
      trustStrip.classList.add('is-trust-visible');
    }

    function ensureAboveFoldVisible() {
      var vh = window.innerHeight || document.documentElement.clientHeight || 900;
      if (film && film.getBoundingClientRect().top < vh * 1.15) markFilmInView();
      if (trustStrip && trustStrip.getBoundingClientRect().top < vh * 1.15) markTrustVisible();
    }

    if (!('IntersectionObserver' in window)) {
      markFilmInView();
      markTrustVisible();
    } else {
      ensureAboveFoldVisible();
      var heroRevealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          if (entry.target === film) markFilmInView();
          if (entry.target === trustStrip) markTrustVisible();
          heroRevealObserver.unobserve(entry.target);
        });
      }, {
        threshold: 0.01,
        rootMargin: '0px 0px 0px 0px'
      });

      if (film && !film.classList.contains('is-in-view')) heroRevealObserver.observe(film);
      if (trustStrip && !trustStrip.classList.contains('is-trust-visible')) heroRevealObserver.observe(trustStrip);
      window.setTimeout(function () {
        markFilmInView();
        markTrustVisible();
      }, 450);
    }

    var ticking = false;
    function applyParallaxFrame() {
      ticking = false;
      var scrollY = window.scrollY || window.pageYOffset || 0;
      var heroHeight = heroSection.offsetHeight || 720;
      var offsets = Logic && Logic.computeHeroParallaxOffsets
        ? Logic.computeHeroParallaxOffsets(scrollY, heroHeight)
        : {
            filmY: Math.min(scrollY * 0.02, 12.5),
            videoY: Math.max(scrollY * -0.008, -5),
            videoScale: 1 + Math.min(scrollY / heroHeight, 1) * 0.08,
            chipsY: Math.min(scrollY * 0.004, 2.5),
            trustY: Math.min(scrollY * 0.02, 15),
            heroImgY: Math.min(scrollY * 0.04, 26),
            heroImgScale: 1.05 + Math.min(scrollY / heroHeight, 1) * 0.06,
            filmOpacity: 1
          };

      heroSection.style.setProperty('--film-parallax-y', offsets.filmY + 'px');
      heroSection.style.setProperty('--film-video-y', offsets.videoY + 'px');
      heroSection.style.setProperty('--film-video-scale', String(offsets.videoScale));
      heroSection.style.setProperty('--film-chips-y', offsets.chipsY + 'px');
      heroSection.style.setProperty('--trust-parallax-y', offsets.trustY + 'px');
      heroSection.style.setProperty('--hero-img-y', offsets.heroImgY + 'px');
      heroSection.style.setProperty('--hero-img-scale', String(offsets.heroImgScale));
      heroSection.style.setProperty('--film-opacity', String(offsets.filmOpacity));
    }

    function onScrollOrResize() {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(applyParallaxFrame);
      }
    }

    applyParallaxFrame();
    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });
  }

  function initScrollAnimations() {
    var els = document.querySelectorAll('.reveal');
    if (els.length) {
      if (!('IntersectionObserver' in window)) {
        els.forEach(function (el) { el.classList.add('is-visible'); });
      } else {
        var observer = new IntersectionObserver(function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        }, { threshold: 0.06 });
        els.forEach(function (el) { observer.observe(el); });
      }
    }

    initHeroScrollParallax();
    initSectionHeaderReveals(document);
  }

  function initHeroShowcaseFilm() {
    var video = document.getElementById('heroShowcaseVideo');
    if (!video) return;

    var stage = video.closest('.hero-film-stage');
    var playBtn = document.getElementById('heroFilmPlayBtn');
    var progressFill = document.getElementById('heroFilmProgressFill');
    var chips = document.querySelectorAll('.hero-film-chip[data-film-seek]');

    var sourceEls = Array.prototype.slice.call(video.querySelectorAll('source'));
    var sourceUrls = sourceEls
      .map(function (el) { return el.getAttribute('src'); })
      .filter(Boolean);
    var activeSourceIndex = 0;
    var hardSourceError = false;
    var autoplayBlocked = false;
    var playInFlight = false;
    var pendingSeek = null;
    var watchdogTimer = null;

    var fallbackTimer = null;
    var fallbackTime = 2.5;
    var fallbackDuration = 64.38;
    var usingFallback = false;

    video.muted = true;
    video.defaultMuted = true;
    video.loop = true;
    video.autoplay = true;
    video.playsInline = true;
    video.controls = false;

    var fallbackSlides = [
      { img: 'src/assets/images/nz_caviar_peptide_cream_1797832897118.jpg', kicker: 'SKINCARE ELIXIRS', title: 'Emerald Camellia & Copper Peptide Reserve Cream', start: 2.5 },
      { img: 'src/assets/images/nz_saffron_eye_serum_1797834169034.jpg', kicker: 'SKINCARE ELIXIRS', title: 'Kashmiri Saffron & Gold Peptide Eye Serum', start: 5.1 },
      { img: 'src/assets/images/skincare_serum_photo_1796184487761.jpg', kicker: 'SKINCARE ELIXIRS', title: '24K Botanical Radiance Serum', start: 7.7 },
      { img: 'src/assets/images/skincare_cleanser_pump_1796442172779.jpg', kicker: 'SKINCARE ELIXIRS', title: 'Gentle Purifying Foam Cleanser', start: 10.3 },
      { img: 'src/assets/images/skincare_moisturizer_jar_1796442174367.jpg', kicker: 'SKINCARE ELIXIRS', title: 'Velvet Ceramide Barrier Cream', start: 12.9 },
      { img: 'src/assets/images/skincare_korean_set_1796442175234.jpg', kicker: 'KOREAN & GIFT SETS', title: 'Seoul Glass-Skin Atelier Set', start: 15.38 },
      { img: 'src/assets/images/women_luxury_giftset_1796414838756.jpg', kicker: 'KOREAN & GIFT SETS', title: 'Imperial Gold Botanical Coffret', start: 18.0 },
      { img: 'src/assets/images/wb_coffret_parfum_set_1797832898544.jpg', kicker: 'KOREAN & GIFT SETS', title: 'L’Atelier Mini Parfum Discovery Coffret', start: 20.6 },
      { img: 'src/assets/images/nz_velvet_lip_elixir_1797832952197.jpg', kicker: 'VELVET MAKEUP', title: 'Velour Rosewood Plumping Peptide Lip Elixir', start: 23.21 },
      { img: 'src/assets/images/nz_silk_cushion_compact_1797834167787.jpg', kicker: 'VELVET MAKEUP', title: 'Porcelain Veil SPF 40 Radiant Cushion Compact', start: 26.5 },
      { img: 'src/assets/images/makeup_lipstick_photo_1796184487870.jpg', kicker: 'VELVET MAKEUP', title: 'Silk Matte Atelier Lipstick', start: 29.8 },
      { img: 'src/assets/images/makeup_blush_compact_1796442178828.jpg', kicker: 'VELVET MAKEUP', title: 'Rosewood Velvet Cheek Compact', start: 33.1 },
      { img: 'src/assets/images/women_eye_makeup_1796414836004.jpg', kicker: 'VELVET MAKEUP', title: 'Gilded Horizon Eye Couture', start: 36.4 },
      { img: 'src/assets/images/makeup_sponges_brushes_1796530069509.jpg', kicker: 'TOOLS & VANITIES', title: 'Artisan Taklon Brush & Puff Set', start: 39.88 },
      { img: 'src/assets/images/wb_rose_quartz_roller_1797832897850.jpg', kicker: 'TOOLS & VANITIES', title: 'Rose Quartz Sculpting Ritual Tools', start: 41.6 },
      { img: 'src/assets/images/makeup_vanity_case_1796443492417.jpg', kicker: 'TOOLS & VANITIES', title: 'Atelier Structured Vanity Case', start: 43.4 },
      { img: 'src/assets/images/nz_iris_violet_parfum_1797834169584.jpg', kicker: 'HAIR · BODY · PARFUM', title: 'Iris Velours & White Tea Extrait de Parfum', start: 45.21 },
      { img: 'src/assets/images/nz_damask_saffron_extrait_1797832953960.jpg', kicker: 'HAIR · BODY · PARFUM', title: 'Safran Rubis & Damask Rose Extrait de Parfum', start: 48.5 },
      { img: 'src/assets/images/nz_camellia_hair_mist_1797834167786.jpg', kicker: 'HAIR · BODY · PARFUM', title: 'White Camellia & Silk Keratin Hair Perfume Mist', start: 51.8 },
      { img: 'src/assets/images/nz_neroli_bath_oil_1797832953136.jpg', kicker: 'HAIR · BODY · PARFUM', title: 'Amber Neroli & Orange Blossom Bath & Body Oil', start: 55.1 },
      { img: 'src/assets/images/fragrance_parfum_photo_1796184492773.jpg', kicker: 'HAIR · BODY · PARFUM', title: 'Ambre Doré Signature Eau de Parfum', start: 58.4 }
    ];

    function setPlayButtonVisible(visible) {
      if (!playBtn) return;
      playBtn.hidden = !visible;
    }

    function clearWatchdog() {
      if (watchdogTimer) {
        window.clearTimeout(watchdogTimer);
        watchdogTimer = null;
      }
    }

    function decideAction(hasErr, timedOut) {
      var state = {
        readyState: video.readyState,
        networkState: video.networkState,
        hasError: hasErr,
        paused: video.paused,
        autoplayBlocked: autoplayBlocked,
        timedOut: timedOut,
        triedAllSources: activeSourceIndex >= sourceUrls.length - 1
      };
      if (Logic && Logic.resolveHeroFilmAction) {
        return Logic.resolveHeroFilmAction(state);
      }
      if (hasErr || state.networkState === 3) {
        return state.triedAllSources ? 'fallback-reel' : 'retry-alt-source';
      }
      if (state.readyState >= 2) {
        return (state.autoplayBlocked && state.paused) ? 'show-play-button' : 'play';
      }
      if (timedOut) {
        return state.triedAllSources ? 'fallback-reel' : 'retry-alt-source';
      }
      return 'wait';
    }

    function scheduleWatchdog() {
      clearWatchdog();
      watchdogTimer = window.setTimeout(function () {
        if (usingFallback) return;
        var action = decideAction(Boolean(video.error), true);
        handleFilmAction(action);
      }, 2600);
    }

    function applyPendingSeek() {
      if (pendingSeek === null || video.readyState < 1) return;
      var target = pendingSeek;
      pendingSeek = null;
      try {
        video.currentTime = target;
      } catch (e) {
        // Ignore seek errors on streams without random access
      }
    }

    function startPlayback(fromUserGesture) {
      if (usingFallback) return;
      if (playInFlight && !fromUserGesture) return;
      if (autoplayBlocked && !fromUserGesture) {
        setPlayButtonVisible(true);
        return;
      }
      video.muted = true;
      var playPromise;
      try {
        playPromise = video.play();
      } catch (e) {
        return;
      }
      if (playPromise && typeof playPromise.then === 'function') {
        playInFlight = true;
        playPromise
          .then(function () {
            playInFlight = false;
            autoplayBlocked = false;
            setPlayButtonVisible(false);
            clearWatchdog();
          })
          .catch(function (err) {
            playInFlight = false;
            var errName = err && err.name ? String(err.name) : '';
            if (errName === 'NotAllowedError') {
              autoplayBlocked = true;
              setPlayButtonVisible(true);
              clearWatchdog();
            } else if (errName === 'NotSupportedError') {
              handleFilmAction(decideAction(true, false));
            }
          });
      }
    }

    function tryAlternateSource() {
      var failingUrl = video.currentSrc || '';
      while (activeSourceIndex < sourceUrls.length - 1) {
        activeSourceIndex += 1;
        var candidate = sourceUrls[activeSourceIndex];
        if (!candidate) continue;
        if (failingUrl && failingUrl.indexOf(candidate) !== -1) continue;
        autoplayBlocked = false;
        setPlayButtonVisible(false);
        video.removeAttribute('data-film-error');
        video.removeAttribute('data-source-error');
        video.setAttribute('src', candidate);
        try {
          video.load();
        } catch (e) {
          activateFallbackReel(true);
          return;
        }
        scheduleWatchdog();
        startPlayback(false);
        return;
      }
      activateFallbackReel(true);
    }

    function handleFilmAction(action) {
      if (action === 'retry-alt-source') {
        tryAlternateSource();
      } else if (action === 'fallback-reel') {
        activateFallbackReel(true);
      } else if (action === 'show-play-button') {
        setPlayButtonVisible(true);
      } else if (action === 'play') {
        setPlayButtonVisible(false);
        startPlayback(false);
      }
    }

    function syncProgressAndChapter() {
      var cur = usingFallback ? fallbackTime : (video.currentTime || 0);
      var dur = (!usingFallback && video.duration && isFinite(video.duration)) ? video.duration : fallbackDuration;
      if (progressFill && dur > 0) {
        progressFill.style.width = Math.min(100, Math.max(0, (cur / dur) * 100)).toFixed(2) + '%';
      }
      if (Logic && Logic.getShowcaseChapterForTime) {
        var ch = Logic.getShowcaseChapterForTime(cur);
        chips.forEach(function (chip) {
          chip.classList.toggle('is-active', ch && chip.getAttribute('data-film-key') === ch.key);
        });
      }
    }

    function renderFallbackFrame() {
      if (!stage) return;
      var imgEl = stage.querySelector('.hero-film-fallback-img');
      var kickerEl = stage.querySelector('.hero-film-fallback-kicker');
      var titleEl = stage.querySelector('.hero-film-fallback-title');
      var countEl = stage.querySelector('.hero-film-fallback-count');
      var idx = 0;
      for (var i = 0; i < fallbackSlides.length; i++) {
        if (fallbackTime >= fallbackSlides[i].start) idx = i;
      }
      var slide = fallbackSlides[idx] || fallbackSlides[0];
      if (imgEl && imgEl.getAttribute('src') !== slide.img) {
        imgEl.setAttribute('src', slide.img);
        imgEl.setAttribute('alt', slide.title);
      }
      if (kickerEl) kickerEl.textContent = slide.kicker;
      if (titleEl) titleEl.textContent = slide.title;
      if (countEl) countEl.textContent = String(idx + 1).padStart(2, '0') + ' / ' + fallbackSlides.length;
      syncProgressAndChapter();
    }

    function deactivateFallbackReel() {
      if (!usingFallback || hardSourceError || !stage) return;
      usingFallback = false;
      stage.classList.remove('is-fallback');
      if (fallbackTimer) {
        window.clearInterval(fallbackTimer);
        fallbackTimer = null;
      }
      syncProgressAndChapter();
    }

    function activateFallbackReel(isHardError) {
      if (isHardError) hardSourceError = true;
      clearWatchdog();
      setPlayButtonVisible(false);
      if (usingFallback || !stage) return;
      usingFallback = true;
      stage.classList.add('is-fallback');
      var box = stage.querySelector('.hero-film-fallback');
      if (!box) {
        box = document.createElement('div');
        box.className = 'hero-film-fallback';
        box.innerHTML =
          '<img class="hero-film-fallback-img" src="" alt="" onerror="window.NayzoraApp.handleImgError(this)">' +
          '<div class="hero-film-fallback-caption">' +
            '<div><span class="hero-film-fallback-kicker"></span><div class="hero-film-fallback-title"></div></div>' +
            '<span class="hero-film-fallback-count"></span>' +
          '</div>';
        stage.insertBefore(box, stage.firstChild);
      }
      renderFallbackFrame();
      if (!fallbackTimer) {
        fallbackTimer = window.setInterval(function () {
          fallbackTime += 0.25;
          if (fallbackTime >= fallbackDuration) fallbackTime = 2.5;
          renderFallbackFrame();
        }, 250);
      }
    }

    chips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        var seekSec = parseFloat(chip.getAttribute('data-film-seek'));
        if (isNaN(seekSec)) return;
        if (usingFallback) {
          fallbackTime = seekSec;
          renderFallbackFrame();
          return;
        }
        if (video.readyState >= 1) {
          try {
            video.currentTime = seekSec;
          } catch (e) {
            pendingSeek = seekSec;
          }
        } else {
          pendingSeek = seekSec;
        }
        if (video.paused) startPlayback(true);
        syncProgressAndChapter();
      });
    });

    if (playBtn) {
      playBtn.addEventListener('click', function () {
        autoplayBlocked = false;
        setPlayButtonVisible(false);
        startPlayback(true);
      });
    }

    video.addEventListener('click', function () {
      if (usingFallback) return;
      if (video.paused) {
        autoplayBlocked = false;
        setPlayButtonVisible(false);
        startPlayback(true);
      }
    });

    video.addEventListener('timeupdate', syncProgressAndChapter);
    video.addEventListener('loadedmetadata', applyPendingSeek);
    video.addEventListener('loadeddata', function () {
      if (!hardSourceError) {
        clearWatchdog();
        applyPendingSeek();
        startPlayback(false);
      }
    });
    video.addEventListener('canplay', function () {
      if (!hardSourceError) {
        clearWatchdog();
        deactivateFallbackReel();
        applyPendingSeek();
        startPlayback(false);
      }
    });
    video.addEventListener('playing', function () {
      clearWatchdog();
      autoplayBlocked = false;
      setPlayButtonVisible(false);
      deactivateFallbackReel();
    });

    sourceEls.forEach(function (srcEl, idx) {
      srcEl.addEventListener('error', function () {
        if (idx === sourceEls.length - 1 && (video.error || video.networkState === 3 || video.readyState === 0)) {
          handleFilmAction(decideAction(true, false));
        } else if (idx === activeSourceIndex && video.networkState === 3) {
          handleFilmAction(decideAction(true, false));
        }
      });
    });

    video.addEventListener('error', function () {
      handleFilmAction(decideAction(true, false));
    });

    // Catch errors that already fired before DOMContentLoaded ran (ignore skipped source if alternate is healthy/loading)
    var earlyVideoError = video.dataset.filmError === 'true' || Boolean(video.error);
    var allSourcesErrored = sourceEls.length > 0 && sourceEls.every(function (el) { return el.dataset.filmError === 'true'; });
    var currentSrcHealthy = Boolean(video.currentSrc) && !earlyVideoError && video.networkState !== 3;
    if (allSourcesErrored || earlyVideoError || video.networkState === 3) {
      if (allSourcesErrored) {
        activateFallbackReel(true);
        return;
      }
      if (video.error || video.networkState === 3) {
        handleFilmAction(decideAction(true, false));
        return;
      }
    } else if (video.dataset.sourceError === 'true' && !currentSrcHealthy && video.readyState === 0) {
      handleFilmAction(decideAction(true, false));
      return;
    }

    scheduleWatchdog();
    startPlayback(false);
    syncProgressAndChapter();
  }

  function initHomePage() {
    var heroHeading = document.getElementById('heroHeading');
    if (!heroHeading) return;

    var content = getContent();
    var heroKicker = document.getElementById('heroKicker');
    var heroDesc = document.getElementById('heroDescription');
    var heroImg = document.getElementById('heroImage');
    var promoKicker = document.getElementById('promoKicker');
    var promoHeading = document.getElementById('promoHeading');
    var promoText = document.getElementById('promoText');

    if (heroKicker) heroKicker.textContent = content.heroKicker || 'Botanical Luxury Atelier';
    heroHeading.textContent = content.heroHeading || 'Discover Your Beauty Ritual';
    if (heroDesc) heroDesc.textContent = content.heroDescription;
    if (heroImg && content.heroImage) heroImg.src = content.heroImage;
    if (promoKicker) promoKicker.textContent = content.promoKicker;
    if (promoHeading) promoHeading.textContent = content.promoHeading;
    if (promoText) promoText.textContent = content.promoText;

    initHeroShowcaseFilm();

    function renderHomeCatalogSections() {
      var catGrid = document.getElementById('homeCategoriesGrid');
      var products = window.NayzoraProducts.getAllProducts(false);
      var categories = Storage.getData(Storage.KEYS.CATEGORIES, []).filter(function (c) { return c.status !== 'Inactive'; });
      if (catGrid) {
        catGrid.innerHTML = categories.map(function (cat) {
          var count = products.filter(function (p) { return p.category.toLowerCase() === cat.name.toLowerCase(); }).length;
          var pageHref = cat.page || ('shop.html?category=' + encodeURIComponent(cat.name));
          return (
            '<a class="category-card" href="' + esc(pageHref) + '">' +
              '<div class="category-card-media">' +
                '<img src="' + esc(cat.image) + '" alt="' + esc(cat.name) + '" loading="lazy" onerror="window.NayzoraApp.handleImgError(this)">' +
              '</div>' +
              '<div class="category-card-body">' +
                '<div class="category-card-title">' + esc(cat.name) + '</div>' +
                '<div class="category-card-count">' + count + ' essentials</div>' +
              '</div>' +
            '</a>'
          );
        }).join('');
      }

      var featured = products.filter(function (p) { return p.featured; }).slice(0, 8);
      var bestSellers = products.filter(function (p) { return p.bestSeller; }).slice(0, 8);
      var newArrivals = products.filter(function (p) { return p.newArrival; }).slice(0, 8);

      window.NayzoraProducts.renderProductGrid(document.getElementById('homeFeaturedGrid'), featured.length ? featured : products.slice(0, 4));
      window.NayzoraProducts.renderProductGrid(document.getElementById('homeBestSellersGrid'), bestSellers.length ? bestSellers : products.slice(4, 8));
      window.NayzoraProducts.renderProductGrid(document.getElementById('homeNewArrivalsGrid'), newArrivals.length ? newArrivals : products.slice(8, 12));
    }

    renderHomeCatalogSections();
    document.addEventListener('nayzora:products-updated', renderHomeCatalogSections);

    // Customer Reviews
    var products = window.NayzoraProducts.getAllProducts(false);
    var revGrid = document.getElementById('homeReviewsGrid');
    if (revGrid) {
      var reviews = Storage.getData(Storage.KEYS.REVIEWS, []).filter(function (r) { return r.status === 'Approved'; }).slice(0, 3);
      revGrid.innerHTML = reviews.map(function (r) {
        var prod = products.find(function (p) { return p.id === r.productId; });
        return (
          '<article class="review-card">' +
            '<div class="stars">' + window.NayzoraProducts.renderStars(r.rating) + '</div>' +
            '<p class="review-card-quote">“' + esc(r.comment) + '”</p>' +
            '<div class="review-card-author">' +
              '<strong>' + esc(r.author) + '</strong>' +
              '<span>Verified Buyer' + (prod ? ' · ' + esc(prod.name) : '') + '</span>' +
            '</div>' +
          '</article>'
        );
      }).join('');
    }

    // Homepage Newsletter
    var homeNewsForm = document.getElementById('homeNewsletterForm');
    if (homeNewsForm) {
      homeNewsForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var inputEl = document.getElementById('homeNewsletterEmail');
        var fbEl = document.getElementById('homeNewsletterFeedback');
        var email = (inputEl.value || '').trim().toLowerCase();
        if (!Logic.validateEmail(email)) {
          fbEl.className = 'form-feedback error';
          fbEl.textContent = 'Please enter a valid email address.';
          return;
        }
        var list = Storage.getData(Storage.KEYS.NEWSLETTER, []);
        if (list.indexOf(email) === -1) {
          list.push(email);
          Storage.saveData(Storage.KEYS.NEWSLETTER, list);
        }
        inputEl.value = '';
        fbEl.className = 'form-feedback success';
        fbEl.textContent = 'Welcome to NAYZORA BEAUTY. Use code WELCOME10 for 10% off your first ritual.';
        showToast('Newsletter subscription confirmed!');
      });
    }
  }

  function initFaqPage() {
    var items = document.querySelectorAll('.faq-item');
    if (!items.length) return;
    items.forEach(function (item) {
      var trigger = item.querySelector('.faq-trigger');
      var panel = item.querySelector('.faq-panel');
      if (!trigger || !panel) return;
      trigger.addEventListener('click', function () {
        var isOpen = item.classList.contains('open');
        items.forEach(function (other) {
          other.classList.remove('open');
          var op = other.querySelector('.faq-panel');
          var ot = other.querySelector('.faq-trigger');
          if (op) op.style.maxHeight = null;
          if (ot) ot.setAttribute('aria-expanded', 'false');
        });
        if (!isOpen) {
          item.classList.add('open');
          panel.style.maxHeight = panel.scrollHeight + 'px';
          trigger.setAttribute('aria-expanded', 'true');
        }
      });
    });
  }

  function initContactPage() {
    var form = document.getElementById('contactForm');
    if (!form) return;
    var settings = getSettings();
    var emailDisplay = document.getElementById('contactEmailDisplay');
    var phoneDisplay = document.getElementById('contactPhoneDisplay');
    if (emailDisplay) emailDisplay.textContent = settings.contactEmail;
    if (phoneDisplay) phoneDisplay.textContent = settings.phone;

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      document.querySelectorAll('.field-error').forEach(function (el) { el.textContent = ''; });
      var name = document.getElementById('contactName').value.trim();
      var email = document.getElementById('contactEmail').value.trim();
      var subject = document.getElementById('contactSubject').value.trim();
      var message = document.getElementById('contactMessage').value.trim();
      var fb = document.getElementById('contactFeedback');

      var ok = true;
      if (name.length < 2) { document.getElementById('errContactName').textContent = 'Please enter your name.'; ok = false; }
      if (!Logic.validateEmail(email)) { document.getElementById('errContactEmail').textContent = 'Please enter a valid email address.'; ok = false; }
      if (subject.length < 3) { document.getElementById('errContactSubject').textContent = 'Please provide a subject.'; ok = false; }
      if (message.length < 10) { document.getElementById('errContactMessage').textContent = 'Please enter a message (at least 10 characters).'; ok = false; }

      if (!ok) return;

      var msgs = Storage.getData(Storage.KEYS.MESSAGES, []);
      msgs.unshift({
        id: Storage.generateId('MSG'),
        name: name,
        email: email,
        subject: subject,
        message: message,
        createdAt: new Date().toISOString()
      });
      Storage.saveData(Storage.KEYS.MESSAGES, msgs);
      form.reset();
      fb.className = 'form-feedback success';
      fb.textContent = 'Thank you for reaching out. Our concierge team will respond within 24 hours.';
      showToast('Message sent to NAYZORA BEAUTY Concierge.');
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    renderHeader();
    renderFooter();
    updateHeaderCounts();
    bindGlobalProductActions();
    initHomePage();
    initFaqPage();
    initContactPage();

    var pageType = document.body.getAttribute('data-page');
    if (pageType === 'shop') window.NayzoraProducts.initShopPage(null);
    if (pageType === 'category') window.NayzoraProducts.initShopPage(document.body.getAttribute('data-category'));
    if (pageType === 'product-details') window.NayzoraProducts.initProductDetailsPage();
    if (pageType === 'cart') window.NayzoraCart.renderCartPage();
    if (pageType === 'wishlist') window.NayzoraWishlist.renderWishlistPage();
    if (pageType === 'checkout') window.NayzoraCheckout.initCheckoutPage();
    if (pageType === 'order-success') window.NayzoraOrders.renderOrderSuccessPage();
    if (pageType === 'my-orders') window.NayzoraOrders.renderMyOrdersPage();
    if (pageType === 'order-details') window.NayzoraOrders.renderOrderDetailsPage();
    if (window.NayzoraOrders && window.NayzoraOrders.initOrderStatusLookup) {
      if (document.getElementById('orderStatusLookupMount')) {
        window.NayzoraOrders.initOrderStatusLookup('orderStatusLookupMount', {
          idPrefix: 'ordersPageLookup'
        });
      }
      if (document.getElementById('homeOrderStatusLookup')) {
        window.NayzoraOrders.initOrderStatusLookup('homeOrderStatusLookup', {
          idPrefix: 'homeOrderLookup',
          compact: true,
          heading: 'Track Your Recent Purchase',
          subtitle: 'Enter your Order ID and email address to check real-time status and estimated delivery right here.'
        });
      }
    }
    if (pageType === 'signup') window.NayzoraAuth.initSignupPage();
    if (pageType === 'login') window.NayzoraAuth.initLoginPage();
    if (pageType === 'account') window.NayzoraAuth.initAccountPage();

    initScrollAnimations();
  });

  window.NayzoraApp = {
    showToast: showToast,
    updateHeaderCounts: updateHeaderCounts,
    handleImgError: handleImgError,
    observeSectionHeaders: initSectionHeaderReveals
  };
})(window, document);
