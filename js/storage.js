/**
 * NAYZORA BEAUTY — Storage & Demo Seed Manager
 * LocalStorage for persistent application data & SessionStorage for temporary session state.
 */
(function (window) {
  'use strict';

  var KEYS = {
    PRODUCTS: 'nayzora_products',
    CATEGORIES: 'nayzora_categories',
    USERS: 'nayzora_users',
    CART: 'nayzora_cart',
    WISHLIST: 'nayzora_wishlist',
    ORDERS: 'nayzora_orders',
    REVIEWS: 'nayzora_reviews',
    COUPONS: 'nayzora_coupons',
    ADMIN: 'nayzora_admin',
    SETTINGS: 'nayzora_settings',
    CONTENT: 'nayzora_content',
    SESSION: 'nayzora_session',
    NEWSLETTER: 'nayzora_newsletter',
    MESSAGES: 'nayzora_contact_messages',
    APPLIED_COUPON: 'nayzora_applied_coupon',
    COMPARE: 'nayzora_compare'
  };

  function getData(key, fallback) {
    try {
      var raw = window.localStorage.getItem(key);
      if (raw === null || raw === undefined) return fallback !== undefined ? fallback : null;
      return JSON.parse(raw);
    } catch (e) {
      return fallback !== undefined ? fallback : null;
    }
  }

  function saveData(key, value) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (e) {
      return false;
    }
  }

  function removeData(key) {
    try {
      window.localStorage.removeItem(key);
      return true;
    } catch (e) {
      return false;
    }
  }

  function getSessionData(key, fallback) {
    try {
      var raw = window.sessionStorage.getItem(key);
      if (raw === null || raw === undefined) return fallback !== undefined ? fallback : null;
      return JSON.parse(raw);
    } catch (e) {
      return fallback !== undefined ? fallback : null;
    }
  }

  function saveSessionData(key, value) {
    try {
      window.sessionStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (e) {
      return false;
    }
  }

  function removeSessionData(key) {
    try {
      window.sessionStorage.removeItem(key);
      return true;
    } catch (e) {
      return false;
    }
  }

  function generateId(prefix) {
    var pre = prefix || 'NZ';
    var stamp = Date.now().toString(36).toUpperCase().slice(-5);
    var rand = Math.floor(1000 + Math.random() * 9000);
    return pre + '-' + stamp + rand;
  }

  var DEFAULT_CATEGORIES = [
    {
      id: 'cat-skincare',
      name: 'Skincare',
      slug: 'skincare',
      page: 'skincare.html',
      image: 'assets/images/categories/skincare.svg',
      description: 'Botanical cleansers, barrier-first moisturizers, daily SPF, and clinical serums.',
      status: 'Active'
    },
    {
      id: 'cat-makeup',
      name: 'Makeup',
      slug: 'makeup',
      page: 'makeup.html',
      image: 'assets/images/categories/makeup.svg',
      description: 'Second-skin complexions, velvet lip shades, luminous blushes, and eye essentials.',
      status: 'Active'
    },
    {
      id: 'cat-haircare',
      name: 'Haircare',
      slug: 'haircare',
      page: 'haircare.html',
      image: 'assets/images/categories/haircare.svg',
      description: 'Silk-protein cleansers, nourishing hair elixirs, and restorative salon masks.',
      status: 'Active'
    },
    {
      id: 'cat-bath-body',
      name: 'Bath & Body',
      slug: 'bath-body',
      page: 'bath-body.html',
      image: 'assets/images/categories/bath-body.svg',
      description: 'Whipped shea body butters, botanical rose scrubs, and aromatic bath rituals.',
      status: 'Active'
    },
    {
      id: 'cat-fragrance',
      name: 'Fragrance',
      slug: 'fragrance',
      page: 'fragrance.html',
      image: 'assets/images/categories/fragrance.svg',
      description: 'Fine Eau de Parfum, intimate body mists, and artisanal discovery sets.',
      status: 'Active'
    }
  ];

  var DEFAULT_PRODUCTS = [
    // SKINCARE
    {
      id: 'NZP-101',
      sku: 'NZ-SK-101',
      name: 'Velvet Rose Gentle Cloud Cleanser',
      brand: 'NAYZORA Atelier',
      category: 'Skincare',
      subcategory: 'Cleanser',
      price: 749,
      originalPrice: 899,
      image: 'src/assets/images/skincare_cleanser_pump_1796442172779.jpg',
      gallery: ['src/assets/images/skincare_cleanser_pump_1796442172779.jpg'],
      rating: 4.8,
      reviewCount: 42,
      stock: 34,
      size: '150 ml',
      description: 'A pH-balanced botanical gel-to-milk cleanser infused with Damask rose hydrosol and oat amino acids that lifts impurities without stripping moisture.',
      ingredients: 'Rosa Damascena Flower Water, Glycerin, Sodium Cocoyl Oat Amino Acids, Panthenol (Pro-Vitamin B5), Centella Asiatica Extract, Allantoin.',
      benefits: ['Dissolves daily SPF and light makeup gently', 'Calms visible redness and strengthens skin barrier', 'Leaves skin supple with zero tight finish'],
      usage: 'Massage two pumps onto damp skin in upward circles for 40 seconds. Rinse with lukewarm water morning and evening.',
      keywords: ['cleanser', 'face wash', 'rose', 'gentle', 'sensitive'],
      status: 'Active',
      featured: true,
      bestSeller: true,
      newArrival: false,
      createdAt: '2026-08-12'
    },
    {
      id: 'NZP-102',
      sku: 'NZ-SK-102',
      name: 'Radiance 2% Hyaluronic & Saffron Elixir Serum',
      brand: 'NAYZORA Atelier',
      category: 'Skincare',
      subcategory: 'Serum',
      price: 1299,
      originalPrice: 1599,
      image: 'src/assets/images/skincare_serum_photo_1796184487761.jpg',
      gallery: ['src/assets/images/skincare_serum_photo_1796184487761.jpg'],
      rating: 4.9,
      reviewCount: 86,
      stock: 22,
      size: '30 ml',
      description: 'Multi-molecular hyaluronic acid blended with Kashmiri saffron and niacinamide to drench dehydrated skin in glass-like luminosity.',
      ingredients: 'Aqua, Sodium Hyaluronate, Hydrolyzed Hyaluronic Acid, Niacinamide 5%, Crocus Sativus (Saffron) Extract, Squalane, Ferulic Acid.',
      benefits: ['Delivers 72-hour multi-layer hydration', 'Visibly refines texture and boosts radiance', 'Featherlight absorption ideal under makeup'],
      usage: 'Press 3 to 4 drops gently onto slightly damp skin after cleansing and toning. Follow with moisturizer.',
      keywords: ['serum', 'hyaluronic', 'glow', 'saffron', 'brightening'],
      status: 'Active',
      featured: true,
      bestSeller: true,
      newArrival: false,
      createdAt: '2026-09-05'
    },
    {
      id: 'NZP-103',
      sku: 'NZ-SK-103',
      name: 'Silk Ceramide Barrier Whipped Moisturizer',
      brand: 'NAYZORA Atelier',
      category: 'Skincare',
      subcategory: 'Moisturizer',
      price: 1149,
      originalPrice: 1399,
      image: 'src/assets/images/skincare_moisturizer_jar_1796442174367.jpg',
      gallery: ['src/assets/images/skincare_moisturizer_jar_1796442174367.jpg'],
      rating: 4.8,
      reviewCount: 64,
      stock: 8,
      size: '50 ml',
      description: 'A cloud-soft daily cream powered by five bio-identical ceramides, squalane, and chamomile butter for resilient, velvet-smooth skin.',
      ingredients: 'Aqua, Squalane, Ceramide NP, Ceramide AP, Ceramide EOP, Butyrospermum Parkii Butter, Bisabolol, Tocopherol.',
      benefits: ['Restores compromised moisture barriers overnight', 'Plumps fine dehydration lines', 'Non-comedogenic satin finish'],
      usage: 'Warm a pearl-sized amount between fingertips and press across face and neck morning and night.',
      keywords: ['moisturizer', 'cream', 'ceramide', 'hydration', 'barrier'],
      status: 'Active',
      featured: true,
      bestSeller: false,
      newArrival: false,
      createdAt: '2026-08-22'
    },
    {
      id: 'NZP-104',
      sku: 'NZ-SK-104',
      name: 'Invisible Dew Silk Sunscreen SPF 50+ PA++++',
      brand: 'NAYZORA Sun',
      category: 'Skincare',
      subcategory: 'Sunscreen',
      price: 899,
      originalPrice: 1099,
      image: 'src/assets/images/skincare_sunscreen_tube_1796442175580.jpg',
      gallery: ['src/assets/images/skincare_sunscreen_tube_1796442175580.jpg'],
      rating: 4.9,
      reviewCount: 71,
      stock: 41,
      size: '50 ml',
      description: 'Zero white-cast, weightless serum-fluid sunscreen with broad-spectrum UVA/UVB filters and soothing cica extract.',
      ingredients: 'Aqua, Dibutyl Adipate, Diethylamino Hydroxybenzoyl Hexyl Benzoate, Ethylhexyl Triazone, Centella Asiatica, Green Tea Polyphenols.',
      benefits: ['Zero white cast on every skin tone', 'Sweat-resistant breathable dewy finish', 'Doubles seamlessly as a hydrating primer'],
      usage: 'Apply two finger-lengths evenly over face, ears, and neck 15 minutes before sun exposure. Reapply every 3 hours.',
      keywords: ['sunscreen', 'spf', 'uv protection', 'fluid', 'dew'],
      status: 'Active',
      featured: false,
      bestSeller: true,
      newArrival: false,
      createdAt: '2026-11-01'
    },

    // MAKEUP
    {
      id: 'NZP-201',
      sku: 'NZ-MK-201',
      name: 'Silk Veil Luminous Skin Tint Foundation',
      brand: 'NAYZORA Color',
      category: 'Makeup',
      subcategory: 'Foundation',
      price: 1499,
      originalPrice: 1799,
      image: 'src/assets/images/women_face_makeup_1796414833473.jpg',
      gallery: ['src/assets/images/women_face_makeup_1796414833473.jpg'],
      rating: 4.8,
      reviewCount: 59,
      stock: 28,
      size: '30 ml',
      description: 'Breathable medium-buildable liquid foundation infused with squalane and rosehip oil for an effortless lit-from-within satin glow.',
      ingredients: 'Aqua, Caprylic/Capric Triglyceride, Squalane, Silica, Titanium Dioxide, Rosa Canina Fruit Oil, Vitamin E.',
      benefits: ['16-hour breathable, crease-resistant wear', 'Blurs pores while letting natural skin shine through', 'Infused with 65% skincare serum base'],
      usage: 'Dot across center of face and buff outward using fingertips, damp sponge, or dense foundation brush.',
      keywords: ['foundation', 'base', 'luminous', 'complexion', 'makeup'],
      status: 'Active',
      featured: true,
      bestSeller: true,
      newArrival: false,
      createdAt: '2026-08-19'
    },
    {
      id: 'NZP-202',
      sku: 'NZ-MK-202',
      name: 'Cashmere Matte Velvet Lipstick — Dusty Rose',
      brand: 'NAYZORA Color',
      category: 'Makeup',
      subcategory: 'Lipstick',
      price: 899,
      originalPrice: 1099,
      image: 'src/assets/images/makeup_dusty_rose_lipstick_1797501691911.jpg',
      gallery: ['src/assets/images/makeup_dusty_rose_lipstick_1797501691911.jpg'],
      rating: 4.9,
      reviewCount: 94,
      stock: 46,
      size: '3.8 g',
      description: 'One-stroke soft-focus matte lipstick drenched in camellia seed oil and hyaluronic spheres for plush, weightless dusty-rose pigment.',
      ingredients: 'Dimethicone, Camellia Japonica Seed Oil, Shea Butter, Sodium Hyaluronate, Candelilla Wax, Mineral Pigments.',
      benefits: ['Rich, non-drying cashmere matte finish', 'Glides effortlessly without tugging or feathering', 'Encased in signature weighted champagne-gold tube'],
      usage: 'Swipe directly from the bullet or blot gently with fingertips for a diffused Parisian stain.',
      keywords: ['lipstick', 'matte', 'dusty rose', 'lips', 'velvet'],
      status: 'Active',
      featured: true,
      bestSeller: true,
      newArrival: false,
      createdAt: '2026-08-29'
    },
    {
      id: 'NZP-203',
      sku: 'NZ-MK-203',
      name: 'Petal Cloud Silky Cheek Blush — Nude Peony',
      brand: 'NAYZORA Color',
      category: 'Makeup',
      subcategory: 'Blush',
      price: 999,
      originalPrice: 1199,
      image: 'src/assets/images/makeup_blush_compact_1796442178828.jpg',
      gallery: ['src/assets/images/makeup_blush_compact_1796442178828.jpg'],
      rating: 4.8,
      reviewCount: 47,
      stock: 25,
      size: '6 g',
      description: 'Micro-milled, talc-free powder blush pressed with jojoba esters that melts seamlessly into skin for a sunlit, romantic flush.',
      ingredients: 'Mica, Synthetic Fluorphlogopite, Jojoba Esters, Squalane, Kaolin, Rose Petal Extract, Tocopherol.',
      benefits: ['Buildable watercolor veil with zero patchiness', 'Soft-focus luminous pearl finish', 'Refillable velvet-touch mirrored compact'],
      usage: 'Swirl a fluffy cheek brush over the pan and sweep across the apples of cheeks upward toward temples.',
      keywords: ['blush', 'cheek', 'compact', 'peony', 'powder'],
      status: 'Active',
      featured: false,
      bestSeller: false,
      newArrival: false,
      createdAt: '2026-11-04'
    },
    {
      id: 'NZP-206',
      sku: 'NZ-MK-206',
      name: 'Champagne Glass Peptide Lip Gloss',
      brand: 'NAYZORA Color',
      category: 'Makeup',
      subcategory: 'Lip Gloss',
      price: 699,
      originalPrice: 849,
      image: 'src/assets/images/women_lip_products_1796414835234.jpg',
      gallery: ['src/assets/images/women_lip_products_1796414835234.jpg'],
      rating: 4.8,
      reviewCount: 41,
      stock: 29,
      size: '6 ml',
      description: 'Non-sticky mirror-shine lip gloss infused with tri-peptides and sweet almond oil for fuller, sculpted champagne-rose lips.',
      ingredients: 'Hydrogenated Polyisobutene, Prunus Amygdalus Dulcis Oil, Palmitoyl Tripeptide-1, Shea Butter, Vitamin E.',
      benefits: ['Cushiony glass shine with zero stickiness', 'Visibly plumps and hydrates with wear', 'Wear solo or layered over matte lipstick'],
      usage: 'Glide over bare lips or dab at the center over lipstick for dimension.',
      keywords: ['lip gloss', 'peptide', 'shine', 'champagne', 'lips'],
      status: 'Active',
      featured: false,
      bestSeller: false,
      newArrival: false,
      createdAt: '2026-11-12'
    },

    // HAIRCARE
    {
      id: 'NZP-301',
      sku: 'NZ-HC-301',
      name: 'Botanical Argan & Silk Protein Shampoo',
      brand: 'NAYZORA Botanics',
      category: 'Haircare',
      subcategory: 'Shampoo',
      price: 899,
      originalPrice: 1099,
      image: 'src/assets/images/haircare_shampoo_set_1796442177064.jpg',
      gallery: ['src/assets/images/haircare_shampoo_set_1796442177064.jpg'],
      rating: 4.7,
      reviewCount: 44,
      stock: 36,
      size: '300 ml',
      description: 'Sulfate-free botanical cleanser crafted with Moroccan argan oil, rosemary hydrosol, and silk amino acids for weightless mirror shine.',
      ingredients: 'Aqua, Sodium Cocoyl Isethionate, Argania Spinosa Kernel Oil, Hydrolyzed Silk, Rosmarinus Officinalis Water, Panthenol.',
      benefits: ['Gently purifies scalp without stripping natural lipids', 'Protects color-treated and dry strands', 'Leaves hair airy, glossy, and subtly scented'],
      usage: 'Emulsify between wet palms, massage into scalp for 1 minute, and rinse thoroughly.',
      keywords: ['shampoo', 'argan', 'sulfate free', 'haircare', 'shine'],
      status: 'Active',
      featured: false,
      bestSeller: true,
      newArrival: false,
      createdAt: '2026-08-25'
    },
    {
      id: 'NZP-303',
      sku: 'NZ-HC-303',
      name: 'Golden Marula & Hibiscus Hair Elixir Oil',
      brand: 'NAYZORA Botanics',
      category: 'Haircare',
      subcategory: 'Hair Oil',
      price: 1199,
      originalPrice: 1449,
      image: 'src/assets/images/haircare_elixir_photo_1796184489600.jpg',
      gallery: ['src/assets/images/haircare_elixir_photo_1796184489600.jpg'],
      rating: 4.9,
      reviewCount: 68,
      stock: 19,
      size: '100 ml',
      description: 'Cold-pressed marula, hibiscus blossom, and cold-infused bhringraj elixir that nourishes scalp roots and polishes split ends.',
      ingredients: 'Sclerocarya Birrea (Marula) Oil, Sesamum Indicum Oil, Hibiscus Sabdariffa Extract, Argan Oil, Rosemary Essential Oil, Vitamin E.',
      benefits: ['Strengthens brittle strands from root to tip', 'Shields hair from heat styling up to 220°C', 'Featherlight non-greasy luminosity'],
      usage: 'Warm 2–3 drops for damp ends as a finishing serum, or massage generously into scalp before washing.',
      keywords: ['hair oil', 'hair serum', 'marula', 'elixir', 'shine'],
      status: 'Active',
      featured: true,
      bestSeller: false,
      newArrival: false,
      createdAt: '2026-09-10'
    },

    // BATH & BODY
    {
      id: 'NZP-401',
      sku: 'NZ-BB-401',
      name: 'Whipped Vanilla & Shea Cloud Body Butter',
      brand: 'NAYZORA Spa',
      category: 'Bath & Body',
      subcategory: 'Body Butter',
      price: 949,
      originalPrice: 1149,
      image: 'src/assets/images/bath_body_butter_photo_1796184491091.jpg',
      gallery: ['src/assets/images/bath_body_butter_photo_1796184491091.jpg'],
      rating: 4.9,
      reviewCount: 57,
      stock: 24,
      size: '200 g',
      description: 'Soufflé-whipped raw shea, cocoa butter, and Madagascar vanilla bean that melts on contact into luminous, velvety skin.',
      ingredients: 'Butyrospermum Parkii Butter, Theobroma Cacao Seed Butter, Sweet Almond Oil, Vanilla Planifolia Extract, Vitamin E.',
      benefits: ['48-hour cocooning nourishment', 'Absorbs cleanly without heavy residue', 'Warm sensual amber-vanilla trail'],
      usage: 'Smooth generously onto slightly damp skin after bathing, focusing on elbows, knees, and shoulders.',
      keywords: ['body butter', 'shea', 'vanilla', 'moisturizer', 'body lotion'],
      status: 'Active',
      featured: true,
      bestSeller: true,
      newArrival: false,
      createdAt: '2026-08-30'
    },

    // FRAGRANCE
    {
      id: 'NZP-501',
      sku: 'NZ-FR-501',
      name: 'Ambre Doré Signature Eau de Parfum',
      brand: 'NAYZORA Parfums',
      category: 'Fragrance',
      subcategory: 'Eau de Parfum',
      price: 2899,
      originalPrice: 3499,
      image: 'src/assets/images/perfume_amber_velours_1797498846352.jpg',
      gallery: ['src/assets/images/perfume_amber_velours_1797498846352.jpg'],
      rating: 4.9,
      reviewCount: 77,
      stock: 15,
      size: '100 ml',
      description: 'Our signature haute parfum opening with Italian bergamot and pink pepper, unfolding into Damask rose, warm golden amber, and creamy sandalwood.',
      ingredients: 'Alcohol Denat. (Organic Grain), Parfum (Fragrance), Aqua, Bergamot Oil, Rosa Damascena Absolute, Santalum Album Oil.',
      benefits: ['10+ hour intimate sillage on skin', 'Crafted in small batches with fine botanical absolutes', 'Heavyweight crystal flacon with brushed gold cap'],
      usage: 'Mist lightly over pulse points—wrists, collarbone, and behind ears—from 15 cm away.',
      keywords: ['perfume', 'eau de parfum', 'amber', 'rose', 'luxury fragrance'],
      status: 'Active',
      featured: true,
      bestSeller: true,
      newArrival: false,
      createdAt: '2026-08-15'
    },

    {
      id: 'NZP-208',
      sku: 'NZ-MK-208',
      name: 'Jardin Botanique 8-Shade Velvet Eyeshadow Palette',
      brand: 'NAYZORA Color',
      category: 'Makeup',
      subcategory: 'Eyeshadow Palette',
      price: 1899,
      originalPrice: 2299,
      image: 'src/assets/images/makeup_eyeshadow_botanique_1797501694678.jpg',
      gallery: ['src/assets/images/makeup_eyeshadow_botanique_1797501694678.jpg'],
      rating: 4.9,
      reviewCount: 82,
      stock: 19,
      size: '12 g',
      description: 'Eight buttery mattes, satin petals, and deep emerald-espresso accents crafted with squalane for crease-free editorial eye looks.',
      ingredients: 'Mica, Talc-Free Boron Nitride, Squalane, Jojoba Oil, Silica, Mineral Iron Oxides, Vitamin E.',
      benefits: ['High-payoff single-swipe blendable pigments', 'Curated day-to-evening rose, gold & emerald tones', 'Weighted emerald-and-gold mirrored couture case'],
      usage: 'Sweep matte tones across the lid crease and press metallic shades onto center lid with fingertip.',
      keywords: ['eyeshadow', 'palette', 'eye makeup', 'emerald', 'shimmer'],
      status: 'Active',
      featured: false,
      bestSeller: false,
      newArrival: true,
      createdAt: '2026-11-21'
    },
    {
      id: 'NZP-505',
      sku: 'NZ-FR-505',
      name: 'Santal Emerald & Wild Fig Soy Atelier Candle',
      brand: 'NAYZORA Parfums',
      category: 'Fragrance',
      subcategory: 'Scented Candle',
      price: 1699,
      originalPrice: 1999,
      image: 'src/assets/images/perfume_candle_diffuser_1797498846828.jpg',
      gallery: ['src/assets/images/perfume_candle_diffuser_1797498846828.jpg'],
      rating: 4.9,
      reviewCount: 54,
      stock: 20,
      size: '240 g (55h burn)',
      description: 'Hand-poured organic soy and coconut wax candle housed in a deep emerald glass vessel, diffusing Mysore sandalwood, green fig leaf, and cedar.',
      ingredients: '100% Organic Soy & Coconut Wax, Unbleached Cotton Wick, Fine Botanical Fragrance Oils (Sandalwood, Fig, Cedarwood).',
      benefits: ['Clean soot-free 55-hour burn time', 'Fills living spaces with quiet boutique ambiance', 'Reusable deep emerald glass vanity tumbler'],
      usage: 'Trim wick to 5 mm before each lighting and burn for 2–3 hours for an even wax pool.',
      keywords: ['candle', 'scented candle', 'sandalwood', 'fig', 'home fragrance'],
      status: 'Active',
      featured: false,
      bestSeller: false,
      newArrival: false,
      createdAt: '2026-11-27'
    },

    // CURATED SKINCARE & FRAGRANCE ATELIER SELECTION
    {
      id: 'NZP-116',
      sku: 'NZ-SK-116',
      name: 'Pastel Peptide Botanical Brightening Serum Trio',
      brand: 'NAYZORA Atelier',
      category: 'Skincare',
      subcategory: 'Niacinamide Serum',
      price: 1599,
      originalPrice: 1999,
      image: 'src/assets/images/skincare_pastel_serums_1796530075091.jpg',
      gallery: ['src/assets/images/skincare_pastel_serums_1796530075091.jpg', 'src/assets/images/skincare_moisturizer_jar_1796442174367.jpg'],
      rating: 4.8,
      reviewCount: 92,
      stock: 44,
      size: '3 × 30 ml',
      description: 'Clarifying botanical serum trio combining niacinamide, cica calming drops, and Vitamin C essence to visibly refine pores and illuminate skin tone.',
      ingredients: 'Aqua, Niacinamide 10%, Zinc PCA 1%, Centella Asiatica, Panthenol, Sodium Hyaluronate.',
      benefits: ['Minimizes appearance of enlarged pores', 'Balances excess T-zone sebum gently', 'Fades post-blemish unevenness'],
      usage: 'Apply 3 drops to cleansed skin morning and evening before moisturizer.',
      keywords: ['niacinamide', 'peptide', 'pastel', 'pores', 'serum trio'],
      status: 'Active',
      featured: false,
      bestSeller: false,
      newArrival: false,
      createdAt: '2026-10-11'
    },
    {
      id: 'NZP-128',
      sku: 'NZ-SK-128',
      name: 'Rose Quartz Sculpting Gua Sha & Atelier Facial Tool Suite',
      brand: 'NAYZORA Atelier',
      category: 'Skincare',
      subcategory: 'Beauty Tools',
      price: 1499,
      originalPrice: 1899,
      image: 'src/assets/images/women_beauty_tools_1796414837847.jpg',
      gallery: ['src/assets/images/women_beauty_tools_1796414837847.jpg', 'src/assets/images/skincare_serum_photo_1796184487761.jpg'],
      rating: 4.9,
      reviewCount: 79,
      stock: 18,
      size: '2-Piece Coffret',
      description: 'Hand-carved authentic rose-quartz gua sha stone and dual-ended lymphatic facial roller paired with soft studio applicators.',
      ingredients: '100% Natural Grade-A Rose Quartz Stone, Brushed Champagne Brass Frame, Velvet Storage Box.',
      benefits: ['Releases jaw tension and visibly de-puffs contours', 'Enhances absorption of facial oils and serums', 'Naturally cool to the touch for soothing rituals'],
      usage: 'Apply 3 drops of facial oil and glide gently upward and outward along jawline, cheeks, and brow bone.',
      keywords: ['gua sha', 'jade roller', 'facial massage', 'beauty tools', 'sculpting'],
      status: 'Active',
      featured: false,
      bestSeller: false,
      newArrival: false,
      createdAt: '2026-11-28'
    },
    {
      id: 'NZP-507',
      sku: 'NZ-FR-507',
      name: 'Noir Vanille & Roasted Tonka Intense Extrait de Parfum',
      brand: 'NAYZORA Parfums',
      category: 'Fragrance',
      subcategory: 'Extrait de Parfum',
      price: 3499,
      originalPrice: 4199,
      image: 'src/assets/images/fragrance_parfum_photo_1796184492773.jpg',
      gallery: ['src/assets/images/fragrance_parfum_photo_1796184492773.jpg', 'src/assets/images/perfume_amber_velours_1797498846352.jpg'],
      rating: 5.0,
      reviewCount: 63,
      stock: 11,
      size: '50 ml (30% Extrait)',
      qualityGrade: 'Grand Reserve',
      description: 'Our highest-concentration 30% pure extrait fusing smoked Madagascar vanilla bean, roasted tonka, cardamom spice, and dark amber resin.',
      ingredients: 'Organic Grain Alcohol, 30% Fine Parfum Concentrate (Vanilla Planifolia, Tonka Bean, Cardamom, Benzoin Resin).',
      benefits: ['16+ hour opulent evening sillage', 'Rich velvety gourmand-woody signature', 'Numbered collector flacon in emerald coffret'],
      usage: 'One spray on neck and one on inner wrists lasts effortlessly from dusk through midnight.',
      keywords: ['extrait de parfum', 'vanilla perfume', 'tonka', 'luxury perfume', 'evening'],
      status: 'Active',
      featured: false,
      bestSeller: false,
      newArrival: false,
      createdAt: '2026-11-28'
    },
    {
      id: 'NZP-510',
      sku: 'NZ-FR-510',
      name: 'French Lavender & Cedar Calming Linen & Pillow Mist',
      brand: 'Meera Botanicals Studio',
      sellerId: 'USR-1002',
      sellerName: 'Meera Botanicals Studio',
      category: 'Fragrance',
      subcategory: 'Pillow Mist',
      price: 899,
      originalPrice: 1099,
      image: 'src/assets/images/perfume_mist_lavender_1797498848048.jpg',
      gallery: ['src/assets/images/perfume_mist_lavender_1797498848048.jpg', 'src/assets/images/perfume_peony_cristal_1797498846773.jpg'],
      rating: 4.9,
      reviewCount: 57,
      stock: 33,
      size: '100 ml',
      description: 'Restorative bedtime mist harmonizing Haute-Provence lavender, Roman chamomile, and warm Atlas cedarwood—handcrafted in small batches by Meera Botanicals Studio.',
      ingredients: 'Aqua, Lavandula Angustifolia Oil, Anthemis Nobilis Oil, Cedrus Atlantica Oil, Botanical Solubilizer.',
      benefits: ['Non-staining fine cloud safe for silk pillowcases', 'Eases evening stress as part of your night ritual', '100% pure steam-distilled essential oils'],
      usage: 'Mist 2–3 sprays across pillows and duvet 5 minutes before resting.',
      keywords: ['pillow mist', 'linen spray', 'lavender', 'sleep mist', 'aromatherapy', 'seller studio'],
      status: 'Active',
      featured: false,
      bestSeller: false,
      newArrival: false,
      createdAt: '2026-10-14'
    },
    {
      id: 'NZP-513',
      sku: 'NZ-FR-513',
      name: "Lumina Damask Rose & Peony Women's Eau de Parfum",
      brand: 'NAYZORA Parfums',
      category: 'Fragrance',
      subcategory: "Women's Eau de Parfum",
      price: 2599,
      originalPrice: 3199,
      image: 'src/assets/images/women_rose_perfume_1797441827959.jpg',
      gallery: ['src/assets/images/women_rose_perfume_1797441827959.jpg', 'src/assets/images/fragrance_parfum_photo_1796184492773.jpg'],
      rating: 4.9,
      reviewCount: 84,
      stock: 18,
      size: '100 ml',
      qualityGrade: 'Couture Atelier',
      description: 'Feminine jewel-faceted Eau de Parfum blooming with Grasse centifolia rose, blush peony petals, crisp white peach, and sheer cashmere musk.',
      ingredients: 'Organic Grain Alcohol, Rosa Damascena Absolute, Paeonia Lactiflora Extract, White Peach Essence, Cashmere Musk.',
      benefits: ['12-hour romantic floral trail', 'Faceted blush crystal bottle with brushed gold cap', 'Crafted with fine French botanical absolutes'],
      usage: 'Mist over pulse points—wrists, collarbone, and behind ears—from 15 cm away.',
      keywords: ['perfume women', 'womens perfume', 'floral perfume', 'rose perfume', 'eau de parfum'],
      status: 'Active',
      featured: false,
      bestSeller: false,
      newArrival: true,
      createdAt: '2026-12-14'
    },
    {
      id: 'NZP-514',
      sku: 'NZ-FR-514',
      name: "La Petite Maison 4-Piece Women's Perfume Gift Set",
      brand: 'NAYZORA Parfums',
      category: 'Fragrance',
      subcategory: "Women's Gift Sets",
      price: 2999,
      originalPrice: 3699,
      image: 'src/assets/images/women_perfume_giftset_1797441829957.jpg',
      gallery: ['src/assets/images/women_perfume_giftset_1797441829957.jpg', 'src/assets/images/women_rose_perfume_1797441827959.jpg'],
      rating: 5.0,
      reviewCount: 68,
      stock: 14,
      size: '4 × 15 ml',
      qualityGrade: 'Couture Atelier',
      description: 'Ivory silk-lined keepsake coffret housing four signature women\'s fragrances—Rose Cachemire, Neroli Cloud, Lavender Velours, and Jasmine Silk.',
      ingredients: 'Four 15 ml Eau de Parfum glass atomizers crafted with Rose, Neroli, Lavender, and Jasmine botanical absolutes.',
      benefits: ['Four wearable feminine scent moods for day & evening', 'Silk-lined collector gift coffret ready to present', 'Cabin-approved 15 ml handbag sprays'],
      usage: 'Carry your scent of the day in your clutch or layer floral top notes over warm musk bases.',
      keywords: ['perfume women', 'womens perfume gift set', 'fragrance coffret', 'luxury gift'],
      status: 'Active',
      featured: false,
      bestSeller: false,
      newArrival: true,
      createdAt: '2026-12-14'
    },
    {
      id: 'NZP-515',
      sku: 'NZ-FR-515',
      name: "Vanilla Orchid & Jasmine Women's Roll-On Parfum Oil",
      brand: 'NAYZORA Parfums',
      category: 'Fragrance',
      subcategory: 'Roll-On Parfum Oil',
      price: 1199,
      originalPrice: 1499,
      image: 'src/assets/images/women_parfum_oil_1797441828596.jpg',
      gallery: ['src/assets/images/women_parfum_oil_1797441828596.jpg', 'src/assets/images/fragrance_parfum_photo_1796184492773.jpg'],
      rating: 4.9,
      reviewCount: 54,
      stock: 26,
      size: '15 ml Roll-On',
      qualityGrade: 'Botanical Reserve',
      description: 'Concentrated alcohol-free botanical roll-on parfum oil blending warm Madagascar vanilla bean, sambac jasmine blossom, and creamy sandalwood.',
      ingredients: 'Simmondsia Chinensis Oil, Vanilla Planifolia Absolute, Jasminum Sambac Extract, Santalum Album Oil.',
      benefits: ['Zero-alcohol oil melts softly onto sensitive skin', 'Intimate all-day fragrance longevity', 'Travel-safe frosted glass gold-cap roller'],
      usage: 'Roll smoothly across wrists, neck, and behind ears to activate with body warmth.',
      keywords: ['perfume women', 'roll-on perfume', 'parfum oil', 'vanilla jasmine'],
      status: 'Active',
      featured: false,
      bestSeller: false,
      newArrival: false,
      createdAt: '2026-12-13'
    },
    {
      id: 'NZP-516',
      sku: 'NZ-FR-516',
      name: "Fleur de Peony & White Musk Women's Eau de Parfum",
      brand: 'NAYZORA Parfums',
      category: 'Fragrance',
      subcategory: "Women's Eau de Parfum",
      price: 2199,
      originalPrice: 2699,
      image: 'src/assets/images/perfume_peony_cristal_1797498846773.jpg',
      gallery: ['src/assets/images/perfume_peony_cristal_1797498846773.jpg', 'src/assets/images/women_parfum_oil_1797441828596.jpg'],
      rating: 4.8,
      reviewCount: 47,
      stock: 20,
      size: '50 ml',
      qualityGrade: 'Botanical Reserve',
      description: 'Luminous feminine eau de parfum balancing crushed pink peony, lychee nectar, clean iris butter, and silky white musk.',
      ingredients: 'Organic Grain Alcohol, Aqua, Paeonia Officinalis Essence, Litchi Chinensis Accord, White Musk.',
      benefits: ['Airy everyday elegance for office, brunch & dates', '20% Eau de Parfum concentration', 'Refillable crystal purse spray'],
      usage: 'Spray once onto clean moisturized skin or mist gently above hair.',
      keywords: ['perfume women', 'peony perfume', 'floral perfume', 'ladies fragrance'],
      status: 'Active',
      featured: false,
      bestSeller: false,
      newArrival: false,
      createdAt: '2026-12-12'
    },
    {
      id: 'NZP-191',
      sku: 'NZ-SK-191',
      name: 'Madagascar Centella Calming Ampoule Serum',
      brand: 'NAYZORA Atelier',
      category: 'Skincare',
      subcategory: 'Serum',
      price: 1199,
      originalPrice: 1499,
      image: 'src/assets/images/skincare_centella_ampoule_1797501688242.jpg',
      gallery: ['src/assets/images/skincare_centella_ampoule_1797501688242.jpg', 'src/assets/images/skincare_korean_set_1796442175234.jpg'],
      rating: 4.9,
      reviewCount: 118,
      stock: 30,
      size: '55 ml',
      description: 'Pure 100% Madagascar Centella Asiatica soothing dropper serum that calms sensitivity, repairs stressed skin barriers, and restores glass-like hydration.',
      ingredients: 'Centella Asiatica Extract 84%, Madecassoside, Panthenol, Glycerin, Sodium Hyaluronate.',
      benefits: ['Instantly calms visible redness and irritation', 'Strengthens compromised moisture barrier', 'Weightless non-sticky botanical finish'],
      usage: 'Apply 3–4 drops morning and night onto cleansed skin and pat gently until absorbed.',
      keywords: ['centella', 'ampoule', 'serum', 'calming', 'korean skincare'],
      status: 'Active',
      featured: false,
      bestSeller: false,
      newArrival: true,
      createdAt: '2026-12-02'
    },
    {
      id: 'NZP-192',
      sku: 'NZ-SK-192',
      name: 'Korean Rice & Ceramide 4-Piece Glass-Skin Routine Kit',
      brand: 'NAYZORA Atelier',
      category: 'Skincare',
      subcategory: 'Skincare Kit',
      price: 2199,
      originalPrice: 2799,
      image: 'src/assets/images/skincare_korean_set_1796442175234.jpg',
      gallery: ['src/assets/images/skincare_korean_set_1796442175234.jpg', 'src/assets/images/skincare_moisturizer_jar_1796442174367.jpg'],
      rating: 4.9,
      reviewCount: 146,
      stock: 20,
      size: '4-Piece Set',
      description: 'Complete minimalist 4-step Korean beauty ritual featuring a gentle foaming face wash, fermented rice essence toner, ceramide barrier serum, and pearl cream.',
      ingredients: 'Oryza Sativa (Rice) Ferment Filtrate, Ceramides NP/AP/EOP, Niacinamide, Squalane.',
      benefits: ['Complete AM/PM cleanser-to-cream ritual', 'Visibly boosts glass-skin radiance in 14 days', 'Dermatologist-tested for all skin types'],
      usage: 'Follow the 4-step sequence daily: Cleanser → Rice Essence Toner → Serum → Ceramide Cream.',
      keywords: ['korean', 'rice', 'ceramide', 'skincare kit', 'routine', '4-piece'],
      status: 'Active',
      featured: false,
      bestSeller: false,
      newArrival: false,
      createdAt: '2026-12-03'
    },
    {
      id: 'NZP-194',
      sku: 'NZ-SK-194',
      name: 'Essence of Hue 4-Piece Korean Gentle Glow Gift Set',
      brand: 'NAYZORA Atelier',
      category: 'Skincare',
      subcategory: 'Skincare Kit',
      price: 2599,
      originalPrice: 3199,
      image: 'src/assets/images/women_luxury_giftset_1796414838756.jpg',
      gallery: ['src/assets/images/women_luxury_giftset_1796414838756.jpg', 'src/assets/images/skincare_korean_set_1796442175234.jpg'],
      rating: 4.9,
      reviewCount: 97,
      stock: 26,
      size: '4-Piece Gift Set',
      description: 'Pastel keepsake 4-piece Korean gentle skincare gift set featuring botanical cleansing gel, fermented essence toner, peptide ampoule, and squalane barrier cream.',
      ingredients: 'Tripeptide-1, Copper Tripeptide, Olive Squalane, Ectoin, Shea Butter Esters, Vitamin E.',
      benefits: ['Locks in deep hydration for 48 hours', 'Softens fine dehydration lines', 'Layers smoothly under SPF and makeup'],
      usage: 'Complete the four-step ritual morning and evening for dewy glass-skin clarity.',
      keywords: ['gift set', 'korean skincare', 'skincare kit', 'gentle glow', '4-piece'],
      status: 'Active',
      featured: false,
      bestSeller: false,
      newArrival: true,
      createdAt: '2026-12-04'
    },
    // EXPANDED BRIDAL & FULL-FACE MAKEUP COLLECTION (6)
    {
      id: 'NZP-291',
      sku: 'NZ-MK-291',
      name: 'Royal Bridal 18-Piece Complete Full-Face Makeup Hamper',
      brand: 'NAYZORA Couture',
      category: 'Makeup',
      subcategory: 'Makeup Kit',
      price: 3899,
      originalPrice: 4999,
      image: 'src/assets/images/makeup_bridal_kit_1796443489366.jpg',
      gallery: ['src/assets/images/makeup_bridal_kit_1796443489366.jpg', 'src/assets/images/makeup_vanity_case_1796443492417.jpg'],
      rating: 4.9,
      reviewCount: 164,
      stock: 18,
      size: '18-Piece Set',
      qualityGrade: 'Grand Reserve',
      description: 'An heirloom-worthy 18-piece bridal makeup hamper arranged in a woven ivory ribbon basket — featuring eyeshadow palette, BB & CC creams, illuminating primer, setting spray, liquid lipsticks, pressed compact, blending sponge, and rose-gold brushes.',
      ingredients: 'Botanical Squalane, Damask Rose Extract, Vitamin E, Jojoba Esters, Micronized Mineral Pigments, Cruelty-Free Taklon Bristles.',
      benefits: ['Complete bridal & festive full-face wardrobe in one gift basket', 'Long-wear transfer-resistant formulas built for celebrations', 'Includes rose-gold brush collection and plush beauty sponge'],
      usage: 'Prep with primer and BB/CC cream, sculpt eyes and cheeks, lock lips in velvet matte, and mist with fixer spray for 18-hour bridal radiance.',
      keywords: ['bridal kit', 'makeup hamper', 'makeup kit', 'complete makeup', 'gift set', 'wedding'],
      status: 'Active',
      featured: false,
      bestSeller: false,
      newArrival: false,
      createdAt: '2026-12-04'
    },
    {
      id: 'NZP-292',
      sku: 'NZ-MK-292',
      name: 'Velvet Petal BB Cream, CC Cream & Illuminating Gel Primer Trio',
      brand: 'NAYZORA Veil',
      category: 'Makeup',
      subcategory: 'BB & CC Cream',
      price: 1699,
      originalPrice: 2199,
      image: 'src/assets/images/makeup_bb_cc_primer_1796443490570.jpg',
      gallery: ['src/assets/images/makeup_bb_cc_primer_1796443490570.jpg', 'src/assets/images/women_face_makeup_1796414833473.jpg'],
      rating: 4.9,
      reviewCount: 118,
      stock: 32,
      size: '3 × 35 ml',
      description: 'Three-step breathable complexion wardrobe uniting our pore-blurring frosted gel primer, hydrating SPF BB beauty balm, and tone-evening CC radiance cream.',
      ingredients: 'Rosa Damascena Water, Niacinamide 3%, Centella Asiatica, Hyaluronic Acid, Broad-Spectrum Mineral UV Filters.',
      benefits: ['Blurs pores and creates a smooth satin grip', 'Neutralizes dullness and evens redness effortlessly', 'Weightless breathable wear ideal for humid days'],
      usage: 'Smooth Illuminating Gel Primer over clean skin, then blend BB Cream for sheer daily tint or CC Cream for luminous tone correction.',
      keywords: ['bb cream', 'cc cream', 'primer', 'base makeup', 'complexion trio'],
      status: 'Active',
      featured: false,
      bestSeller: false,
      newArrival: false,
      createdAt: '2026-12-04'
    },
    {
      id: 'NZP-293',
      sku: 'NZ-MK-293',
      name: '18-Hour Dewy Makeup Fixer Spray, Concealer & Loose Powder Set',
      brand: 'NAYZORA Veil',
      category: 'Makeup',
      subcategory: 'Setting Spray',
      price: 1549,
      originalPrice: 1949,
      image: 'src/assets/images/makeup_fixer_spray_1796443489889.jpg',
      gallery: ['src/assets/images/makeup_fixer_spray_1796443489889.jpg', 'src/assets/images/makeup_blush_compact_1796442178828.jpg'],
      rating: 4.8,
      reviewCount: 142,
      stock: 29,
      size: '100 ml + 8 ml + 15 g',
      description: 'Lock every look in place with our micro-fine dewy makeup fixer mist, crease-proof under-eye concealer wand, and talc-free translucent setting powder with plush puff.',
      ingredients: 'Rosewater Hydrosol, Caffeine, Ceramide NP, Rice Silk Starch, Film-Forming Botanical Polymer, Vitamin E.',
      benefits: ['Brightens dark circles with zero creasing', 'Soft-focus oil control with zero flash flashback', 'Locks makeup smudge-proof for up to 18 hours'],
      usage: 'Dot concealer under eyes and blend, press translucent loose powder gently with the ivory puff, and finish with 3 mists of Makeup Fixer Spray.',
      keywords: ['makeup fixer', 'setting spray', 'concealer', 'loose powder', 'long wear'],
      status: 'Active',
      featured: false,
      bestSeller: false,
      newArrival: false,
      createdAt: '2026-12-04'
    },
    {
      id: 'NZP-294',
      sku: 'NZ-MK-294',
      name: 'Velvet Rose 5-Shade Matte Liquid Lipstick Collector Set',
      brand: 'NAYZORA Color',
      category: 'Makeup',
      subcategory: 'Liquid Lipstick',
      price: 1499,
      originalPrice: 1999,
      image: 'src/assets/images/makeup_liquid_lipsticks_1796443489477.jpg',
      gallery: ['src/assets/images/makeup_liquid_lipsticks_1796443489477.jpg', 'src/assets/images/makeup_lipstick_photo_1796184487870.jpg'],
      rating: 4.9,
      reviewCount: 189,
      stock: 36,
      size: '5 × 4.5 ml',
      description: 'Five full-size transfer-proof whipped liquid matte lipsticks housed in frosted glass tubes — curated across dusty rose, nude mauve, warm coral, deep berry, and classic bridal crimson.',
      ingredients: 'Sweet Almond Oil, Shea Butter Esters, Hyaluronic Filling Spheres, Vitamin E, High-Purity Mineral Pigments.',
      benefits: ['One-swipe velvet opaque pigment with zero cracking', '16-hour kiss-proof and smudge-resistant wear', 'Five universally flattering shades from office nude to bridal red'],
      usage: 'Outline Cupid’s bow with the precision doe-foot tip and sweep across lips. Allow 30 seconds to set into a plush matte veil.',
      keywords: ['liquid lipstick', 'matte lipstick', 'lip set', 'lipstick combo', 'velvet matte'],
      status: 'Active',
      featured: false,
      bestSeller: false,
      newArrival: false,
      createdAt: '2026-12-04'
    },
    {
      id: 'NZP-295',
      sku: 'NZ-MK-295',
      name: 'Blush Quilted Beauty-On-The-Go Vanity Makeup Case',
      brand: 'NAYZORA Atelier',
      category: 'Makeup',
      subcategory: 'Makeup Organizer',
      price: 1899,
      originalPrice: 2499,
      image: 'src/assets/images/makeup_vanity_case_1796443492417.jpg',
      gallery: ['src/assets/images/makeup_vanity_case_1796443492417.jpg', 'src/assets/images/women_beauty_tools_1796414837847.jpg'],
      rating: 4.9,
      reviewCount: 105,
      stock: 22,
      size: '26 × 19 × 11 cm',
      description: 'Structured pastel-blush quilted vegan-leather vanity organizer with champagne-gold zippers, adjustable padded compartments, and dedicated elastic brush slots for effortless travel.',
      ingredients: 'Pebbled Water-Resistant Vegan Leather, Satin Wipe-Clean Lining, Brushed Champagne-Gold Hardware.',
      benefits: ['Custom adjustable dividers protect palettes and glass serums', 'Wipe-clean interior resists spills and powder dust', 'Structured carry handle doubles as a tabletop vanity'],
      usage: 'Arrange dividers to hold foundation bottles, palettes, and lipsticks upright; tuck brushes into the protective lid sleeves.',
      keywords: ['vanity case', 'makeup organizer', 'makeup bag', 'travel case', 'cosmetic box'],
      status: 'Active',
      featured: false,
      bestSeller: false,
      newArrival: false,
      createdAt: '2026-12-04'
    },
    {
      id: 'NZP-296',
      sku: 'NZ-MK-296',
      name: 'Faux-Mink Wispy Lashes, Waterproof Eyeliner & Contour Edit',
      brand: 'NAYZORA Eyes',
      category: 'Makeup',
      subcategory: 'False Eyelashes',
      price: 1299,
      originalPrice: 1649,
      image: 'src/assets/images/makeup_lashes_contour_1796443494731.jpg',
      gallery: ['src/assets/images/makeup_lashes_contour_1796443494731.jpg', 'src/assets/images/women_eye_makeup_1796414836004.jpg'],
      rating: 4.8,
      reviewCount: 131,
      stock: 30,
      size: '4-Piece Eye & Sculpt Edit',
      description: 'Elevate eye definition and facial sculpting with reusable hand-knotted faux-mink wispy lashes in a pearl-blush keepsake tray, waterproof calligraphy eyeliner, volumizing mascara, and a soft-shadow cream contour stick.',
      ingredients: '100% Cruelty-Free Silk-Faux-Mink Fibers, Carbon Black Mineral Ink, Argan Oil Mascara, Jojoba Cream Contour Stick.',
      benefits: ['Featherlight reusable lashes wearable up to 20 times', '24-hour waterproof smudge-proof feline liner & tubing mascara', 'Cool-toned cream contour blends seamlessly in seconds'],
      usage: 'Glide waterproof liner along upper lash line, coat lashes with mascara, press wispy faux-mink lashes gently in place, and sculpt cheekbones with contour stick.',
      keywords: ['false eyelashes', 'lashes', 'eyeliner', 'mascara', 'contour stick', 'eye makeup'],
      status: 'Active',
      featured: false,
      bestSeller: false,
      newArrival: false,
      createdAt: '2026-12-04'
    },
    // SCREENSHOT CURATED COLLECTION — MAKEUP KITS, PALETTES, LIP SETS, BASE, TOOLS & SKINCARE (32 ITEMS WITH DISTINCT COLORS)
    {
      id: 'NZP-601',
      sku: 'NZ-MK-601',
      name: 'Heart-Shaped Velvet Complete Makeup Gift Box — Magenta Noir',
      brand: 'NAYZORA Couture',
      category: 'Makeup',
      subcategory: 'Makeup Kit',
      productGroup: 'Complete Makeup Kit',
      colorName: 'Magenta Noir',
      colorHex: '#B91C5C',
      price: 2899,
      originalPrice: 3699,
      image: 'src/assets/images/makeup_heart_giftbox_1796530069091.jpg',
      gallery: ['src/assets/images/makeup_heart_giftbox_1796530069091.jpg', 'src/assets/images/makeup_bridal_kit_1796443489366.jpg'],
      rating: 4.9,
      reviewCount: 152,
      stock: 20,
      size: '16-Piece Heart Keepsake Box',
      description: 'Plush magenta-velvet heart gift box tied with a black satin ribbon bow, curated with a 9-pan eyeshadow palette, matte liquid lipsticks, pressed compact powder, blue blending sponge, eyeliner, and rose-gold brushes.',
      ingredients: 'Mineral Eye & Lip Pigments, Vitamin E, Squalane, Cruelty-Free Synthetic Bristles, Latex-Free Polyurethane Sponge.',
      benefits: ['Signature heart-shaped velvet box ready for gifting', 'Includes full face, eye, and lip essentials', 'Richly pigmented long-wear bridal formulas'],
      usage: 'Use the complete wardrobe for festive, party, or bridal glam from primer to velvet lip finish.',
      keywords: ['heart box', 'makeup kit', 'gift box', 'complete makeup', 'magenta'],
      status: 'Active',
      featured: false,
      bestSeller: false,
      newArrival: false,
      createdAt: '2026-12-05'
    },
    {
      id: 'NZP-605',
      sku: 'NZ-MK-605',
      name: '18-Shade Festive Velvet Eyeshadow Palette — Rose Quartz Pink',
      brand: 'NAYZORA Color',
      category: 'Makeup',
      subcategory: 'Eyeshadow Palette',
      productGroup: 'Eyeshadow Palette',
      colorName: 'Rose Quartz Pink',
      colorHex: '#E49EB0',
      price: 1299,
      originalPrice: 1649,
      image: 'src/assets/images/women_eye_makeup_1796414836004.jpg',
      gallery: ['src/assets/images/women_eye_makeup_1796414836004.jpg', 'src/assets/images/makeup_heart_giftbox_1796530069091.jpg'],
      rating: 4.9,
      reviewCount: 144,
      stock: 34,
      size: '18 × 1.1 g',
      description: 'Pastel-pink mirrored 18-pan eyeshadow palette blending romantic rose-quartz mattes, petal satins, and rose-gold glitter shimmers with buttery one-swipe blendability.',
      ingredients: 'Jojoba Seed Oil, Shea Butter Esters, Micronized Mica, Vitamin E.',
      benefits: ['18 coordinated pink, rose-gold & mauve tones', 'Zero fallout creamy-matte and shimmer payoff', 'Full-size built-in vanity mirror'],
      usage: 'Sweep dusty rose matte into the crease and tap champagne rose-gold shimmer onto the center lid.',
      keywords: ['eyeshadow palette', '18 shade', 'rose quartz', 'pink eyeshadow', 'shimmer'],
      status: 'Active',
      featured: false,
      bestSeller: false,
      newArrival: false,
      createdAt: '2026-12-05'
    },
    {
      id: 'NZP-608',
      sku: 'NZ-MK-608',
      name: '4-Piece Velvet Matte Liquid Lipstick Set — Deep Maroon Wine',
      brand: 'NAYZORA Color',
      category: 'Makeup',
      subcategory: 'Liquid Lipstick',
      productGroup: 'Liquid Lipstick Set',
      colorName: 'Deep Maroon Wine',
      colorHex: '#7A1C33',
      price: 1149,
      originalPrice: 1499,
      image: 'src/assets/images/makeup_matte_lipstick_set_1797498848840.jpg',
      gallery: ['src/assets/images/makeup_matte_lipstick_set_1797498848840.jpg', 'src/assets/images/makeup_lipstick_photo_1796184487870.jpg'],
      rating: 4.9,
      reviewCount: 158,
      stock: 38,
      size: '4 × 4.5 ml',
      description: 'Four rich evening-ready maroon, burgundy wine, spiced plum, and oxblood matte liquid lipsticks engineered for non-drying 16-hour kiss-proof glamour.',
      ingredients: 'Sweet Almond Oil, Hyaluronic Spheres, Shea Butter Esters, Vitamin E, Mineral Iron Oxides.',
      benefits: ['Opaque velvet-maroon pigment in a single stroke', 'Transfer-proof through dinner and celebrations', 'Weightless cushioned matte comfort'],
      usage: 'Trace lip line with the tapered tip and fill evenly; let set for 25 seconds.',
      keywords: ['liquid lipstick', 'maroon', 'wine lipstick', 'matte lipstick set', 'lip set'],
      status: 'Active',
      featured: false,
      bestSeller: false,
      newArrival: false,
      createdAt: '2026-12-05'
    },
    {
      id: 'NZP-609',
      sku: 'NZ-MK-609',
      name: 'Emerald Atelier Silk Lipstick & Rosewood Blush Edit',
      brand: 'NAYZORA Color',
      category: 'Makeup',
      subcategory: 'Lipstick',
      productGroup: 'Atelier Lipstick Edit',
      colorName: 'Crimson Rosewood',
      colorHex: '#C62828',
      price: 1149,
      originalPrice: 1499,
      image: 'src/assets/images/makeup_lipstick_photo_1796184487870.jpg',
      gallery: ['src/assets/images/makeup_lipstick_photo_1796184487870.jpg', 'src/assets/images/makeup_liquid_lipsticks_1796443489477.jpg'],
      rating: 4.9,
      reviewCount: 141,
      stock: 35,
      size: '3.8 g + 6 g',
      description: 'Iconic emerald-and-gold velvet lipstick paired with soft satin rosewood cheek blush for luminous crimson-rose definition.',
      ingredients: 'Jojoba Seed Oil, Vitamin E, Botanical Wax Alternative, High-Impact Mineral Pigments.',
      benefits: ['Blue-based crimson rosewood tone brightens every smile', 'Creamy cushion wear with rich satin payoff', 'Zero feathering along lip edges'],
      usage: 'Swipe lipstick from center outward and dust blush lightly across apples of cheeks.',
      keywords: ['crimson lipstick', 'atelier lipstick', 'emerald lipstick', 'rosewood', 'lip edit'],
      status: 'Active',
      featured: false,
      bestSeller: false,
      newArrival: false,
      createdAt: '2026-12-05'
    },
    {
      id: 'NZP-611',
      sku: 'NZ-MK-611',
      name: 'Velvet BB, Radiance CC & Luminous Primer Complexion Trio',
      brand: 'NAYZORA Veil',
      category: 'Makeup',
      subcategory: 'BB & CC Cream',
      productGroup: 'BB & CC Cream Trio',
      colorName: 'Rose Berry & Sand',
      colorHex: '#D59560',
      price: 1299,
      originalPrice: 1649,
      image: 'src/assets/images/makeup_cc_primer_trio_1797501692001.jpg',
      gallery: ['src/assets/images/makeup_cc_primer_trio_1797501692001.jpg', 'src/assets/images/women_face_makeup_1796414833473.jpg'],
      rating: 4.8,
      reviewCount: 134,
      stock: 42,
      size: '3 × 35 ml',
      description: 'Three-piece breathable complexion wardrobe combining oil-control Charcoal BB Cream, Luminous Berry CC Cream, and Poreless Ivory Primer for seamless skin-tone perfection.',
      ingredients: 'Niacinamide 2%, Centella Asiatica, Hyaluronic Acid, Mineral Zinc Oxide, Iron Oxides.',
      benefits: ['Second-skin natural radiance with zero ashiness', 'Hydrates dry patches while protecting from UV rays', 'Blends effortlessly with fingers or sponge'],
      usage: 'Prep with Primer, then sweep BB or CC Cream outward for an instant lit-from-within base.',
      keywords: ['bb cream', 'cc cream', 'primer', 'complexion trio', 'weightless'],
      status: 'Active',
      featured: false,
      bestSeller: false,
      newArrival: true,
      createdAt: '2026-12-05'
    },
    {
      id: 'NZP-614',
      sku: 'NZ-MK-614',
      name: 'Ultra Hydrating Rose Gel Face Primer — Crystal Rose Clear',
      brand: 'NAYZORA Veil',
      category: 'Makeup',
      subcategory: 'Primer',
      productGroup: 'Face Primer',
      colorName: 'Crystal Rose Clear',
      colorHex: '#E9D6DC',
      price: 799,
      originalPrice: 999,
      image: 'src/assets/images/makeup_rose_gel_primer_1797501688562.jpg',
      gallery: ['src/assets/images/makeup_rose_gel_primer_1797501688562.jpg', 'src/assets/images/makeup_bb_cc_primer_1796443490570.jpg'],
      rating: 4.9,
      reviewCount: 126,
      stock: 33,
      size: '30 ml',
      description: 'Weightless crystal-clear rosewater gel primer in a frosted pump that floods skin with hydration and creates a tacky velvet canvas so foundation never separates.',
      ingredients: 'Rosa Damascena Water, Glycerin, Panthenol, Hyaluronic Acid, Botanical Grip Polymer.',
      benefits: ['Locks makeup fresh up to 16 hours', 'Cooling hydrating gel feel with zero heavy silicone', 'Plumps fine dehydration lines under base'],
      usage: 'Press 2 pumps across clean moisturized skin and wait 30 seconds before applying foundation.',
      keywords: ['gel primer', 'face primer', 'hydrating primer', 'crystal rose'],
      status: 'Active',
      featured: false,
      bestSeller: false,
      newArrival: true,
      createdAt: '2026-12-05'
    },
    {
      id: 'NZP-616',
      sku: 'NZ-MK-616',
      name: 'Natural Long-Lasting Makeup Fixer Mist & Banana Compact Set',
      brand: 'NAYZORA Veil',
      category: 'Makeup',
      subcategory: 'Setting Spray',
      productGroup: 'Makeup Fixer',
      colorName: 'Midnight Noir',
      colorHex: '#1E2329',
      price: 899,
      originalPrice: 1149,
      image: 'src/assets/images/makeup_banana_compact_1796530070950.jpg',
      gallery: ['src/assets/images/makeup_banana_compact_1796530070950.jpg', 'src/assets/images/makeup_fixer_spray_1796443489889.jpg'],
      rating: 4.9,
      reviewCount: 168,
      stock: 45,
      size: '100 ml + 10 g',
      description: 'Matte-black studio makeup fixer spray paired with a silky pressed banana compact powder to lock foundation, blush, and eye makeup waterproof and transfer-resistant for 18 hours.',
      ingredients: 'Aloe Vera Leaf Juice, Green Tea Extract, Rice Silk Starch, Panthenol, Alcohol-Free Film-Forming Polymer.',
      benefits: ['18-hour humidity & sweat-resistant hold', 'Eliminates powdery cakey texture instantly', 'Ultra-fine micro-mist atomizer plus mirrored compact'],
      usage: 'Press compact gently over T-zone and mist 3–4 times in an X and T motion after completing makeup.',
      keywords: ['makeup fixer', 'setting spray', 'banana compact', 'midnight noir', 'long lasting'],
      status: 'Active',
      featured: false,
      bestSeller: false,
      newArrival: false,
      createdAt: '2026-12-05'
    },
    {
      id: 'NZP-619',
      sku: 'NZ-MK-619',
      name: 'HD Translucent Banana Loose Setting Powder — Golden Banana',
      brand: 'NAYZORA Veil',
      category: 'Makeup',
      subcategory: 'Setting Powder',
      productGroup: 'Face Powder',
      colorName: 'Golden Banana',
      colorHex: '#F0D388',
      price: 799,
      originalPrice: 999,
      image: 'src/assets/images/makeup_loose_powder_jar_1797498848858.jpg',
      gallery: ['src/assets/images/makeup_loose_powder_jar_1797498848858.jpg', 'src/assets/images/makeup_banana_compact_1796530070950.jpg'],
      rating: 4.9,
      reviewCount: 147,
      stock: 35,
      size: '20 g',
      description: 'Ultra-fine golden-banana loose baking & setting powder that brightens under-eye circles, locks concealer crease-free, and softens texture with a silk velvet puff.',
      ingredients: 'Oryza Sativa Starch, Silica Microspheres, Chamomile Extract, Golden Mineral Pigments.',
      benefits: ['Neutralizes dark under-eye undertones naturally', 'Locks concealer without caking or creasing', 'Comes with luxury ribboned velvet puff'],
      usage: 'Tap a light veil under eyes and jawline, wait 60 seconds, and dust away excess with a fluffy brush.',
      keywords: ['banana powder', 'loose powder', 'setting powder', 'baking powder', 'golden banana'],
      status: 'Active',
      featured: false,
      bestSeller: false,
      newArrival: false,
      createdAt: '2026-12-05'
    },
    {
      id: 'NZP-620',
      sku: 'NZ-MK-620',
      name: 'Teardrop Velvet Makeup Blender Sponges & Pro Brush Suite',
      brand: 'NAYZORA Tools',
      category: 'Makeup',
      subcategory: 'Makeup Sponge',
      productGroup: 'Makeup Blender Sponge',
      colorName: 'Hot Fuchsia Pink',
      colorHex: '#E91E63',
      price: 799,
      originalPrice: 1049,
      image: 'src/assets/images/makeup_sponges_brushes_1796530069509.jpg',
      gallery: ['src/assets/images/makeup_sponges_brushes_1796530069509.jpg', 'src/assets/images/women_beauty_tools_1796414837847.jpg'],
      rating: 4.9,
      reviewCount: 175,
      stock: 60,
      size: '3 Sponges + 5 Brushes',
      description: 'Plush latex-free teardrop beauty blenders paired with soft cruelty-free studio brushes for streak-free airbrushed liquid foundation, blush, and concealer blending.',
      ingredients: 'Hydrophilic Latex-Free Micro-Pore Polyurethane Foam & Ultra-Plush Vegan Taklon Bristles.',
      benefits: ['Minimal product absorption saves liquid foundation', 'Precision pointed tip reaches inner eye & nose corners', 'Washable and reusable for months'],
      usage: 'Dampen sponge before bouncing foundation seamlessly onto skin, and finish with studio brushes.',
      keywords: ['beauty blender', 'makeup sponge', 'makeup brushes', 'hot fuchsia'],
      status: 'Active',
      featured: false,
      bestSeller: false,
      newArrival: false,
      createdAt: '2026-12-05'
    },
    {
      id: 'NZP-625',
      sku: 'NZ-MK-625',
      name: 'Polka-Dot Beauty-On-The-Go Portable Vanity Case — Hot Fuchsia Polka',
      brand: 'NAYZORA Atelier',
      category: 'Makeup',
      subcategory: 'Makeup Organizer',
      productGroup: 'Vanity Makeup Case',
      colorName: 'Hot Fuchsia Polka',
      colorHex: '#E83E8C',
      price: 2499,
      originalPrice: 3199,
      image: 'src/assets/images/makeup_polka_vanity_1796530072011.jpg',
      gallery: ['src/assets/images/makeup_polka_vanity_1796530072011.jpg', 'src/assets/images/makeup_vanity_case_1796443492417.jpg'],
      rating: 4.9,
      reviewCount: 136,
      stock: 19,
      size: '28 × 20 × 12 cm',
      description: 'Statement Hot Fuchsia Pink & crisp white polka-dot hard-shell travel beauty vanity case with chrome clasp locks, built-in mirror, elastic brush holders, and spacious partitioned base.',
      ingredients: 'Reinforced Water-Resistant Hard Shell, Polished Chrome Handle & Locks, Velvet Wipe-Clean Dividers.',
      benefits: ['Built-in mirror transforms any tabletop into a dressing vanity', 'Sturdy metal handle and secure dual clasps for travel', 'Dedicated lid sleeves keep brushes upright and pristine'],
      usage: 'Organize palettes, lipsticks, and bottles neatly inside padded slots for weekend or bridal travel.',
      keywords: ['beauty on the go', 'vanity case', 'polka dot', 'makeup organizer', 'hot fuchsia'],
      status: 'Active',
      featured: false,
      bestSeller: false,
      newArrival: false,
      createdAt: '2026-12-05'
    },
    {
      id: 'NZP-626',
      sku: 'NZ-MK-626',
      name: 'High-Gloss Gel Nail Polish Duo — Ruby Crimson & Plum Wine',
      brand: 'NAYZORA Color',
      category: 'Makeup',
      subcategory: 'Nail Polish',
      productGroup: 'Nail Polish Duo',
      colorName: 'Ruby Crimson & Plum',
      colorHex: '#8E1B3A',
      price: 549,
      originalPrice: 699,
      image: 'src/assets/images/women_nail_care_1796414836287.jpg',
      gallery: ['src/assets/images/women_nail_care_1796414836287.jpg', 'src/assets/images/makeup_sponges_brushes_1796530069509.jpg'],
      rating: 4.8,
      reviewCount: 98,
      stock: 46,
      size: '2 × 10 ml',
      description: 'Chip-resistant 10-free gel-effect nail lacquer duo in gleaming Ruby Crimson and deep Plum Wine with rose-gold caps and wide curved salon brushes.',
      ingredients: '10-Free Breathable Lacquer Base, Vitamin E, Biotin, Almond Oil, High-Gloss Resin.',
      benefits: ['Mirror-like gel shine with zero UV lamp needed', '7-day chip-resistant festive wear', 'Wide fan brush coats nails in two smooth strokes'],
      usage: 'Apply two thin coats over clean dry nails and seal with top coat for salon-grade gloss.',
      keywords: ['nail polish', 'gel polish', 'ruby red', 'plum', 'manicure'],
      status: 'Active',
      featured: false,
      bestSeller: false,
      newArrival: false,
      createdAt: '2026-12-05'
    },
    {
      id: 'NZP-627',
      sku: 'NZ-SK-627',
      name: '4-Piece Minimalist Daily Facial Skincare Kit — Alabaster White',
      brand: 'NAYZORA Clinical',
      category: 'Skincare',
      subcategory: 'Skincare Kit',
      productGroup: 'Skincare Kit',
      colorName: 'Alabaster White',
      colorHex: '#ECEAE2',
      price: 2399,
      originalPrice: 2999,
      image: 'src/assets/images/skincare_white_4piece_1796530072036.jpg',
      gallery: ['src/assets/images/skincare_white_4piece_1796530072036.jpg', 'src/assets/images/skincare_korean_set_1796442175234.jpg'],
      rating: 4.9,
      reviewCount: 154,
      stock: 24,
      size: '4-Piece Complete Facial Kit',
      description: 'Architectural Alabaster White 4-step daily facial kit featuring N°1 Gentle Cleanser, N°2 Balance Toner, N°3 Botanical Amber Serum, and N°4 Nourish Barrier Moisturizer.',
      ingredients: 'Ceramide NP, Niacinamide 5%, Panthenol, Hyaluronic Acid, Centella Asiatica, Olive Squalane.',
      benefits: ['Numbered 1-to-4 routine simplifies morning & night skincare', 'Fragrance-free minimalist barrier-first formulas', 'Suits dry, sensitive, and combination skin'],
      usage: 'Follow N°1 Cleanser, N°2 Balance Toner, N°3 Botanical Serum, and N°4 Nourish Moisturizer AM & PM.',
      keywords: ['4-piece skincare', 'facial kit', 'skincare kit', 'alabaster white', 'minimalist'],
      status: 'Active',
      featured: false,
      bestSeller: false,
      newArrival: false,
      createdAt: '2026-12-05'
    },
    {
      id: 'NZP-628',
      sku: 'NZ-SK-628',
      name: 'Multi-Active Hydrating Niacinamide Serum — Periwinkle Sky Blue',
      brand: 'NAYZORA Clinical',
      category: 'Skincare',
      subcategory: 'Serum',
      productGroup: 'Facial Serum',
      colorName: 'Periwinkle Sky Blue',
      colorHex: '#89A8E0',
      price: 1249,
      originalPrice: 1549,
      image: 'src/assets/images/skincare_niacinamide_blue_1797501689593.jpg',
      gallery: ['src/assets/images/skincare_niacinamide_blue_1797501689593.jpg', 'src/assets/images/skincare_white_4piece_1796530072036.jpg'],
      rating: 4.9,
      reviewCount: 141,
      stock: 34,
      size: '30 ml',
      description: 'Frosted Periwinkle Sky Blue pump bottle housing a silky multi-active serum combining 10% niacinamide, blue tansy, peptides, and hyaluronic acid for plump glass-skin clarity.',
      ingredients: 'Niacinamide 10%, Acetyl Hexapeptide-8, Sodium Hyaluronate, Tanacetum Annuum Extract, Panthenol.',
      benefits: ['Visibly tightens pores and smooths uneven texture', 'Calms reactive redness with botanical blue tansy', 'Airless pump keeps actives potent to the last drop'],
      usage: 'Press 2 pumps onto clean damp face morning and evening before moisturizer.',
      keywords: ['multi-active serum', 'niacinamide', 'periwinkle blue', 'hydrating serum'],
      status: 'Active',
      featured: false,
      bestSeller: false,
      newArrival: true,
      createdAt: '2026-12-05'
    },

    // NEW GRAND RESERVE LAUNCHES ACROSS ALL 5 DEPARTMENTS (6)
    {
      id: 'NZP-195',
      sku: 'NZ-SK-195',
      name: 'Midnight Bakuchiol & Bio-Collagen Night Recovery Cream',
      brand: 'NAYZORA Clinical',
      category: 'Skincare',
      subcategory: 'Night Cream',
      productGroup: 'Night Cream',
      colorName: 'Plum Burgundy Reserve',
      colorHex: '#632840',
      price: 2199,
      originalPrice: 2799,
      qualityGrade: 'Grand Reserve',
      image: 'src/assets/images/skincare_bakuchiol_cream_1797521983122.jpg',
      gallery: ['src/assets/images/skincare_bakuchiol_cream_1797521983122.jpg', 'src/assets/images/skincare_moisturizer_jar_1796442174367.jpg'],
      rating: 5.0,
      reviewCount: 74,
      stock: 22,
      size: '50 ml',
      description: 'Velvet-cushioned overnight recovery cream formulated with 1.5% plant-derived bakuchiol, vegan bio-collagen peptides, and triple ceramides to visibly firm contours and restore glass-like bounce by morning.',
      ingredients: 'Bakuchiol 1.5%, Vegan Bio-Collagen Peptides, Ceramides NP/AP/EOP, Squalane, Madecassoside, Evening Primrose Oil.',
      benefits: ['Retinol-alternative overnight firming with zero irritation', 'Plumps fine dehydration lines and reinforces skin barrier', 'Triple-purified Grand Reserve small-batch formulation'],
      usage: 'Press a pearl-sized amount gently across face and neck every evening as the final seal in your skincare ritual.',
      keywords: ['bakuchiol', 'night cream', 'bio-collagen', 'anti-aging', 'grand reserve', 'new quality'],
      status: 'Active',
      featured: true,
      bestSeller: true,
      newArrival: true,
      createdAt: '2026-12-17'
    },
    {
      id: 'NZP-297',
      sku: 'NZ-MK-297',
      name: 'Champagne Pearl & Rose-Bronze Baked Highlighter Duo',
      brand: 'NAYZORA Couture',
      category: 'Makeup',
      subcategory: 'Highlighter',
      productGroup: 'Baked Highlighter',
      colorName: 'Champagne Pearl & Rose Bronze',
      colorHex: '#DEC2A2',
      price: 1699,
      originalPrice: 2149,
      qualityGrade: 'Grand Reserve',
      image: 'src/assets/images/makeup_champagne_highlighter_1797521984120.jpg',
      gallery: ['src/assets/images/makeup_champagne_highlighter_1797521984120.jpg', 'src/assets/images/makeup_blush_compact_1796442178828.jpg'],
      rating: 4.9,
      reviewCount: 61,
      stock: 26,
      size: '10 g',
      description: 'Slow-baked terracotta-tile illuminating powder duo infused with micronized Japanese pearl pigments, jojoba oil, and squalane for a seamless molten glass-skin sheen without chunky glitter.',
      ingredients: 'Synthetic Fluorphlogopite, Micro-Pearl Essence, Simmondsia Chinensis Oil, Plant Squalane, Tocopherol (Vitamin E).',
      benefits: ['Two complementary sunlit shades for fair to deep undertones', 'Talc-free buttery baked gel-powder texture melts into skin', 'Mirrored champagne-gold couture compact'],
      usage: 'Sweep a tapered fan brush across cheekbones, brow bone, collarbone, and inner eye corners.',
      keywords: ['highlighter', 'champagne', 'baked powder', 'illuminator', 'grand reserve'],
      status: 'Active',
      featured: false,
      bestSeller: true,
      newArrival: true,
      createdAt: '2026-12-17'
    },
    {
      id: 'NZP-304',
      sku: 'NZ-HC-304',
      name: 'Silk Peptide & Keratin Intensive Repair Hair Mask',
      brand: 'NAYZORA Botanics',
      category: 'Haircare',
      subcategory: 'Hair Mask',
      productGroup: 'Hair Mask',
      colorName: 'Botanical Sage Porcelain',
      colorHex: '#8FA896',
      price: 1399,
      originalPrice: 1749,
      qualityGrade: 'Grand Reserve',
      image: 'src/assets/images/haircare_keratin_mask_1797521982862.jpg',
      gallery: ['src/assets/images/haircare_keratin_mask_1797521982862.jpg', 'src/assets/images/haircare_shampoo_set_1796442177064.jpg'],
      rating: 4.9,
      reviewCount: 83,
      stock: 28,
      size: '250 ml',
      description: 'Deep salon-grade restorative hair masque blending hydrolyzed vegan keratin, silk peptides, and cold-pressed camellia butter to seal split cuticles and revive brittle strands in five minutes.',
      ingredients: 'Hydrolyzed Silk Peptides, Vegan Phytokeratin, Camellia Japonica Seed Butter, Argania Spinosa Oil, Panthenol B5.',
      benefits: ['Reduces breakage and frizz by up to 82% after one rinse', 'Zero heavy silicones, parabens, or mineral oils', 'Leaves curls and blowouts mirror-glossy and weightless'],
      usage: 'After shampooing, smooth generously through mid-lengths and ends. Leave for 5–10 minutes and rinse cool.',
      keywords: ['hair mask', 'keratin', 'silk peptide', 'hair repair', 'grand reserve'],
      status: 'Active',
      featured: true,
      bestSeller: true,
      newArrival: true,
      createdAt: '2026-12-17'
    },
    {
      id: 'NZP-305',
      sku: 'NZ-HC-305',
      name: 'Rosemary & Redensyl Botanical Scalp Density Serum',
      brand: 'NAYZORA Clinical',
      category: 'Haircare',
      subcategory: 'Scalp Serum',
      productGroup: 'Hair Serum',
      colorName: 'Emerald Apothecary',
      colorHex: '#2F684A',
      price: 1499,
      originalPrice: 1849,
      qualityGrade: 'Clinical Pro',
      image: 'src/assets/images/haircare_scalp_serum_1797521980205.jpg',
      gallery: ['src/assets/images/haircare_scalp_serum_1797521980205.jpg', 'src/assets/images/haircare_elixir_photo_1796184489600.jpg'],
      rating: 4.9,
      reviewCount: 69,
      stock: 24,
      size: '30 ml',
      description: 'Weightless water-based botanical scalp treatment powered by 3% Redensyl, rosemary leaf oil, caffeine, and niacinamide to nourish follicles and support fuller-looking hair density.',
      ingredients: 'Redensyl 3%, Rosmarinus Officinalis Leaf Extract, Procapil, Niacinamide, Biotinoyl Tripeptide-1, Green Tea EGCG.',
      benefits: ['Non-greasy leave-in water serum absorbs cleanly overnight', 'Energizes sluggish scalp micro-circulation', 'Dermatologist-evaluated clean clinical formulation'],
      usage: 'Part dry or damp hair in sections and massage 1–2 dropperfuls directly into scalp every evening. Do not rinse.',
      keywords: ['scalp serum', 'rosemary', 'hair density', 'hair growth', 'clinical pro'],
      status: 'Active',
      featured: false,
      bestSeller: false,
      newArrival: true,
      createdAt: '2026-12-17'
    },
    {
      id: 'NZP-402',
      sku: 'NZ-BB-402',
      name: 'Himalayan Pink Rose Crystal Sugar Body Polish & Oil Scrub',
      brand: 'NAYZORA Spa',
      category: 'Bath & Body',
      subcategory: 'Body Scrub',
      productGroup: 'Body Scrub',
      colorName: 'Himalayan Rose Quartz',
      colorHex: '#D88D97',
      price: 1149,
      originalPrice: 1449,
      qualityGrade: 'Grand Reserve',
      image: 'src/assets/images/bath_rose_scrub_1797521983416.jpg',
      gallery: ['src/assets/images/bath_rose_scrub_1797521983416.jpg', 'src/assets/images/bath_body_butter_photo_1796184491091.jpg'],
      rating: 4.9,
      reviewCount: 79,
      stock: 30,
      size: '226 g',
      description: 'Micro-crystal Himalayan pink mineral salt blended with raw cane sugar, cold-pressed rosehip oil, and crushed Damask rose petals to buff away dry texture and leave skin bathed in satin moisture.',
      ingredients: 'Sucrose, Himalayan Pink Salt Micro-Crystals, Rosa Canina Fruit Oil, Sweet Almond Oil, Damask Rose Petals, Vitamin E.',
      benefits: ['Dual-action exfoliation meets cold-pressed oil cocooning', 'Rinses silky-clean with zero gritty sink residue', 'Envelops bath rituals in natural crushed rose aroma'],
      usage: 'Massage gently in circular motions onto damp skin in the shower twice weekly, then rinse warm.',
      keywords: ['body scrub', 'body polish', 'rose scrub', 'himalayan pink', 'grand reserve'],
      status: 'Active',
      featured: true,
      bestSeller: true,
      newArrival: true,
      createdAt: '2026-12-17'
    },
    {
      id: 'NZP-517',
      sku: 'NZ-FR-517',
      name: 'Oud & Damask Rose Grand Reserve Extrait de Parfum',
      brand: 'NAYZORA Parfums',
      category: 'Fragrance',
      subcategory: "Women's Extrait de Parfum",
      productGroup: 'Luxury Extrait',
      colorName: 'Smoked Amber Crystal',
      colorHex: '#9E5834',
      price: 3899,
      originalPrice: 4699,
      qualityGrade: 'Grand Reserve',
      image: 'src/assets/images/perfume_oud_velvet_1797521987505.jpg',
      gallery: ['src/assets/images/perfume_oud_velvet_1797521987505.jpg', 'src/assets/images/women_rose_perfume_1797441827959.jpg'],
      rating: 5.0,
      reviewCount: 92,
      stock: 14,
      size: '100 ml (32% Extrait)',
      description: 'An opulent haute parfum macerated at 32% extrait concentration uniting velvet Taif and Damask rose absolutes with smoked agarwood oud, saffron threads, and warm labdanum amber.',
      ingredients: 'Organic Grain Alcohol, 32% Pure Extrait Oil (Rosa Damascena Absolute, Aquilaria Agallocha Oud, Saffron Accord, Amber Resin).',
      benefits: ['18+ hour couture sillage crafted in micro-batch runs', 'Sculpted faceted smoked-amber crystal collector flacon', 'IFRA-certified pinnacle Grand Reserve fragrance'],
      usage: 'Mist once on warm pulse points—inner wrists and neck—letting botanical oils bloom naturally without rubbing.',
      keywords: ['oud perfume', 'damask rose', 'extrait de parfum', 'perfume women', 'grand reserve'],
      status: 'Active',
      featured: true,
      bestSeller: true,
      newArrival: true,
      createdAt: '2026-12-17'
    },
    {
      id: 'NZP-196',
      sku: 'NZ-SK-196',
      name: 'Emerald Camellia & Copper Peptide Reserve Cream',
      brand: 'NAYZORA Atelier',
      category: 'Skincare',
      subcategory: 'Night Cream',
      productGroup: 'Reserve Recovery Cream',
      colorName: 'Emerald Frosted Glass',
      colorHex: '#1F5C45',
      price: 2499,
      originalPrice: 2999,
      qualityGrade: 'Grand Reserve',
      image: 'src/assets/images/nz_caviar_peptide_cream_1797832897118.jpg',
      gallery: ['src/assets/images/nz_caviar_peptide_cream_1797832897118.jpg', 'src/assets/images/skincare_moisturizer_jar_1796442174367.jpg'],
      rating: 5.0,
      reviewCount: 74,
      stock: 18,
      size: '50 ml + Gold Spatula',
      description: 'Velvety overnight botanical reserve cream combining cold-pressed white camellia seed oil, 2% copper tripeptide-1, and triple biomimetic ceramides inside a weighted emerald frosted glass jar.',
      ingredients: 'Camellia Japonica Seed Oil, Copper Tripeptide-1 (2%), Ceramides NP/AP/EOP, Squalane, Ectoin, Panthenol B5.',
      benefits: ['Visibly firms and smooths overnight recovery lines', 'Weighted emerald frosted glass jar with brass spatula', 'Restores resilient barrier hydration for 72 hours'],
      usage: 'Warm a pearl-sized scoop between fingertips and press gently onto cleansed face and neck each evening.',
      keywords: ['emerald cream', 'copper peptide', 'camellia', 'night cream', 'grand reserve', 'anti aging'],
      status: 'Active',
      featured: true,
      bestSeller: true,
      newArrival: true,
      createdAt: '2026-12-19'
    },
    {
      id: 'NZP-298',
      sku: 'NZ-MK-298',
      name: 'Velour Rosewood Plumping Peptide Lip Elixir',
      brand: 'NAYZORA Color',
      category: 'Makeup',
      subcategory: 'Lip Gloss',
      productGroup: 'Treatment Lip Elixir',
      colorName: 'Velour Rosewood',
      colorHex: '#9E4D57',
      price: 1099,
      originalPrice: 1349,
      qualityGrade: 'Couture Atelier',
      image: 'src/assets/images/nz_velvet_lip_elixir_1797832952197.jpg',
      gallery: ['src/assets/images/nz_velvet_lip_elixir_1797832952197.jpg', 'src/assets/images/women_lip_products_1796414835234.jpg'],
      rating: 4.9,
      reviewCount: 88,
      stock: 28,
      size: '6 ml Square Crystal Tube',
      description: 'Cushiony rosewood-berry tinted lip treatment oil infused with biomimetic plumping peptides, rosehip seed oil, and mirror-shine botanical esters for non-sticky glass fullness.',
      ingredients: 'Rosa Canina Seed Oil, Palmitoyl Tripeptide-1, Shea Butter Esters, Squalane, Vitamin E, Mineral Iron Oxides.',
      benefits: ['Delivers mirror-glass tint with zero stickiness', 'Visibly plumps and softens dry lip lines', 'Weighted square crystal tube with sculpted gold cap'],
      usage: 'Swipe generously over bare lips for luminous rosewood care or layer over matte lipstick for dimensional shine.',
      keywords: ['lip elixir', 'lip oil', 'rosewood', 'peptide lip gloss', 'couture atelier'],
      status: 'Active',
      featured: true,
      bestSeller: true,
      newArrival: true,
      createdAt: '2026-12-19'
    },
    {
      id: 'NZP-403',
      sku: 'NZ-BB-403',
      name: 'Amber Neroli & Orange Blossom Silk Bath Oil',
      brand: 'NAYZORA Spa',
      category: 'Bath & Body',
      subcategory: 'Body Oil',
      productGroup: 'Botanical Bath Oil',
      colorName: 'Amber Apothecary',
      colorHex: '#B67B2B',
      price: 1649,
      originalPrice: 1999,
      qualityGrade: 'Grand Reserve',
      image: 'src/assets/images/nz_neroli_bath_oil_1797832953136.jpg',
      gallery: ['src/assets/images/nz_neroli_bath_oil_1797832953136.jpg', 'src/assets/images/bath_body_butter_photo_1796184491091.jpg'],
      rating: 4.9,
      reviewCount: 61,
      stock: 20,
      size: '200 ml Amber Flacon',
      description: 'Cold-pressed sweet almond, jojoba, and Sicilian neroli blossom bath and body elixir that transforms warm shower steam into a tranquil botanical spa ritual leaving skin satin-luminous.',
      ingredients: 'Prunus Amygdalus Dulcis Oil, Simmondsia Chinensis Oil, Citrus Aurantium Neroli Oil, Tocopherol Vitamin E, Marula Oil.',
      benefits: ['Locks in silky moisture immediately after bathing', 'Delicate sunlit orange blossom & neroli aroma', 'Fluted amber apothecary glass with brushed gold pump'],
      usage: 'Smooth onto damp skin after showering or drizzle two pumps beneath warm running bathwater.',
      keywords: ['bath oil', 'body oil', 'neroli', 'orange blossom', 'spa', 'grand reserve'],
      status: 'Active',
      featured: true,
      bestSeller: true,
      newArrival: true,
      createdAt: '2026-12-19'
    },
    {
      id: 'NZP-518',
      sku: 'NZ-FR-518',
      name: 'Safran Rubis & Damask Rose Extrait de Parfum',
      brand: 'NAYZORA Parfums',
      category: 'Fragrance',
      subcategory: "Women's Extrait de Parfum",
      productGroup: 'Ruby Extrait',
      colorName: 'Garnet Ruby Crystal',
      colorHex: '#7A1F28',
      price: 3899,
      originalPrice: 4699,
      qualityGrade: 'Grand Reserve',
      image: 'src/assets/images/nz_damask_saffron_extrait_1797832953960.jpg',
      gallery: ['src/assets/images/nz_damask_saffron_extrait_1797832953960.jpg', 'src/assets/images/perfume_oud_velvet_1797521987505.jpg'],
      rating: 5.0,
      reviewCount: 79,
      stock: 15,
      size: '100 ml (34% Extrait)',
      description: 'Collectors ruby-garnet extrait de parfum steeped with Kashmiri saffron threads, velvet damask rose petals, toasted cardamom, and luminous golden amber resin for commanding evening elegance.',
      ingredients: 'Organic Grain Alcohol, 34% Pure Extrait Oil (Kashmiri Saffron, Rosa Damascena Absolute, Amber Resin, Cardamom, Cedarwood).',
      benefits: ['20+ hour couture sillage in 34% extrait strength', 'Ruby-garnet crystal flacon with octagonal gold stopper', 'Small-batch aged for opulent warmth and clarity'],
      usage: 'Mist lightly over wrists, collarbone, and scarf from six inches away for a luminous trail.',
      keywords: ['saffron perfume', 'ruby extrait', 'damask rose', 'perfume women', 'grand reserve'],
      status: 'Active',
      featured: true,
      bestSeller: true,
      newArrival: true,
      createdAt: '2026-12-20'
    },
    {
      id: 'NZP-197',
      sku: 'NZ-SK-197',
      name: 'Kashmiri Saffron & Gold Peptide Illuminating Eye Serum',
      brand: 'NAYZORA Atelier',
      category: 'Skincare',
      subcategory: 'Eye Cream',
      productGroup: 'Eye Recovery Serum',
      colorName: 'Amber Gold Frosted',
      colorHex: '#C8922E',
      price: 1899,
      originalPrice: 2299,
      qualityGrade: 'Grand Reserve',
      image: 'src/assets/images/nz_saffron_eye_serum_1797834169034.jpg',
      gallery: ['src/assets/images/nz_saffron_eye_serum_1797834169034.jpg', 'src/assets/images/skincare_serum_photo_1796184487761.jpg'],
      rating: 4.9,
      reviewCount: 68,
      stock: 22,
      size: '15 ml Cooling Roller',
      description: 'Silky illuminating eye elixir infused with Kashmiri saffron stigma extract, cooling tri-peptides, and botanical caffeine to visibly brighten dark circles and de-puff tired mornings.',
      ingredients: 'Crocus Sativus Extract, Acetyl Hexapeptide-8, Green Coffee Caffeine, Niacinamide 3%, Hyaluronic Acid, Jasmine Distillate.',
      benefits: ['Brightens under-eye shadows & fatigue', 'Cooling brushed-gold applicator de-puffs instantly', 'Featherlight fast-absorbing base under concealer'],
      usage: 'Glide gently along the orbital bone morning and night, tapping excess lightly with your ring finger.',
      keywords: ['eye serum', 'saffron', 'peptide eye cream', 'dark circles', 'grand reserve'],
      status: 'Active',
      featured: true,
      bestSeller: true,
      newArrival: true,
      createdAt: '2026-12-20'
    },
    {
      id: 'NZP-299',
      sku: 'NZ-MK-299',
      name: 'Porcelain Veil SPF 40 Radiant Cushion Compact',
      brand: 'NAYZORA Color',
      category: 'Makeup',
      subcategory: 'Foundation',
      productGroup: 'Cushion Foundation',
      colorName: 'Pearl Champagne Ivory',
      colorHex: '#E8D9C5',
      price: 1799,
      originalPrice: 2199,
      qualityGrade: 'Couture Atelier',
      image: 'src/assets/images/nz_silk_cushion_compact_1797834167787.jpg',
      gallery: ['src/assets/images/nz_silk_cushion_compact_1797834167787.jpg', 'src/assets/images/women_face_makeup_1796414833473.jpg'],
      rating: 4.9,
      reviewCount: 83,
      stock: 24,
      size: '15 g Compact + Plush Puff',
      description: 'Luminous serum-in-cushion foundation encased in pearl-ivory and brushed gold offering buildable second-skin radiance, niacinamide brightening, and broad-spectrum SPF 40.',
      ingredients: 'Niacinamide, Squalane, Mineral Zinc Oxide SPF 40, Centella Asiatica, Silk Micro-Pearls, Hyaluronic Acid.',
      benefits: ['Breathable satin glass-skin coverage in seconds', 'Plush rubycell puff & built-in mirror for touch-ups', 'Broad-spectrum SPF 40 daily radiance shield'],
      usage: 'Press the plush puff gently into the cushion and bounce across face from center outward.',
      keywords: ['cushion foundation', 'compact', 'spf 40', 'porcelain veil', 'couture atelier'],
      status: 'Active',
      featured: true,
      bestSeller: true,
      newArrival: true,
      createdAt: '2026-12-20'
    },
    {
      id: 'NZP-306',
      sku: 'NZ-HR-306',
      name: 'White Camellia & Silk Keratin Hair Perfume Mist',
      brand: 'NAYZORA Botanics',
      category: 'Haircare',
      subcategory: 'Hair Mist',
      productGroup: 'Botanical Hair Mist',
      colorName: 'Blush Champagne Frost',
      colorHex: '#EAD5D1',
      price: 1199,
      originalPrice: 1499,
      qualityGrade: 'Botanical Reserve',
      image: 'src/assets/images/nz_camellia_hair_mist_1797834167786.jpg',
      gallery: ['src/assets/images/nz_camellia_hair_mist_1797834167786.jpg', 'src/assets/images/haircare_elixir_photo_1796184489600.jpg'],
      rating: 4.9,
      reviewCount: 54,
      stock: 26,
      size: '75 ml Fine Atomizer',
      description: 'Alcohol-free botanical hair fragrance mist enriched with cold-pressed white camellia oil, plant keratin peptides, and panthenol to impart weightless shine and a crisp floral veil.',
      ingredients: 'Aqua, Camellia Japonica Seed Oil, Hydrolyzed Plant Keratin, Panthenol B5, White Blossom Botanical Accord, Vitamin E.',
      benefits: ['Alcohol-free sheen without drying or weighing hair', 'Tames static flyaways with silky veil softness', 'Delicate all-day camellia & white silk scent'],
      usage: 'Mist generously onto dry hair lengths or lightly across your hairbrush before styling.',
      keywords: ['hair mist', 'hair perfume', 'camellia', 'keratin', 'botanical reserve'],
      status: 'Active',
      featured: true,
      bestSeller: true,
      newArrival: true,
      createdAt: '2026-12-20'
    },
    {
      id: 'NZP-519',
      sku: 'NZ-FR-519',
      name: 'Iris Velours & White Tea Extrait de Parfum',
      brand: 'NAYZORA Parfums',
      category: 'Fragrance',
      subcategory: "Women's Extrait de Parfum",
      productGroup: 'Amethyst Extrait',
      colorName: 'Amethyst Violet Crystal',
      colorHex: '#9C8BBF',
      price: 3699,
      originalPrice: 4499,
      qualityGrade: 'Grand Reserve',
      image: 'src/assets/images/nz_iris_violet_parfum_1797834169584.jpg',
      gallery: ['src/assets/images/nz_iris_violet_parfum_1797834169584.jpg', 'src/assets/images/perfume_peony_cristal_1797498846773.jpg'],
      rating: 5.0,
      reviewCount: 65,
      stock: 16,
      size: '100 ml (30% Extrait)',
      description: 'Ethereal sunlit floral-woody extrait blending powdery Florentine iris butter, serene silver-tip white tea leaves, pear blossom, and luminous white cedar musk inside an architectural amethyst flacon.',
      ingredients: 'Organic Grain Alcohol, 30% Pure Extrait Oil (Florentine Iris Pallida, White Tea Accord, Pear Blossom, White Cedar, Ambrette Musk).',
      benefits: ['Airy 16-hour signature floral-powdery sillage', 'Faceted amethyst crystal bottle with sculpted gold cap', 'Small-batch aged Grand Reserve fine fragrance'],
      usage: 'Spritz twice on collarbones and wrists for a soft, luminous cloud that lasts from morning to evening.',
      keywords: ['iris perfume', 'white tea', 'violet crystal', 'extrait de parfum', 'perfume women', 'grand reserve'],
      status: 'Active',
      featured: true,
      bestSeller: true,
      newArrival: true,
      createdAt: '2026-12-20'
    },

    // ========================================================================
    // USER-PROVIDED WINTER COLLECTION — Image 2: Winter Makeup Step by Step
    // ========================================================================
    {
      id: 'NZP-701',
      sku: 'NZ-WN-701',
      name: 'Cetaphil Gentle Skin Cleanser',
      brand: 'Cetaphil',
      category: 'Skincare',
      subcategory: 'Cleanser',
      price: 399,
      originalPrice: 449,
      qualityGrade: 'Daily Essential',
      image: 'assets/images/winter-products/w2_01_cetaphil_cleanser.png',
      gallery: ['assets/images/winter-products/w2_01_cetaphil_cleanser.png'],
      rating: 4.8,
      reviewCount: 112,
      stock: 48,
      size: '125 ml',
      description: 'Dermatologist-recommended creamy, non-foaming winter face cleanser that removes dirt and light makeup while maintaining skin hydration for 48 hours.',
      ingredients: 'Aqua, Glycerin, Cetearyl Alcohol, Panthenol, Niacinamide, Pantolactone, Xanthan Gum.',
      benefits: ['Defends against dryness and irritation', 'Soap-free, fragrance-free pH-balanced formula', 'Ideal for sensitive and dry winter skin'],
      usage: 'Apply gently to face and massage; rinse with lukewarm water or wipe clean with a soft cloth.',
      keywords: ['winter', 'cleanser', 'cetaphil', 'gentle', 'sensitive', 'step 01'],
      status: 'Active',
      featured: false,
      bestSeller: true,
      newArrival: true,
      createdAt: '2026-12-20'
    },
    {
      id: 'NZP-702',
      sku: 'NZ-WN-702',
      name: 'FARMACY Rose Water Hydrating Toner',
      brand: 'FARMACY',
      category: 'Skincare',
      subcategory: 'Toner',
      price: 1299,
      originalPrice: 1599,
      qualityGrade: 'Botanical Reserve',
      image: 'assets/images/winter-products/w2_02_farmacy_rose_toner.png',
      gallery: ['assets/images/winter-products/w2_02_farmacy_rose_toner.png'],
      rating: 4.8,
      reviewCount: 74,
      stock: 26,
      size: '150 ml',
      description: 'Soothing botanical rose water toner that refreshes dehydrated skin, balances pH after cleansing, and prepares the complexion for serum layering.',
      ingredients: 'Rosa Damascena Flower Water, Glycerin, Panthenol, Sodium Hyaluronate, Aloe Barbadensis Leaf Juice.',
      benefits: ['Instantly calms winter tightness', 'Adds a lightweight layer of floral hydration', 'Refines look of pores before makeup'],
      usage: 'Sweep over cleansed skin with a cotton pad or press directly into cheeks with clean palms.',
      keywords: ['winter', 'toner', 'farmacy', 'rose water', 'hydrating', 'step 02'],
      status: 'Active',
      featured: false,
      bestSeller: false,
      newArrival: true,
      createdAt: '2026-12-20'
    },
    {
      id: 'NZP-703',
      sku: 'NZ-WN-703',
      name: 'The Ordinary Hyaluronic Acid 2% + B5 Serum',
      brand: 'The Ordinary',
      category: 'Skincare',
      subcategory: 'Serum',
      price: 899,
      originalPrice: 1099,
      qualityGrade: 'Clinical Pro',
      image: 'assets/images/winter-products/w2_03_ordinary_serum.png',
      gallery: ['assets/images/winter-products/w2_03_ordinary_serum.png'],
      rating: 4.9,
      reviewCount: 164,
      stock: 39,
      size: '30 ml',
      description: 'Multi-depth hydrating serum combining five forms of hyaluronic acid with pro-vitamin B5 to visibly plump dry winter skin.',
      ingredients: 'Aqua, Sodium Hyaluronate, Hydrolyzed Hyaluronic Acid, Panthenol, Ahnfeltiopsis Concinna Extract, Propanediol.',
      benefits: ['Plumps fine dehydration lines instantly', 'Supports resilient winter skin barrier', 'Layers smoothly under creams and foundation'],
      usage: 'Apply a few drops to damp face morning and evening before heavier creams.',
      keywords: ['winter', 'serum', 'the ordinary', 'hyaluronic acid', 'b5', 'step 03'],
      status: 'Active',
      featured: true,
      bestSeller: true,
      newArrival: true,
      createdAt: '2026-12-20'
    },
    {
      id: 'NZP-704',
      sku: 'NZ-WN-704',
      name: "POND'S Super Light Gel Oil-Free Moisturizer",
      brand: "POND'S",
      category: 'Skincare',
      subcategory: 'Moisturizer',
      price: 349,
      originalPrice: 425,
      qualityGrade: 'Daily Essential',
      image: 'assets/images/winter-products/w2_04_ponds_gel_moisturizer.png',
      gallery: ['assets/images/winter-products/w2_04_ponds_gel_moisturizer.png'],
      rating: 4.7,
      reviewCount: 148,
      stock: 54,
      size: '100 ml',
      description: 'Fast-absorbing hyaluronic acid and vitamin E gel moisturizer delivering 24-hour hydration with a non-sticky fresh glow.',
      ingredients: 'Aqua, Glycerin, Sodium Hyaluronate, Tocopheryl Acetate (Vitamin E), Dimethicone, Niacinamide.',
      benefits: ['Locks in moisture without heaviness', 'Preps smooth dewy base for winter makeup', 'Suitable for normal, combination, and oily skin'],
      usage: 'Smooth evenly over face and neck morning and night after serum.',
      keywords: ['winter', 'moisturizer', 'ponds', 'gel', 'hyaluronic', 'step 04'],
      status: 'Active',
      featured: false,
      bestSeller: true,
      newArrival: true,
      createdAt: '2026-12-20'
    },
    {
      id: 'NZP-705',
      sku: 'NZ-WN-705',
      name: 'Minimalist SPF 50 PA++++ Sunscreen',
      brand: 'Minimalist',
      category: 'Skincare',
      subcategory: 'Sunscreen',
      price: 399,
      originalPrice: 449,
      qualityGrade: 'Clinical Pro',
      image: 'assets/images/winter-products/w2_05_minimalist_spf50.png',
      gallery: ['assets/images/winter-products/w2_05_minimalist_spf50.png'],
      rating: 4.8,
      reviewCount: 131,
      stock: 42,
      size: '50 g',
      description: 'Broad-spectrum winter sunscreen powered by four modern UV filters and multivitamins for zero white-cast daily protection.',
      ingredients: 'Aqua, Ethylhexyl Methoxycinnamate, Butyl Methoxydibenzoylmethane, Niacinamide, Vitamin A, Vitamin B5, Vitamin E.',
      benefits: ['SPF 50 PA++++ UVA/UVB protection', 'Zero white cast with natural satin finish', 'Nourishes skin with vitamins A, B3, B5, E, and F'],
      usage: 'Apply two finger-lengths evenly over face and neck 15 minutes before sun exposure.',
      keywords: ['winter', 'sunscreen', 'minimalist', 'spf 50', 'pa++++', 'step 05'],
      status: 'Active',
      featured: false,
      bestSeller: true,
      newArrival: true,
      createdAt: '2026-12-20'
    },
    {
      id: 'NZP-706',
      sku: 'NZ-WN-706',
      name: 'LANEIGE Lip Sleeping Mask — Berry',
      brand: 'LANEIGE',
      category: 'Skincare',
      subcategory: 'Lip Care',
      price: 1420,
      originalPrice: 1650,
      qualityGrade: 'Couture Atelier',
      image: 'assets/images/winter-products/w2_06_laneige_lip_mask.png',
      gallery: ['assets/images/winter-products/w2_06_laneige_lip_mask.png'],
      rating: 4.9,
      reviewCount: 196,
      stock: 30,
      size: '20 g',
      description: 'Cult-favorite overnight berry lip balm mask rich in vitamin C and antioxidants to melt away winter flakes for pillowy-soft lips.',
      ingredients: 'Berry Fruit Complex, Murumuru Butter, Shea Butter, Vitamin C, Coconut Oil, Carnauba Wax.',
      benefits: ['Softens dry, chapped winter lips overnight', 'Doubles as a glossy daytime lip balm', 'Antioxidant berry extract boosts smoothness'],
      usage: 'Smooth a generous layer onto lips before bedtime or apply lightly under lipstick.',
      keywords: ['winter', 'lip balm', 'laneige', 'sleeping mask', 'berry', 'step 06'],
      status: 'Active',
      featured: true,
      bestSeller: true,
      newArrival: true,
      createdAt: '2026-12-20'
    },
    {
      id: 'NZP-707',
      sku: 'NZ-WN-707',
      name: 'e.l.f. Power Grip Primer',
      brand: 'e.l.f.',
      category: 'Makeup',
      subcategory: 'Primer',
      price: 1050,
      originalPrice: 1250,
      qualityGrade: 'Botanical Reserve',
      image: 'assets/images/winter-products/w2_07_elf_power_grip_primer.png',
      gallery: ['assets/images/winter-products/w2_07_elf_power_grip_primer.png'],
      rating: 4.8,
      reviewCount: 118,
      stock: 35,
      size: '24 ml',
      description: 'Hydrating gel-based gripping primer infused with hyaluronic acid that locks makeup in place while leaving a fresh dewy glow.',
      ingredients: 'Aqua, Butylene Glycol, Glycerin, Sodium Hyaluronate, Niacinamide, Peg-150 Distearate.',
      benefits: ['Grips foundation smoothly all day', 'Hydrates dry patches with hyaluronic acid', 'Translucent finish flatters every skin tone'],
      usage: 'Pat evenly onto face after skincare and wait 30 seconds before foundation.',
      keywords: ['winter', 'primer', 'elf', 'power grip', 'hydrating', 'step 07'],
      status: 'Active',
      featured: false,
      bestSeller: true,
      newArrival: true,
      createdAt: '2026-12-20'
    },
    {
      id: 'NZP-708',
      sku: 'NZ-WN-708',
      name: 'Maybelline Fit Me Matte + Poreless Foundation — 220',
      brand: 'Maybelline',
      category: 'Makeup',
      subcategory: 'Foundation',
      price: 549,
      originalPrice: 649,
      qualityGrade: 'Daily Essential',
      image: 'assets/images/winter-products/w2_08_maybelline_foundation.png',
      gallery: ['assets/images/winter-products/w2_08_maybelline_foundation.png'],
      rating: 4.7,
      reviewCount: 185,
      stock: 46,
      size: '30 ml',
      description: 'Lightweight liquid foundation in Natural Beige (220) with micro-powders that refine pores and deliver smooth, natural everyday coverage.',
      ingredients: 'Aqua, Cyclohexasiloxane, Glycerin, Dimethicone, Kaolin Clay, Tocopherol.',
      benefits: ['Seamless natural matte-satin coverage', 'Buildable shade 220 Natural Beige finish', 'Non-comedogenic dermatologist-tested formula'],
      usage: 'Blend from center of face outward with a damp sponge or foundation brush.',
      keywords: ['winter', 'foundation', 'maybelline', 'fit me', '220', 'step 08'],
      status: 'Active',
      featured: false,
      bestSeller: true,
      newArrival: true,
      createdAt: '2026-12-20'
    },
    {
      id: 'NZP-709',
      sku: 'NZ-WN-709',
      name: 'Maybelline Fit Me Liquid Concealer',
      brand: 'Maybelline',
      category: 'Makeup',
      subcategory: 'Concealer',
      price: 499,
      originalPrice: 575,
      qualityGrade: 'Daily Essential',
      image: 'assets/images/winter-products/w2_09_maybelline_concealer.png',
      gallery: ['assets/images/winter-products/w2_09_maybelline_concealer.png'],
      rating: 4.7,
      reviewCount: 132,
      stock: 40,
      size: '6.8 ml',
      description: 'Oil-free, crease-resistant liquid concealer that brightens dark under-eyes and camouflages redness without caking in dry weather.',
      ingredients: 'Aqua, Cyclopentasiloxane, Glycerin, Chamomilla Recutita Extract, Tocopherol.',
      benefits: ['Natural skin-like brightening coverage', 'Does not settle into fine winter lines', 'Precision doe-foot wand for quick touch-ups'],
      usage: 'Dot under eyes and on blemishes, then gently tap with ring finger or damp sponge.',
      keywords: ['winter', 'concealer', 'maybelline', 'fit me', 'brightening', 'step 09'],
      status: 'Active',
      featured: false,
      bestSeller: false,
      newArrival: true,
      createdAt: '2026-12-20'
    },
    {
      id: 'NZP-710',
      sku: 'NZ-WN-710',
      name: 'Maybelline Fit Me Matte + Poreless Compact Powder',
      brand: 'Maybelline',
      category: 'Makeup',
      subcategory: 'Setting Powder',
      price: 299,
      originalPrice: 349,
      qualityGrade: 'Daily Essential',
      image: 'assets/images/winter-products/w2_10_maybelline_powder.png',
      gallery: ['assets/images/winter-products/w2_10_maybelline_powder.png'],
      rating: 4.6,
      reviewCount: 119,
      stock: 52,
      size: '8 g',
      description: 'Finely milled pressed setting powder that softly blurs pores and keeps T-zone makeup fresh and transfer-free.',
      ingredients: 'Talc, Perlite, Dimethicone, Ethylhexyl Methoxycinnamate, Caprylyl Glycol.',
      benefits: ['Soft-focus pore blurring finish', 'Portable mirrored compact with puff', 'Controls shine around nose and forehead'],
      usage: 'Lightly press over concealer and T-zone with a fluffy brush or puff.',
      keywords: ['winter', 'setting powder', 'compact', 'maybelline', 'fit me', 'step 10'],
      status: 'Active',
      featured: false,
      bestSeller: false,
      newArrival: true,
      createdAt: '2026-12-20'
    },
    {
      id: 'NZP-711',
      sku: 'NZ-WN-711',
      name: 'NYX Wonder Stick Dual-Ended Contour',
      brand: 'NYX Professional Makeup',
      category: 'Makeup',
      subcategory: 'Contour',
      price: 899,
      originalPrice: 1099,
      qualityGrade: 'Botanical Reserve',
      image: 'assets/images/winter-products/w2_11_nyx_wonder_stick.png',
      gallery: ['assets/images/winter-products/w2_11_nyx_wonder_stick.png'],
      rating: 4.8,
      reviewCount: 92,
      stock: 28,
      size: '8 g',
      description: 'Creamy, blendable dual-ended sculpting stick enriched with hyaluronic acid for soft, hydrated winter facial definition.',
      ingredients: 'Ricinus Communis Seed Oil, Squalane, Sodium Hyaluronate, Jojoba Esters, Tocopherol.',
      benefits: ['Silky cream texture melts effortlessly into skin', 'Sculpts cheekbones, jawline, and nose bridge', 'Hydrating formula never looks patchy'],
      usage: 'Glide beneath cheekbones and blend upward with a damp sponge or angled brush.',
      keywords: ['winter', 'contour', 'nyx', 'wonder stick', 'cream sculpt', 'step 11'],
      status: 'Active',
      featured: false,
      bestSeller: false,
      newArrival: true,
      createdAt: '2026-12-20'
    },
    {
      id: 'NZP-712',
      sku: 'NZ-WN-712',
      name: 'Swiss Beauty Baked Blusher — Rose Flush',
      brand: 'Swiss Beauty',
      category: 'Makeup',
      subcategory: 'Blush',
      price: 349,
      originalPrice: 429,
      qualityGrade: 'Daily Essential',
      image: 'assets/images/winter-products/w2_12_swiss_beauty_blush.png',
      gallery: ['assets/images/winter-products/w2_12_swiss_beauty_blush.png'],
      rating: 4.7,
      reviewCount: 105,
      stock: 38,
      size: '7 g',
      description: 'Silky micro-milled baked blush delivering a luminous rose-petal flush that awakens dull winter complexions.',
      ingredients: 'Mica, Talc, Squalane, Simmondsia Chinensis Seed Oil, Tocopheryl Acetate.',
      benefits: ['Buildable soft-focus rose glow', 'Blends smoothly over cream or powder base', 'Long-wearing color payoff all day'],
      usage: 'Sweep onto apples of cheeks and blend softly toward temples.',
      keywords: ['winter', 'blush', 'swiss beauty', 'rose flush', 'cheek', 'step 12'],
      status: 'Active',
      featured: false,
      bestSeller: false,
      newArrival: true,
      createdAt: '2026-12-20'
    },
    {
      id: 'NZP-713',
      sku: 'NZ-WN-713',
      name: 'Makeup Revolution Reloaded Highlighter',
      brand: 'Makeup Revolution',
      category: 'Makeup',
      subcategory: 'Highlighter',
      price: 599,
      originalPrice: 699,
      qualityGrade: 'Botanical Reserve',
      image: 'assets/images/winter-products/w2_13_revolution_highlighter.png',
      gallery: ['assets/images/winter-products/w2_13_revolution_highlighter.png'],
      rating: 4.8,
      reviewCount: 97,
      stock: 31,
      size: '10 g',
      description: 'Champagne-pearl baked highlighter that catches winter light for a silky, lit-from-within radiance without chunky glitter.',
      ingredients: 'Mica, Dimethicone, Synthetic Fluorphlogopite, Squalane, Tocopherol.',
      benefits: ['Intense silky champagne sheen', 'Seamless melted-into-skin finish', 'Ideal for cheekbones, brow bone, and cupid’s bow'],
      usage: 'Dust lightly onto high points of the face using a fan or tapered highlighter brush.',
      keywords: ['winter', 'highlighter', 'revolution', 'champagne', 'glow', 'step 13'],
      status: 'Active',
      featured: false,
      bestSeller: true,
      newArrival: true,
      createdAt: '2026-12-20'
    },
    {
      id: 'NZP-714',
      sku: 'NZ-WN-714',
      name: '9-Pan Neutral Rose Eyeshadow Palette',
      brand: 'NAYZORA Color',
      category: 'Makeup',
      subcategory: 'Eyeshadow',
      price: 799,
      originalPrice: 999,
      qualityGrade: 'Couture Atelier',
      image: 'assets/images/winter-products/w2_14_eyeshadow_palette.png',
      gallery: ['assets/images/winter-products/w2_14_eyeshadow_palette.png'],
      rating: 4.8,
      reviewCount: 83,
      stock: 29,
      size: '9 × 1.2 g',
      description: 'Curated 9-shade neutral rose and warm cocoa eyeshadow palette blending velvety mattes with pearlescent shimmers for soft winter looks.',
      ingredients: 'Mica, Silica, Boron Nitride, Squalane, Dimethicone, Tocopheryl Acetate.',
      benefits: ['Rich one-swipe pigment with minimal fallout', 'Effortless day-to-evening warm rose harmonies', 'Travel-friendly slim square compact'],
      usage: 'Apply a neutral matte through the crease and tap shimmer shades onto center lid.',
      keywords: ['winter', 'eyeshadow', 'palette', 'neutral', 'rose', 'step 14'],
      status: 'Active',
      featured: false,
      bestSeller: false,
      newArrival: true,
      createdAt: '2026-12-20'
    },
    {
      id: 'NZP-715',
      sku: 'NZ-WN-715',
      name: 'Maybelline Colossal Bold Liquid Eyeliner',
      brand: 'Maybelline',
      category: 'Makeup',
      subcategory: 'Eyeliner',
      price: 299,
      originalPrice: 349,
      qualityGrade: 'Daily Essential',
      image: 'assets/images/winter-products/w2_15_maybelline_eyeliner.png',
      gallery: ['assets/images/winter-products/w2_15_maybelline_eyeliner.png'],
      rating: 4.7,
      reviewCount: 110,
      stock: 44,
      size: '3 g',
      description: 'Jet-black smudge-proof liquid eyeliner with a precision brush tip that glides cleanly across the lash line for crisp everyday wings.',
      ingredients: 'Aqua, Acrylates Copolymer, Carbon Black (CI 77266), Propylene Glycol, Panthenol.',
      benefits: ['24-hour waterproof smudge-free wear', 'Ultra-fine brush tip for sharp wings', 'Quick-dry rich black ink finish'],
      usage: 'Trace close along the upper lash line from inner corner outward, flicking softly at edges.',
      keywords: ['winter', 'eyeliner', 'maybelline', 'liquid', 'black', 'step 15'],
      status: 'Active',
      featured: false,
      bestSeller: false,
      newArrival: true,
      createdAt: '2026-12-20'
    },
    {
      id: 'NZP-716',
      sku: 'NZ-WN-716',
      name: 'Maybelline Lash Sensational Volumizing Mascara',
      brand: 'Maybelline',
      category: 'Makeup',
      subcategory: 'Mascara',
      price: 499,
      originalPrice: 599,
      qualityGrade: 'Daily Essential',
      image: 'assets/images/winter-products/w2_16_maybelline_mascara.png',
      gallery: ['assets/images/winter-products/w2_16_maybelline_mascara.png'],
      rating: 4.8,
      reviewCount: 142,
      stock: 36,
      size: '9.5 ml',
      description: 'Curved fanning-brush mascara that coats lashes from root to tip with lightweight, clump-free length and supple winter curl.',
      ingredients: 'Aqua, Beeswax, Carnauba Wax, Jojoba Esters, Panthenol, Rosa Canina Fruit Oil.',
      benefits: ['Unfolds full lash fan without clumping', 'Rosehip oil conditions dry lashes', 'Smudge-resistant yet removes cleanly'],
      usage: 'Wiggle curved brush from base to tip in 1–2 coats for lifted volume.',
      keywords: ['winter', 'mascara', 'maybelline', 'lash sensational', 'volumizing', 'step 16'],
      status: 'Active',
      featured: false,
      bestSeller: true,
      newArrival: true,
      createdAt: '2026-12-20'
    },
    {
      id: 'NZP-717',
      sku: 'NZ-WN-717',
      name: 'Satin Luxe Moisturizing Lipstick Duo',
      brand: 'NAYZORA Color',
      category: 'Makeup',
      subcategory: 'Lipstick',
      price: 699,
      originalPrice: 899,
      qualityGrade: 'Couture Atelier',
      image: 'assets/images/winter-products/w2_17_satin_lipstick_duo.png',
      gallery: ['assets/images/winter-products/w2_17_satin_lipstick_duo.png'],
      rating: 4.8,
      reviewCount: 89,
      stock: 33,
      size: '2 × 3.8 g',
      description: 'Creamy satin-finish lipstick duo pairing warm spiced rosewood and berry coral tones infused with shea butter for hydrated winter lips.',
      ingredients: 'Butyrospermum Parkii Butter, Squalane, Ricinus Communis Seed Oil, Vitamin E, Candelilla Wax.',
      benefits: ['Cushiony hydration with rich color payoff', 'Two complementary everyday and evening shades', 'Won’t feather or emphasize lip dryness'],
      usage: 'Swipe directly from the bullet onto bare lips or over a dab of lip balm.',
      keywords: ['winter', 'lipstick', 'duo', 'moisturizing', 'satin', 'step 17'],
      status: 'Active',
      featured: false,
      bestSeller: false,
      newArrival: true,
      createdAt: '2026-12-20'
    },
    {
      id: 'NZP-718',
      sku: 'NZ-WN-718',
      name: 'NYX Matte Finish Makeup Setting Spray',
      brand: 'NYX Professional Makeup',
      category: 'Makeup',
      subcategory: 'Setting Spray',
      price: 749,
      originalPrice: 899,
      qualityGrade: 'Botanical Reserve',
      image: 'assets/images/winter-products/w2_18_nyx_setting_spray.png',
      gallery: ['assets/images/winter-products/w2_18_nyx_setting_spray.png'],
      rating: 4.8,
      reviewCount: 121,
      stock: 37,
      size: '60 ml',
      description: 'Weightless fine-mist makeup fixer that locks foundation, blush, and eye makeup in place for up to 16 hours without dulling skin.',
      ingredients: 'Aqua, Alcohol Denat., VP/VA Copolymer, Niacinamide, Disodium EDTA, Plantago Lanceolata Extract.',
      benefits: ['Long-lasting transfer-resistant hold', 'Ultra-fine even mist dries in seconds', 'Ideal finishing step for winter glam'],
      usage: 'Hold 8 inches away and mist in an X and T motion after completing makeup.',
      keywords: ['winter', 'makeup fixer', 'setting spray', 'nyx', 'matte', 'step 18'],
      status: 'Active',
      featured: false,
      bestSeller: true,
      newArrival: true,
      createdAt: '2026-12-20'
    },

    // ========================================================================
    // USER-PROVIDED WINTER COLLECTION — Image 3: POND'S Skin Institute Line
    // ========================================================================
    {
      id: 'NZP-719',
      sku: 'NZ-WN-719',
      name: "POND'S Sun Miracle Protect & Bright SPF 50 Crème Gel Sunscreen",
      brand: "POND'S Skin Institute",
      category: 'Skincare',
      subcategory: 'Sunscreen',
      price: 449,
      originalPrice: 549,
      qualityGrade: 'Clinical Pro',
      image: 'assets/images/winter-products/w3_19_ponds_spf50_cremegel.png',
      gallery: ['assets/images/winter-products/w3_19_ponds_spf50_cremegel.png'],
      rating: 4.8,
      reviewCount: 94,
      stock: 40,
      size: '50 g',
      description: 'Niacinamide-infused SPF 50 PA+++ crème-gel sunscreen that shields skin against UV tanning while visibly fading dark patches.',
      ingredients: 'Aqua, Niacinamide, Ethylhexyl Methoxycinnamate, Glycerin, Titanium Dioxide, Tocopherol.',
      benefits: ['Broad-spectrum SPF 50 PA+++ shield', 'Brightens uneven tone with niacinamide', 'Non-greasy glowing crème-gel finish'],
      usage: 'Apply generously over face and neck 15 minutes before stepping outdoors.',
      keywords: ['ponds', 'sun miracle', 'spf 50', 'sunscreen', 'niacinamide', 'creme gel'],
      status: 'Active',
      featured: false,
      bestSeller: true,
      newArrival: true,
      createdAt: '2026-12-20'
    },
    {
      id: 'NZP-720',
      sku: 'NZ-WN-720',
      name: "POND'S Hydra Miracle Hyaluronic 3% Serum",
      brand: "POND'S Skin Institute",
      category: 'Skincare',
      subcategory: 'Serum',
      price: 599,
      originalPrice: 699,
      qualityGrade: 'Clinical Pro',
      image: 'assets/images/winter-products/w3_20_ponds_hyaluronic_serum.png',
      gallery: ['assets/images/winter-products/w3_20_ponds_hyaluronic_serum.png'],
      rating: 4.8,
      reviewCount: 82,
      stock: 34,
      size: '30 ml',
      description: 'Deep-quenching 3% Hyaluronic Acid Complex serum formulated to draw moisture deep into thirsty winter skin for bounce and smoothness.',
      ingredients: 'Aqua, Sodium Hyaluronate, Hydrolyzed Hyaluronic Acid, Glycerin, Panthenol, Niacinamide.',
      benefits: ['Intense multi-layer hydration boost', 'Plumps dry skin within minutes', 'Featherlight watery texture absorbs instantly'],
      usage: 'Apply 2–3 drops onto damp cleansed skin morning and evening.',
      keywords: ['ponds', 'hydra miracle', 'hyaluronic', 'serum', 'hydration'],
      status: 'Active',
      featured: false,
      bestSeller: false,
      newArrival: true,
      createdAt: '2026-12-20'
    },
    {
      id: 'NZP-721',
      sku: 'NZ-WN-721',
      name: "POND'S Bright Beauty 12% Gluta-Niacinamide Complex Serum",
      brand: "POND'S Skin Institute",
      category: 'Skincare',
      subcategory: 'Serum',
      price: 649,
      originalPrice: 799,
      qualityGrade: 'Clinical Pro',
      image: 'assets/images/winter-products/w3_21_ponds_gluta_niacinamide.png',
      gallery: ['assets/images/winter-products/w3_21_ponds_gluta_niacinamide.png'],
      rating: 4.9,
      reviewCount: 108,
      stock: 29,
      size: '30 ml',
      description: 'Targeted brightening serum combining 12% Gluta-Niacinamide Complex to reduce dullness, fade post-blemish marks, and restore glassy clarity.',
      ingredients: 'Aqua, Niacinamide, Glutathione Precursor Complex, Glycerin, Sodium Hyaluronate, Allantoin.',
      benefits: ['Visibly fades dark spots and uneven tone', 'Restores luminous healthy radiance', 'Gentle enough for morning and evening use'],
      usage: 'Press 2–3 drops gently onto clean skin before moisturizer and sunscreen.',
      keywords: ['ponds', 'bright beauty', 'gluta niacinamide', 'serum', 'brightening'],
      status: 'Active',
      featured: true,
      bestSeller: true,
      newArrival: true,
      createdAt: '2026-12-20'
    },
    {
      id: 'NZP-722',
      sku: 'NZ-WN-722',
      name: "POND'S Bright Beauty Anti-Dullness Niacinamide Facewash",
      brand: "POND'S Skin Institute",
      category: 'Skincare',
      subcategory: 'Cleanser',
      price: 279,
      originalPrice: 325,
      qualityGrade: 'Daily Essential',
      image: 'assets/images/winter-products/w3_22_ponds_bright_facewash.png',
      gallery: ['assets/images/winter-products/w3_22_ponds_bright_facewash.png'],
      rating: 4.7,
      reviewCount: 129,
      stock: 56,
      size: '100 g',
      description: 'Vitamin B3 niacinamide brightening foam facewash that sweeps away dulling buildup and impurities for fresh, glowing skin.',
      ingredients: 'Aqua, Myristic Acid, Glycerin, Niacinamide (Vitamin B3), Rosa Canina Extract, Tocopherol.',
      benefits: ['Refreshes tired, dull winter skin', 'Cleanses deeply with soft silky foam', 'Helps reveal smoother brighter complexion'],
      usage: 'Lather a pea-sized amount with water, massage gently, and rinse thoroughly.',
      keywords: ['ponds', 'bright beauty', 'facewash', 'niacinamide', 'vitamin b3', 'cleanser'],
      status: 'Active',
      featured: false,
      bestSeller: true,
      newArrival: true,
      createdAt: '2026-12-20'
    },
    {
      id: 'NZP-723',
      sku: 'NZ-WN-723',
      name: "POND'S Sun Miracle Niacinamide + Vitamin C Detan Facewash",
      brand: "POND'S Skin Institute",
      category: 'Skincare',
      subcategory: 'Cleanser',
      price: 299,
      originalPrice: 349,
      qualityGrade: 'Daily Essential',
      image: 'assets/images/winter-products/w3_23_ponds_detan_facewash.png',
      gallery: ['assets/images/winter-products/w3_23_ponds_detan_facewash.png'],
      rating: 4.7,
      reviewCount: 87,
      stock: 45,
      size: '100 g',
      description: 'Dual-action detan gel cleanser fortified with Vitamin C and Niacinamide to gently lift sun-dullness and refresh skin clarity.',
      ingredients: 'Aqua, Glycerin, Niacinamide, 3-O-Ethyl Ascorbic Acid (Vitamin C), Sodium Cocoyl Isethionate.',
      benefits: ['Helps reduce appearance of sun tan', 'Energizes complexion with Vitamin C', 'Leaves skin clean, smooth, and luminous'],
      usage: 'Massage gently across wet face twice daily and rinse with cool water.',
      keywords: ['ponds', 'sun miracle', 'detan', 'facewash', 'vitamin c', 'niacinamide'],
      status: 'Active',
      featured: false,
      bestSeller: false,
      newArrival: true,
      createdAt: '2026-12-20'
    },
    {
      id: 'NZP-724',
      sku: 'NZ-WN-724',
      name: "POND'S Hydra Miracle Hyaluronic Super Light Gel",
      brand: "POND'S Skin Institute",
      category: 'Skincare',
      subcategory: 'Moisturizer',
      price: 399,
      originalPrice: 499,
      qualityGrade: 'Botanical Reserve',
      image: 'assets/images/winter-products/w3_24_ponds_superlight_gel.png',
      gallery: ['assets/images/winter-products/w3_24_ponds_superlight_gel.png'],
      rating: 4.8,
      reviewCount: 115,
      stock: 47,
      size: '100 ml',
      description: 'Cooling blue hyaluronic super-light gel moisturizer designed to replenish moisture reserves quickly with zero greasy residue.',
      ingredients: 'Aqua, Glycerin, Sodium Hyaluronate, Niacinamide, Tocopheryl Acetate, Pentylene Glycol.',
      benefits: ['Instant cooling wave of hydration', 'Smooth glassy skin texture under makeup', '24-hour moisture lock for daily comfort'],
      usage: 'Apply evenly across cleansed face and neck morning and night.',
      keywords: ['ponds', 'hydra miracle', 'super light gel', 'hyaluronic', 'moisturizer'],
      status: 'Active',
      featured: false,
      bestSeller: true,
      newArrival: true,
      createdAt: '2026-12-20'
    },
    {
      id: 'NZP-725',
      sku: 'NZ-WN-725',
      name: "POND'S Age Miracle Retinol-Bakuchiol Complex 1% Serum",
      brand: "POND'S Skin Institute",
      category: 'Skincare',
      subcategory: 'Serum',
      price: 699,
      originalPrice: 849,
      qualityGrade: 'Clinical Pro',
      image: 'assets/images/winter-products/w3_25_ponds_retinol_serum.png',
      gallery: ['assets/images/winter-products/w3_25_ponds_retinol_serum.png'],
      rating: 4.9,
      reviewCount: 91,
      stock: 25,
      size: '30 ml',
      description: 'Firming night treatment uniting gentle retinol with botanical bakuchiol to smooth fine lines and encourage overnight cell renewal.',
      ingredients: 'Aqua, Glycerin, Retinol, Bakuchiol, Niacinamide, Ceramide NP, Squalane.',
      benefits: ['Softens appearance of fine lines and texture', 'Bakuchiol boosts smoothness with less dryness', 'Supports supple youthful bounce overnight'],
      usage: 'Apply 2–3 drops at night onto dry skin; follow with moisturizer and use SPF daily.',
      keywords: ['ponds', 'age miracle', 'retinol', 'bakuchiol', 'serum', 'anti-aging'],
      status: 'Active',
      featured: true,
      bestSeller: false,
      newArrival: true,
      createdAt: '2026-12-20'
    },
    {
      id: 'NZP-726',
      sku: 'NZ-WN-726',
      name: "POND'S Bright Beauty 12% Vitamin C Complex Serum",
      brand: "POND'S Skin Institute",
      category: 'Skincare',
      subcategory: 'Serum',
      price: 649,
      originalPrice: 799,
      qualityGrade: 'Clinical Pro',
      image: 'assets/images/winter-products/w3_26_ponds_vitc_serum.png',
      gallery: ['assets/images/winter-products/w3_26_ponds_vitc_serum.png'],
      rating: 4.8,
      reviewCount: 99,
      stock: 30,
      size: '30 ml',
      description: 'Radiant golden Vitamin C Complex serum crafted to brighten dull winter skin, protect against environmental stress, and boost even tone.',
      ingredients: 'Aqua, 3-O-Ethyl Ascorbic Acid (Vitamin C), Niacinamide, Glycerin, Ferulic Acid, Sodium Hyaluronate.',
      benefits: ['Boosts bright, healthy morning glow', 'Targets uneven skin tone and dark marks', 'Pairs seamlessly beneath SPF 50'],
      usage: 'Apply 3 drops to clean skin each morning before moisturizer and sunscreen.',
      keywords: ['ponds', 'bright beauty', 'vitamin c', 'serum', 'glow'],
      status: 'Active',
      featured: false,
      bestSeller: true,
      newArrival: true,
      createdAt: '2026-12-20'
    },

    // ========================================================================
    // USER-PROVIDED WINTER COLLECTION — Image 4: Best Winter Skincare Products
    // ========================================================================
    {
      id: 'NZP-727',
      sku: 'NZ-WN-727',
      name: 'REN Evercalm Overnight Recovery Balm',
      brand: 'REN Clean Skincare',
      category: 'Skincare',
      subcategory: 'Moisturizer',
      price: 3899,
      originalPrice: 4499,
      qualityGrade: 'Grand Reserve',
      image: 'assets/images/winter-products/w4_27_ren_evercalm_balm.png',
      gallery: ['assets/images/winter-products/w4_27_ren_evercalm_balm.png'],
      rating: 4.9,
      reviewCount: 68,
      stock: 16,
      size: '30 ml',
      description: 'Rich, soothing overnight recovery balm powered by lipid-rich botanical oils that calm stressed, wind-chapped sensitive winter skin.',
      ingredients: 'Olive Oil, Almond Oil, Borage Oil, Linseed Oil, Jojoba Esters, Beta-Glucan, Bisabolol.',
      benefits: ['Deeply nourishes compromised skin overnight', 'Visibly calms redness and sensitivity', 'Non-greasy velvety cocooning finish'],
      usage: 'Warm a small pea-size between fingertips and press onto clean face as final night step.',
      keywords: ['ren', 'evercalm', 'recovery balm', 'winter skincare', 'sensitive'],
      status: 'Active',
      featured: true,
      bestSeller: false,
      newArrival: true,
      createdAt: '2026-12-20'
    },
    {
      id: 'NZP-728',
      sku: 'NZ-WN-728',
      name: 'LANEIGE Special Care Lip Sleeping Mask — Studio Edition',
      brand: 'LANEIGE',
      category: 'Skincare',
      subcategory: 'Lip Care',
      price: 1599,
      originalPrice: 1850,
      qualityGrade: 'Couture Atelier',
      image: 'assets/images/winter-products/w4_28_laneige_lip_studio.png',
      gallery: ['assets/images/winter-products/w4_28_laneige_lip_studio.png'],
      rating: 4.9,
      reviewCount: 154,
      stock: 22,
      size: '20 g',
      description: 'Studio edition berry overnight lip treatment enriched with murumuru butter, shea butter, and vitamin C to seal moisture against cold air.',
      ingredients: 'Berry Fruit Complex, Murumuru Seed Butter, Shea Butter, Vitamin C, Hyaluronic Acid, Squalane.',
      benefits: ['Seals moisture for visibly plumper lips by morning', 'Delicate sweet berry aroma', 'Leaves glossy, supple finish'],
      usage: 'Apply liberally with spatula at bedtime or lightly during dry winter afternoons.',
      keywords: ['laneige', 'lip sleeping mask', 'berry', 'winter skincare'],
      status: 'Active',
      featured: false,
      bestSeller: true,
      newArrival: true,
      createdAt: '2026-12-20'
    },
    {
      id: 'NZP-729',
      sku: 'NZ-WN-729',
      name: 'Drunk Elephant Virgin Marula Luxury Facial Oil',
      brand: 'Drunk Elephant',
      category: 'Skincare',
      subcategory: 'Facial Oil',
      price: 5499,
      originalPrice: 6299,
      qualityGrade: 'Grand Reserve',
      image: 'assets/images/winter-products/w4_29_de_marula_oil.png',
      gallery: ['assets/images/winter-products/w4_29_de_marula_oil.png'],
      rating: 4.9,
      reviewCount: 79,
      stock: 14,
      size: '30 ml',
      description: 'Cold-pressed, unrefined luxury facial oil brimming with omega 6 and 9 fatty acids and antioxidants to restore radiant softness.',
      ingredients: '100% Unrefined Sclerocarya Birrea (Marula) Seed Oil.',
      benefits: ['Deeply moisturizes and balances dry winter skin', 'Absorbs fast with zero heavy residue', 'Boosts radiant luminosity under makeup'],
      usage: 'Press 2–3 drops over face, neck, and chest after serum or mix into moisturizer.',
      keywords: ['drunk elephant', 'marula oil', 'facial oil', 'luxury', 'winter'],
      status: 'Active',
      featured: true,
      bestSeller: false,
      newArrival: true,
      createdAt: '2026-12-20'
    },
    {
      id: 'NZP-730',
      sku: 'NZ-WN-730',
      name: 'skyn ICELAND Arctic Hydration Rubberizing Mask',
      brand: 'skyn ICELAND',
      category: 'Skincare',
      subcategory: 'Face Mask',
      price: 1699,
      originalPrice: 1999,
      qualityGrade: 'Clinical Pro',
      image: 'assets/images/winter-products/w4_30_skyn_iceland_mask.png',
      gallery: ['assets/images/winter-products/w4_30_skyn_iceland_mask.png'],
      rating: 4.8,
      reviewCount: 53,
      stock: 19,
      size: 'Single-Use Duo Kit',
      description: 'Cooling spa-grade Icelandic glacial water rubberizing mask that drenches fatigued winter skin with moisture and calms visible redness.',
      ingredients: 'Icelandic Glacial Water, Vitamin C, Sodium Hyaluronate, Algin, Panthenol, Rubus Chamaemorus Seed Oil.',
      benefits: ['Immediate cooling spa hydration therapy', 'Peels off cleanly leaving glassy plump skin', 'Ideal pre-event winter glow treatment'],
      usage: 'Mix gel and powder, apply immediately to clean face, leave 15 minutes, and peel off.',
      keywords: ['skyn iceland', 'mask', 'rubberizing', 'hydration', 'winter'],
      status: 'Active',
      featured: false,
      bestSeller: false,
      newArrival: true,
      createdAt: '2026-12-20'
    },
    {
      id: 'NZP-731',
      sku: 'NZ-WN-731',
      name: 'Eucerin Q10 Anti-Wrinkle Face Creme',
      brand: 'Eucerin',
      category: 'Skincare',
      subcategory: 'Moisturizer',
      price: 1399,
      originalPrice: 1649,
      qualityGrade: 'Clinical Pro',
      image: 'assets/images/winter-products/w4_31_eucerin_q10_creme.png',
      gallery: ['assets/images/winter-products/w4_31_eucerin_q10_creme.png'],
      rating: 4.8,
      reviewCount: 103,
      stock: 27,
      size: '48 g',
      description: 'Fragrance-free nourishing face cream enriched with Coenzyme Q10, Vitamin E, and beta-carotene to smooth fine lines on dry sensitive skin.',
      ingredients: 'Aqua, Glycerin, Ubiquinone (Coenzyme Q10), Butyrospermum Parkii Butter, Tocopherol, Beta-Carotene.',
      benefits: ['Smooths look of fine dry lines in 5 weeks', 'Rich fragrance-free formula calms sensitive skin', 'Delivers lasting all-day winter moisture'],
      usage: 'Apply gently to face and neck morning and evening after cleansing.',
      keywords: ['eucerin', 'q10', 'anti-wrinkle', 'face creme', 'moisturizer'],
      status: 'Active',
      featured: false,
      bestSeller: true,
      newArrival: true,
      createdAt: '2026-12-20'
    },
    {
      id: 'NZP-732',
      sku: 'NZ-WN-732',
      name: 'Peach & Lily Glass Skin Refining Serum',
      brand: 'Peach & Lily',
      category: 'Skincare',
      subcategory: 'Serum',
      price: 3299,
      originalPrice: 3899,
      qualityGrade: 'Couture Atelier',
      image: 'assets/images/winter-products/w4_32_peach_lily_glass_skin.png',
      gallery: ['assets/images/winter-products/w4_32_peach_lily_glass_skin.png'],
      rating: 4.9,
      reviewCount: 119,
      stock: 21,
      size: '40 ml',
      description: 'Translucent K-beauty icon uniting peach extract, niacinamide, madecassoside, and a peptide complex for poreless, luminous glass skin.',
      ingredients: 'Aqua, Niacinamide, Prunus Persica (Peach) Fruit Extract, Madecassoside, Sodium Hyaluronate, Peptide Complex.',
      benefits: ['Visibly smooths texture and boosts luminosity', 'Calms reactive redness with madecassoside', 'Lightweight cushiony glow without tackiness'],
      usage: 'Press 1–2 pumps onto clean damp skin AM and PM before moisturizer.',
      keywords: ['peach and lily', 'glass skin', 'serum', 'niacinamide', 'peptide'],
      status: 'Active',
      featured: true,
      bestSeller: true,
      newArrival: true,
      createdAt: '2026-12-20'
    },
    {
      id: 'NZP-733',
      sku: 'NZ-WN-733',
      name: 'Drunk Elephant Slaai Makeup-Melting Butter Cleanser',
      brand: 'Drunk Elephant',
      category: 'Skincare',
      subcategory: 'Cleanser',
      price: 3199,
      originalPrice: 3699,
      qualityGrade: 'Couture Atelier',
      image: 'assets/images/winter-products/w4_33_de_slaai_butter.png',
      gallery: ['assets/images/winter-products/w4_33_de_slaai_butter.png'],
      rating: 4.9,
      reviewCount: 64,
      stock: 18,
      size: '110 g',
      description: 'Silky oil-to-milk butter cleanser enriched with kiwi, strawberry seed blend, and virgin marula oil to melt away waterproof makeup effortlessly.',
      ingredients: 'Virgin Marula Oil, Kiwi Seed Oil, Strawberry Seed Oil, Cranberry Seed Oil, Shea Butter, Vitamin E.',
      benefits: ['Dissolves waterproof makeup and SPF gently', 'Leaves skin soft, nourished, and never stripped', 'Clean fragrance-free botanical oil blend'],
      usage: 'Massage onto dry skin, add warm water to emulsify into milk, then rinse clean.',
      keywords: ['drunk elephant', 'slaai', 'cleansing balm', 'butter cleanser', 'winter'],
      status: 'Active',
      featured: false,
      bestSeller: false,
      newArrival: true,
      createdAt: '2026-12-20'
    },
    {
      id: 'NZP-734',
      sku: 'NZ-WN-734',
      name: 'Clarins Radiance-Plus Golden Glow Booster',
      brand: 'Clarins Paris',
      category: 'Skincare',
      subcategory: 'Serum',
      price: 2999,
      originalPrice: 3499,
      qualityGrade: 'Grand Reserve',
      image: 'assets/images/winter-products/w4_34_clarins_glow_booster.png',
      gallery: ['assets/images/winter-products/w4_34_clarins_glow_booster.png'],
      rating: 4.8,
      reviewCount: 57,
      stock: 15,
      size: '15 ml',
      description: 'Customizable radiance drops formulated with aloe vera extract to blend directly into your daily moisturizer for a subtle winter sun-kissed glow.',
      ingredients: 'Aqua, Dihydroxyacetone, Glycerin, Aloe Barbadensis Leaf Juice, Erythrulose, Caramel.',
      benefits: ['Delivers warm streak-free natural radiance', 'Customizable glow with 2–3 drops', 'Hydrates softly with soothing aloe vera'],
      usage: 'Mix 2–3 drops into your day or night cream in palms and apply evenly; wash hands after.',
      keywords: ['clarins', 'golden glow', 'booster', 'radiance', 'drops'],
      status: 'Active',
      featured: false,
      bestSeller: false,
      newArrival: true,
      createdAt: '2026-12-20'
    },

    // ========================================================================
    // USER-PROVIDED WINTER COLLECTION — Image 1: Winter Season Makeup Kit Extras
    // ========================================================================
    {
      id: 'NZP-735',
      sku: 'NZ-WN-735',
      name: 'Winter Velvet Cream Blush — Peony Rose',
      brand: 'NAYZORA Color',
      category: 'Makeup',
      subcategory: 'Blush',
      price: 549,
      originalPrice: 699,
      qualityGrade: 'Botanical Reserve',
      image: 'assets/images/winter-products/w1_35_cream_blush.png',
      gallery: ['assets/images/winter-products/w1_35_cream_blush.png'],
      rating: 4.8,
      reviewCount: 62,
      stock: 32,
      size: '6 g',
      description: 'Dewy cream-to-satin blush pot enriched with squalane and rosehip oil to melt seamlessly into dry cheeks for a fresh pinched-by-winter flush.',
      ingredients: 'Squalane, Rosa Canina Oil, Jojoba Esters, Shea Butter, Vitamin E.',
      benefits: ['Melts seamlessly over bare skin or foundation', 'Dewy hydrating formula prevents dry patches', 'Compact mirrored pot for easy purse touch-ups'],
      usage: 'Tap lightly onto apples of cheeks with fingertips and blend upward.',
      keywords: ['winter kit', 'cream blush', 'dewy', 'cheek', 'rose'],
      status: 'Active',
      featured: false,
      bestSeller: false,
      newArrival: true,
      createdAt: '2026-12-20'
    },
    {
      id: 'NZP-736',
      sku: 'NZ-WN-736',
      name: 'Sun-Kissed Silk Bronzer Compact',
      brand: 'NAYZORA Color',
      category: 'Makeup',
      subcategory: 'Bronzer',
      price: 649,
      originalPrice: 799,
      qualityGrade: 'Botanical Reserve',
      image: 'assets/images/winter-products/w1_36_bronzer_compact.png',
      gallery: ['assets/images/winter-products/w1_36_bronzer_compact.png'],
      rating: 4.7,
      reviewCount: 49,
      stock: 27,
      size: '9 g',
      description: 'Velvety warm bronzer compact that restores healthy dimension and soft sunlit warmth to pale winter complexions.',
      ingredients: 'Mica, Talc, Squalane, Caprylic/Capric Triglyceride, Tocopherol, Iron Oxides.',
      benefits: ['Warm golden-brown tone without muddiness', 'Smooth blendable silk-powder texture', 'Adds effortless sunlit structure'],
      usage: 'Sweep in a soft 3-shape across temples, cheekbones, and jawline.',
      keywords: ['winter kit', 'bronzer', 'compact', 'cheek', 'warmth'],
      status: 'Active',
      featured: false,
      bestSeller: false,
      newArrival: true,
      createdAt: '2026-12-20'
    },
    {
      id: 'NZP-737',
      sku: 'NZ-WN-737',
      name: 'Precision Eyebrow Pencil & Tinting Gel Duo',
      brand: 'NAYZORA Eyes',
      category: 'Makeup',
      subcategory: 'Eyebrow',
      price: 499,
      originalPrice: 649,
      qualityGrade: 'Daily Essential',
      image: 'assets/images/winter-products/w1_37_eyebrow_duo.png',
      gallery: ['assets/images/winter-products/w1_37_eyebrow_duo.png'],
      rating: 4.8,
      reviewCount: 58,
      stock: 36,
      size: 'Pencil + 4 ml Gel',
      description: 'Micro-fine defining eyebrow pencil paired with a flexible conditioning brow gel to create soft, feathered, natural-looking brows.',
      ingredients: 'Carnauba Wax, Ricinus Communis Seed Oil, Panthenol, Vitamin E, Iron Oxides.',
      benefits: ['Draws crisp hair-like strokes easily', 'Flexible brow gel holds without stiffness', 'Smudge-resistant all-day wear'],
      usage: 'Fill sparse areas with light strokes, then brush hairs upward with gel.',
      keywords: ['winter kit', 'eyebrow', 'pencil', 'gel', 'brow duo'],
      status: 'Active',
      featured: false,
      bestSeller: false,
      newArrival: true,
      createdAt: '2026-12-20'
    },
    {
      id: 'NZP-738',
      sku: 'NZ-WN-738',
      name: 'Hydrating Mirror-Shine Rose Lip Oil',
      brand: 'NAYZORA Color',
      category: 'Makeup',
      subcategory: 'Lip Oil',
      price: 449,
      originalPrice: 549,
      qualityGrade: 'Botanical Reserve',
      image: 'assets/images/winter-products/w1_38_rose_lip_oil.png',
      gallery: ['assets/images/winter-products/w1_38_rose_lip_oil.png'],
      rating: 4.9,
      reviewCount: 84,
      stock: 41,
      size: '6 ml',
      description: 'Plush non-sticky tinted lip oil packed with cherry seed, jojoba, and rosehip oils to drench chapped winter lips in mirror-like shine.',
      ingredients: 'Simmondsia Chinensis Seed Oil, Prunus Avium Seed Oil, Rosa Canina Oil, Squalane, Vitamin E.',
      benefits: ['Cushions dry lips in instant gloss', 'Sheer flattering petal-pink tint', 'Zero sticky feeling in wind or cold'],
      usage: 'Glide wand across bare lips or layer over lip tint for plush sheen.',
      keywords: ['winter kit', 'lip oil', 'rose', 'gloss', 'hydrating'],
      status: 'Active',
      featured: false,
      bestSeller: true,
      newArrival: true,
      createdAt: '2026-12-20'
    },
    {
      id: 'NZP-739',
      sku: 'NZ-WN-739',
      name: 'Moisturizing Satin Liquid Lipstick — Berry',
      brand: 'NAYZORA Color',
      category: 'Makeup',
      subcategory: 'Lipstick',
      price: 499,
      originalPrice: 649,
      qualityGrade: 'Botanical Reserve',
      image: 'assets/images/winter-products/w1_39_liquid_lipstick.png',
      gallery: ['assets/images/winter-products/w1_39_liquid_lipstick.png'],
      rating: 4.8,
      reviewCount: 73,
      stock: 33,
      size: '5 ml',
      description: 'Creamy, non-drying moisturizing liquid lipstick infused with hyaluronic spheres and shea butter for plush berry pigment.',
      ingredients: 'Isododecane, Butyrospermum Parkii Butter, Sodium Hyaluronate, Jojoba Oil, Tocopherol.',
      benefits: ['Rich saturated berry color in one swipe', 'Comfortable flexible finish with no cracking', 'Ideal for cold winter days'],
      usage: 'Outline cupid’s bow and fill lips smoothly using the precision applicator.',
      keywords: ['winter kit', 'liquid lipstick', 'moisturizing', 'berry'],
      status: 'Active',
      featured: false,
      bestSeller: false,
      newArrival: true,
      createdAt: '2026-12-20'
    },
    {
      id: 'NZP-740',
      sku: 'NZ-WN-740',
      name: 'Natural Flush Water-Gel Lip Tint',
      brand: 'NAYZORA Color',
      category: 'Makeup',
      subcategory: 'Lip Tint',
      price: 399,
      originalPrice: 499,
      qualityGrade: 'Daily Essential',
      image: 'assets/images/winter-products/w1_40_natural_lip_tint.png',
      gallery: ['assets/images/winter-products/w1_40_natural_lip_tint.png'],
      rating: 4.7,
      reviewCount: 66,
      stock: 38,
      size: '5.5 ml',
      description: 'Lightweight water-gel lip and cheek stain infused with raspberry extract for a sheer, long-lasting natural rosy blush.',
      ingredients: 'Aqua, Glycerin, Rubus Idaeus Fruit Extract, Panthenol, Sodium Hyaluronate.',
      benefits: ['Weightless transfer-proof everyday tint', 'Doubles cleanly on lips and cheeks', 'Hydrating water-gel feel'],
      usage: 'Dab onto center of lips and blend outward for a soft bitten-rose effect.',
      keywords: ['winter kit', 'lip tint', 'natural', 'cheek stain'],
      status: 'Active',
      featured: false,
      bestSeller: false,
      newArrival: true,
      createdAt: '2026-12-20'
    },
    {
      id: 'NZP-741',
      sku: 'NZ-WN-741',
      name: 'Plush Teardrop Beauty Blender Sponge',
      brand: 'NAYZORA Tools',
      category: 'Makeup',
      subcategory: 'Tools',
      price: 299,
      originalPrice: 399,
      qualityGrade: 'Daily Essential',
      image: 'assets/images/winter-products/w1_41_beauty_blender.png',
      gallery: ['assets/images/winter-products/w1_41_beauty_blender.png'],
      rating: 4.8,
      reviewCount: 95,
      stock: 50,
      size: '1 pc (Latex-Free)',
      description: 'Ultra-soft hydrophilic teardrop blending sponge that expands when damp to press foundation and concealer into a seamless dewy veil.',
      ingredients: 'Latex-Free Hydrophilic Polyurethane Foam.',
      benefits: ['Minimal product absorption saves foundation', 'Precision tip fits under eyes and nose', 'Airbrushed skin-like winter finish'],
      usage: 'Wet thoroughly, squeeze excess water, and bounce gently to blend makeup.',
      keywords: ['winter kit', 'beauty blender', 'sponge', 'tools'],
      status: 'Active',
      featured: false,
      bestSeller: true,
      newArrival: true,
      createdAt: '2026-12-20'
    },
    {
      id: 'NZP-742',
      sku: 'NZ-WN-742',
      name: 'Sculpted Luxe Kabuki Powder Brush',
      brand: 'NAYZORA Tools',
      category: 'Makeup',
      subcategory: 'Tools',
      price: 549,
      originalPrice: 699,
      qualityGrade: 'Botanical Reserve',
      image: 'assets/images/winter-products/w1_42_makeup_brush.png',
      gallery: ['assets/images/winter-products/w1_42_makeup_brush.png'],
      rating: 4.8,
      reviewCount: 71,
      stock: 34,
      size: '1 pc (Vegan Bristles)',
      description: 'Dense silky-soft vegan kabuki brush with ergonomic bronze handle crafted to buff cream, liquid, and powder makeup seamlessly.',
      ingredients: 'Cruelty-Free Synthetic Micro-Silk Bristles, Anodized Aluminum Ferrule.',
      benefits: ['Zero-streak effortless buffing and blending', 'Plush dense head gentle on sensitive winter skin', 'Washable and durable cruelty-free fibers'],
      usage: 'Buff powder, blush, or bronzer in soft circular strokes.',
      keywords: ['winter kit', 'makeup brush', 'kabuki', 'tools'],
      status: 'Active',
      featured: false,
      bestSeller: false,
      newArrival: true,
      createdAt: '2026-12-20'
    },
    {
      id: 'NZP-743',
      sku: 'NZ-WN-743',
      name: 'Quilted Blush Travel Makeup Pouch',
      brand: 'NAYZORA Tools',
      category: 'Makeup',
      subcategory: 'Accessories',
      price: 699,
      originalPrice: 899,
      qualityGrade: 'Couture Atelier',
      image: 'assets/images/winter-products/w1_43_makeup_pouch.png',
      gallery: ['assets/images/winter-products/w1_43_makeup_pouch.png'],
      rating: 4.9,
      reviewCount: 63,
      stock: 28,
      size: '20 × 12 × 8 cm',
      description: 'Padded quilted blush vegan-leather zip pouch sized to hold every daily winter lip balm, concealer, brush, and compact neatly on the go.',
      ingredients: 'Soft Quilted Vegan PU Leather, Satin Wipe-Clean Lining, Brass Zipper.',
      benefits: ['Spacious structured interior protects compacts', 'Water-resistant wipe-clean satin lining', 'Chic quilted blush travel companion'],
      usage: 'Organize everyday essentials for handbag or carry-on travel.',
      keywords: ['winter kit', 'makeup pouch', 'bag', 'travel', 'accessories'],
      status: 'Active',
      featured: false,
      bestSeller: false,
      newArrival: true,
      createdAt: '2026-12-20'
    },
    {
      id: 'NZP-744',
      sku: 'NZ-WN-744',
      name: 'Depuffing Peptide Under Eye Cream',
      brand: 'NAYZORA Clinical',
      category: 'Skincare',
      subcategory: 'Eye Care',
      price: 899,
      originalPrice: 1149,
      qualityGrade: 'Clinical Pro',
      image: 'assets/images/winter-products/w1_44_under_eye_cream.png',
      gallery: ['assets/images/winter-products/w1_44_under_eye_cream.png'],
      rating: 4.8,
      reviewCount: 69,
      stock: 26,
      size: '15 ml',
      description: 'Cushiony peptide and caffeine eye cream that brightens tired under-eyes, prevents dry creasing, and primes delicate skin for concealer.',
      ingredients: 'Aqua, Caffeine, Acetyl Hexapeptide-8, Ceramide NP, Squalane, Sodium Hyaluronate.',
      benefits: ['Smooths dry under-eye fine lines', 'Helps concealer glide without creasing', 'Brightens morning puffiness softly'],
      usage: 'Tap a rice-grain amount along orbital bone using ring finger morning and night.',
      keywords: ['winter kit', 'under eye cream', 'eye care', 'peptide', 'hydrating'],
      status: 'Active',
      featured: false,
      bestSeller: false,
      newArrival: true,
      createdAt: '2026-12-20'
    },
    {
      id: 'NZP-745',
      sku: 'NZ-WN-745',
      name: 'Hydrating Glow Botanical Face Mist',
      brand: 'NAYZORA Botanics',
      category: 'Skincare',
      subcategory: 'Face Mist',
      price: 599,
      originalPrice: 749,
      qualityGrade: 'Botanical Reserve',
      image: 'assets/images/winter-products/w1_45_hydrating_face_mist.png',
      gallery: ['assets/images/winter-products/w1_45_hydrating_face_mist.png'],
      rating: 4.8,
      reviewCount: 77,
      stock: 35,
      size: '100 ml',
      description: 'Micro-fine rosewater and glycerin hydration mist that revives dry winter skin and melts powder makeup into a fresh natural glow.',
      ingredients: 'Rosa Damascena Flower Water, Glycerin, Panthenol, Aloe Barbadensis Juice, Sodium Hyaluronate.',
      benefits: ['Instantly refreshes parched indoor skin', 'Melts harsh powder edges for dewy finish', 'Gentle alcohol-free botanical formula'],
      usage: 'Mist evenly over face before serum or anytime throughout the day.',
      keywords: ['winter kit', 'face mist', 'hydrating', 'rosewater', 'glow'],
      status: 'Active',
      featured: false,
      bestSeller: false,
      newArrival: true,
      createdAt: '2026-12-20'
    },
    {
      id: 'NZP-746',
      sku: 'NZ-WN-746',
      name: 'Sugar Rose Smoothing Lip Scrub',
      brand: 'NAYZORA Botanics',
      category: 'Skincare',
      subcategory: 'Lip Care',
      price: 399,
      originalPrice: 499,
      qualityGrade: 'Botanical Reserve',
      image: 'assets/images/winter-products/w1_46_sugar_lip_scrub.png',
      gallery: ['assets/images/winter-products/w1_46_sugar_lip_scrub.png'],
      rating: 4.8,
      reviewCount: 64,
      stock: 39,
      size: '15 g',
      description: 'Gentle fine-cane sugar and shea butter lip polish that buffs away flaky winter dryness for smooth, soft, lipstick-ready lips.',
      ingredients: 'Sucrose, Butyrospermum Parkii Butter, Sweet Almond Oil, Rosa Damascena Extract, Vitamin E.',
      benefits: ['Buffs away winter flakes painlessly', 'Nourishes immediately with sweet almond oil', 'Helps liquid lipstick apply evenly'],
      usage: 'Massage gently across damp lips 2–3 times weekly, wipe clean, and apply lip balm.',
      keywords: ['winter kit', 'lip scrub', 'sugar', 'exfoliator', 'dry lips'],
      status: 'Active',
      featured: false,
      bestSeller: false,
      newArrival: true,
      createdAt: '2026-12-20'
    },

    // ========================================================================
    // USER-PROVIDED WINTER COLLECTION — Image 5: On My Vanity Winter 2026 Icons
    // ========================================================================
    {
      id: 'NZP-747',
      sku: 'NZ-WN-747',
      name: 'Bioderma Sensibio H2O Micellar Water',
      brand: 'Bioderma',
      category: 'Skincare',
      subcategory: 'Cleanser',
      price: 749,
      originalPrice: 899,
      qualityGrade: 'Clinical Pro',
      image: 'assets/images/winter-products/w5_47_bioderma_micellar.png',
      gallery: ['assets/images/winter-products/w5_47_bioderma_micellar.png'],
      rating: 4.9,
      reviewCount: 141,
      stock: 33,
      size: '250 ml',
      description: 'Iconic dermatologist-formulated micellar cleansing water that gently lifts makeup and pollution from sensitive skin with zero rinsing needed.',
      ingredients: 'Aqua, PEG-6 Caprylic/Capric Glycerides, Cucumis Sativus Fruit Extract, Mannitol, Xylitol.',
      benefits: ['Respects delicate skin barrier and pH', 'Removes face and eye makeup in one sweep', 'Soothing cucumber extract calms sensitivity'],
      usage: 'Soak a cotton pad and sweep gently across face and eyes morning and evening.',
      keywords: ['vanity', 'bioderma', 'sensibio', 'micellar water', 'sensitive'],
      status: 'Active',
      featured: false,
      bestSeller: true,
      newArrival: true,
      createdAt: '2026-12-20'
    },
    {
      id: 'NZP-748',
      sku: 'NZ-WN-748',
      name: 'Elemis Pro-Collagen Recovery Night Cream',
      brand: 'Elemis',
      category: 'Skincare',
      subcategory: 'Moisturizer',
      price: 4999,
      originalPrice: 5799,
      qualityGrade: 'Grand Reserve',
      image: 'assets/images/winter-products/w5_48_elemis_pro_collagen.png',
      gallery: ['assets/images/winter-products/w5_48_elemis_pro_collagen.png'],
      rating: 4.9,
      reviewCount: 52,
      stock: 11,
      size: '50 ml',
      description: 'Opulent spa-heritage cream infused with marine algae and rose extracts to deeply cushion and renew elasticity overnight.',
      ingredients: 'Aqua, Glycerin, Padina Pavonica Extract, Rosa Damascena Extract, Squalane, Laminaria Digitata.',
      benefits: ['Visible firmness and deep morning plumpness', 'Rich velvety spa cream texture', 'Soothes winter dryness effortlessly'],
      usage: 'Warm a pearl-sized amount in palms and smooth upward over cleansed skin nightly.',
      keywords: ['vanity', 'elemis', 'pro-collagen', 'luxury cream', 'night cream'],
      status: 'Active',
      featured: false,
      bestSeller: false,
      newArrival: true,
      createdAt: '2026-12-20'
    },
    {
      id: 'NZP-749',
      sku: 'NZ-WN-749',
      name: 'Drunk Elephant Protini Polypeptide Cream',
      brand: 'Drunk Elephant',
      category: 'Skincare',
      subcategory: 'Moisturizer',
      price: 4799,
      originalPrice: 5499,
      qualityGrade: 'Grand Reserve',
      image: 'assets/images/winter-products/w5_49_de_protini_cream.png',
      gallery: ['assets/images/winter-products/w5_49_de_protini_cream.png'],
      rating: 4.9,
      reviewCount: 88,
      stock: 15,
      size: '50 ml',
      description: 'Protein-rich daily gel-cream blending signal peptides, pygmy waterlily, and amino acids to restore bouncy, resilient skin.',
      ingredients: 'Aqua, Dicaprylyl Carbonate, Glycerin, Signal Peptide Complex, Nymphaea Alba Root Extract, Sclerocarya Birrea Oil.',
      benefits: ['Strengthens firmness and smooth texture', 'Airless press-jar keeps peptides potent', 'Balances deep hydration without heaviness'],
      usage: 'Press one pump morning and evening onto clean skin after serum.',
      keywords: ['vanity', 'drunk elephant', 'protini', 'polypeptide', 'moisturizer'],
      status: 'Active',
      featured: false,
      bestSeller: true,
      newArrival: true,
      createdAt: '2026-12-20'
    },
    {
      id: 'NZP-750',
      sku: 'NZ-WN-750',
      name: 'LED Light Therapy Rejuvenation Facial Mask',
      brand: 'NAYZORA Clinical',
      category: 'Skincare',
      subcategory: 'Beauty Device',
      price: 6999,
      originalPrice: 8499,
      qualityGrade: 'Grand Reserve',
      image: 'assets/images/winter-products/w5_50_led_face_mask.png',
      gallery: ['assets/images/winter-products/w5_50_led_face_mask.png'],
      rating: 4.9,
      reviewCount: 44,
      stock: 9,
      size: '1 Flexible Silicone Mask',
      description: 'Wearable at-home LED phototherapy silicone mask designed to support radiance, calm stressed winter skin, and enhance serum absorption.',
      ingredients: 'Medical-Grade Flexible Silicone, Dual-Spectrum Red & Near-Infrared LED Array.',
      benefits: ['10-minute hands-free home spa session', 'Promotes luminous even-toned glow', 'Soft contour fit with eye comfort shields'],
      usage: 'Secure over clean dry skin for 10 minutes, 3–5 times weekly, then apply serum.',
      keywords: ['vanity', 'led mask', 'light therapy', 'device', 'winter'],
      status: 'Active',
      featured: false,
      bestSeller: false,
      newArrival: true,
      createdAt: '2026-12-20'
    },
    {
      id: 'NZP-751',
      sku: 'NZ-WN-751',
      name: 'Golden Hydrogel Brightening Under-Eye Patches',
      brand: 'NAYZORA Atelier',
      category: 'Skincare',
      subcategory: 'Eye Care',
      price: 1199,
      originalPrice: 1499,
      qualityGrade: 'Couture Atelier',
      image: 'assets/images/winter-products/w5_51_hydrogel_eye_patches.png',
      gallery: ['assets/images/winter-products/w5_51_hydrogel_eye_patches.png'],
      rating: 4.8,
      reviewCount: 61,
      stock: 24,
      size: '60 Patches (30 Pairs)',
      description: 'Cooling golden hydrogel eye masks drenched in niacinamide, hyaluronic acid, and soothing botanicals to revive tired under-eyes in 15 minutes.',
      ingredients: 'Aqua, Glycerin, Chondrus Crispus Powder, Niacinamide, Sodium Hyaluronate, Colloidal Gold.',
      benefits: ['Depuffs and cools tired mornings instantly', 'Plumps dry under-eye crease lines', 'Ideal prep before concealer application'],
      usage: 'Place one pair beneath clean eyes for 15 minutes, then gently pat in remaining essence.',
      keywords: ['vanity', 'eye patches', 'hydrogel', 'gold', 'under eye'],
      status: 'Active',
      featured: false,
      bestSeller: false,
      newArrival: true,
      createdAt: '2026-12-20'
    }
  ];

  var DEFAULT_COUPONS = [
    {
      id: 'CPN-01',
      code: 'WELCOME10',
      discountType: 'percentage',
      discountValue: 10,
      minOrder: 499,
      maxDiscount: 500,
      expiryDate: '2027-12-31',
      status: 'Active'
    },
    {
      id: 'CPN-02',
      code: 'BEAUTY15',
      discountType: 'percentage',
      discountValue: 15,
      minOrder: 999,
      maxDiscount: 750,
      expiryDate: '2027-12-31',
      status: 'Active'
    },
    {
      id: 'CPN-03',
      code: 'NAYZORA20',
      discountType: 'percentage',
      discountValue: 20,
      minOrder: 1499,
      maxDiscount: 1200,
      expiryDate: '2027-12-31',
      status: 'Active'
    }
  ];

  var DEFAULT_USERS = [
    {
      id: 'USR-1001',
      name: 'Ananya Sharma',
      email: 'ananya@example.com',
      phone: '9876543210',
      password: 'password123',
      accountType: 'buyer',
      shopName: '',
      shopBio: '',
      createdAt: '2026-09-12',
      addresses: [
        {
          id: 'ADDR-1',
          label: 'Home',
          address: '42 Lotus Enclave, Bandra West',
          city: 'Mumbai',
          state: 'Maharashtra',
          pin: '400050'
        }
      ]
    },
    {
      id: 'USR-1002',
      name: 'Meera Kapoor',
      email: 'meera@example.com',
      phone: '9820112233',
      password: 'password123',
      accountType: 'seller',
      shopName: 'Meera Botanicals Studio',
      shopBio: 'Small-batch artisanal fragrances, cold-pressed oils, and clean botanical rituals.',
      createdAt: '2026-10-04',
      addresses: [
        {
          id: 'ADDR-2',
          label: 'Studio',
          address: '18 Indiranagar 100 Feet Road',
          city: 'Bengaluru',
          state: 'Karnataka',
          pin: '560038'
        }
      ]
    }
  ];

  var DEFAULT_ORDERS = [
    {
      id: 'NZ-ORD-8421',
      userId: 'USR-1001',
      customer: {
        name: 'Ananya Sharma',
        email: 'ananya@example.com',
        phone: '9876543210',
        address: '42 Lotus Enclave, Bandra West',
        city: 'Mumbai',
        state: 'Maharashtra',
        pin: '400050',
        instructions: 'Leave with building concierge.'
      },
      items: [
        {
          productId: 'NZP-102',
          name: 'Radiance 2% Hyaluronic & Saffron Elixir Serum',
          image: 'assets/images/products/serum-bottle.svg',
          price: 1299,
          quantity: 1,
          lineTotal: 1299
        },
        {
          productId: 'NZP-202',
          name: 'Cashmere Matte Velvet Lipstick — Dusty Rose',
          image: 'assets/images/products/lipstick-velvet.svg',
          price: 899,
          quantity: 1,
          lineTotal: 899
        }
      ],
      subtotal: 2198,
      discount: 330,
      couponCode: 'BEAUTY15',
      shipping: 0,
      total: 1868,
      paymentMethod: 'UPI Demo',
      status: 'Delivered',
      createdAt: '2026-10-18T11:20:00.000Z',
      statusHistory: {
        'Pending': '2026-10-18T11:20:00.000Z',
        'Confirmed': '2026-10-18T11:45:00.000Z',
        'Processing': '2026-10-18T16:10:00.000Z',
        'Shipped': '2026-10-19T10:30:00.000Z',
        'Reached CPD Center': '2026-10-20T06:45:00.000Z',
        'Out for Delivery': '2026-10-21T08:15:00.000Z',
        'Delivered': '2026-10-21T14:40:00.000Z'
      }
    },
    {
      id: 'NZ-ORD-8476',
      userId: 'USR-1002',
      customer: {
        name: 'Meera Kapoor',
        email: 'meera@example.com',
        phone: '9820112233',
        address: '18 Indiranagar 100 Feet Road',
        city: 'Bengaluru',
        state: 'Karnataka',
        pin: '560038',
        instructions: ''
      },
      items: [
        {
          productId: 'NZP-501',
          name: 'Ambre Doré Signature Eau de Parfum',
          image: 'assets/images/products/parfum-flacon.svg',
          price: 2899,
          quantity: 1,
          lineTotal: 2899
        }
      ],
      subtotal: 2899,
      discount: 580,
      couponCode: 'NAYZORA20',
      shipping: 0,
      total: 2319,
      paymentMethod: 'Card Demo',
      status: 'Reached CPD Center',
      createdAt: '2026-11-22T15:45:00.000Z',
      statusHistory: {
        'Pending': '2026-11-22T15:45:00.000Z',
        'Confirmed': '2026-11-22T16:05:00.000Z',
        'Processing': '2026-11-23T09:30:00.000Z',
        'Shipped': '2026-11-24T13:15:00.000Z',
        'Reached CPD Center': '2026-11-25T05:20:00.000Z'
      }
    },
    {
      id: 'NZ-ORD-8524',
      userId: 'USR-1001',
      customer: {
        name: 'Ananya Sharma',
        email: 'ananya@example.com',
        phone: '9876543210',
        address: '42 Lotus Enclave, Bandra West',
        city: 'Mumbai',
        state: 'Maharashtra',
        pin: '400050',
        instructions: 'Gift wrap with note please.'
      },
      items: [
        {
          productId: 'NZP-208',
          name: 'Jardin Botanique 8-Shade Velvet Eyeshadow Palette',
          image: 'assets/images/products/palette-shadow.svg',
          price: 1899,
          quantity: 1,
          lineTotal: 1899
        },
        {
          productId: 'NZP-505',
          name: 'Santal Emerald & Wild Fig Soy Atelier Candle',
          image: 'assets/images/products/candle-vessel.svg',
          price: 1699,
          quantity: 1,
          lineTotal: 1699
        }
      ],
      subtotal: 3598,
      discount: 720,
      couponCode: 'NAYZORA20',
      shipping: 0,
      total: 2878,
      paymentMethod: 'UPI Demo',
      status: 'Processing',
      createdAt: '2026-11-28T10:15:00.000Z',
      statusHistory: {
        'Pending': '2026-11-28T10:15:00.000Z',
        'Confirmed': '2026-11-28T10:40:00.000Z',
        'Processing': '2026-11-29T11:05:00.000Z'
      }
    },
    {
      id: 'NZ-ORD-8510',
      userId: 'USR-1001',
      customer: {
        name: 'Ananya Sharma',
        email: 'ananya@example.com',
        phone: '9876543210',
        address: '42 Lotus Enclave, Bandra West',
        city: 'Mumbai',
        state: 'Maharashtra',
        pin: '400050',
        instructions: 'Call upon arrival.'
      },
      items: [
        {
          productId: 'NZP-401',
          name: 'Whipped Vanilla & Shea Cloud Body Butter',
          image: 'assets/images/products/body-butter.svg',
          price: 949,
          quantity: 1,
          lineTotal: 949
        }
      ],
      subtotal: 949,
      discount: 0,
      couponCode: null,
      shipping: 50,
      total: 999,
      paymentMethod: 'Cash on Delivery',
      status: 'Confirmed',
      createdAt: '2026-11-29T09:10:00.000Z',
      statusHistory: {
        'Pending': '2026-11-29T09:10:00.000Z',
        'Confirmed': '2026-11-29T09:35:00.000Z'
      }
    }
  ];

  var DEFAULT_REVIEWS = [
    {
      id: 'REV-1',
      productId: 'NZP-102',
      author: 'Ananya Sharma',
      rating: 5,
      title: 'Instant glass-skin glow without stickiness',
      comment: 'Within a week of using the Radiance Saffron Elixir morning and night, my skin looked calmer, plumper, and noticeably brighter under makeup.',
      status: 'Approved',
      createdAt: '2026-10-24'
    },
    {
      id: 'REV-2',
      productId: 'NZP-202',
      author: 'Rhea Malhotra',
      rating: 5,
      title: 'The most flattering dusty rose matte',
      comment: 'Feels like cashmere on the lips and never settles into dry patches. The champagne gold case feels truly couture in my handbag.',
      status: 'Approved',
      createdAt: '2026-11-02'
    },
    {
      id: 'REV-3',
      productId: 'NZP-501',
      author: 'Meera Kapoor',
      rating: 5,
      title: 'Warm, intimate, and lasts all evening',
      comment: 'Ambre Doré strikes the perfect balance of soft rose and golden sandalwood. I receive compliments every single time I wear it.',
      status: 'Approved',
      createdAt: '2026-11-18'
    },
    {
      id: 'REV-4',
      productId: 'NZP-303',
      author: 'Kavya Nair',
      rating: 5,
      title: 'Tamed my frizz in two drops',
      comment: 'Lightweight enough for fine hair yet deeply nourishing. My blowouts stay glossy for three days straight.',
      status: 'Approved',
      createdAt: '2026-11-19'
    }
  ];

  var BRAND_LOGO_URL = 'src/assets/images/nayzora_brand_logo_1796184485242.jpg';
  var STUDIO_PHOTOS = {
    cleanser: 'src/assets/images/skincare_cleanser_pump_1796442172779.jpg',
    serum: 'src/assets/images/skincare_serum_photo_1796184487761.jpg',
    centellaAmpoule: 'src/assets/images/skincare_centella_ampoule_1797501688242.jpg',
    niacinamideBlue: 'src/assets/images/skincare_niacinamide_blue_1797501689593.jpg',
    moisturizer: 'src/assets/images/skincare_moisturizer_jar_1796442174367.jpg',
    sunscreen: 'src/assets/images/skincare_sunscreen_tube_1796442175580.jpg',
    koreanSet: 'src/assets/images/skincare_korean_set_1796442175234.jpg',
    white4PieceSkincare: 'src/assets/images/skincare_white_4piece_1796530072036.jpg',
    pastelSerums: 'src/assets/images/skincare_pastel_serums_1796530075091.jpg',
    faceMakeup: 'src/assets/images/women_face_makeup_1796414833473.jpg',
    blushCompact: 'src/assets/images/makeup_blush_compact_1796442178828.jpg',
    lipstick: 'src/assets/images/makeup_lipstick_photo_1796184487870.jpg',
    dustyRoseLipstick: 'src/assets/images/makeup_dusty_rose_lipstick_1797501691911.jpg',
    lipGloss: 'src/assets/images/women_lip_products_1796414835234.jpg',
    eyeMakeup: 'src/assets/images/women_eye_makeup_1796414836004.jpg',
    eyeshadowBotanique: 'src/assets/images/makeup_eyeshadow_botanique_1797501694678.jpg',
    bridalKit: 'src/assets/images/makeup_bridal_kit_1796443489366.jpg',
    bbCcPrimer: 'src/assets/images/makeup_bb_cc_primer_1796443490570.jpg',
    ccPrimerTrio: 'src/assets/images/makeup_cc_primer_trio_1797501692001.jpg',
    roseGelPrimer: 'src/assets/images/makeup_rose_gel_primer_1797501688562.jpg',
    fixerSpray: 'src/assets/images/makeup_fixer_spray_1796443489889.jpg',
    liquidLipsticks: 'src/assets/images/makeup_liquid_lipsticks_1796443489477.jpg',
    vanityCase: 'src/assets/images/makeup_vanity_case_1796443492417.jpg',
    lashesContour: 'src/assets/images/makeup_lashes_contour_1796443494731.jpg',
    heartGiftBox: 'src/assets/images/makeup_heart_giftbox_1796530069091.jpg',
    spongesBrushes: 'src/assets/images/makeup_sponges_brushes_1796530069509.jpg',
    bananaCompact: 'src/assets/images/makeup_banana_compact_1796530070950.jpg',
    polkaVanity: 'src/assets/images/makeup_polka_vanity_1796530072011.jpg',
    loosePowderJar: 'src/assets/images/makeup_loose_powder_jar_1797498848858.jpg',
    matteLipstickSet: 'src/assets/images/makeup_matte_lipstick_set_1797498848840.jpg',
    shampoo: 'src/assets/images/haircare_shampoo_set_1796442177064.jpg',
    hairElixir: 'src/assets/images/haircare_elixir_photo_1796184489600.jpg',
    bodyButter: 'src/assets/images/bath_body_butter_photo_1796184491091.jpg',
    nailCare: 'src/assets/images/women_nail_care_1796414836287.jpg',
    fragrance: 'src/assets/images/fragrance_parfum_photo_1796184492773.jpg',
    womenRosePerfume: 'src/assets/images/women_rose_perfume_1797441827959.jpg',
    womenPerfumeGiftset: 'src/assets/images/women_perfume_giftset_1797441829957.jpg',
    womenParfumOil: 'src/assets/images/women_parfum_oil_1797441828596.jpg',
    amberPerfume: 'src/assets/images/perfume_amber_velours_1797498846352.jpg',
    candleDiffuser: 'src/assets/images/perfume_candle_diffuser_1797498846828.jpg',
    mistLavender: 'src/assets/images/perfume_mist_lavender_1797498848048.jpg',
    peonyPerfume: 'src/assets/images/perfume_peony_cristal_1797498846773.jpg',
    tools: 'src/assets/images/women_beauty_tools_1796414837847.jpg',
    giftSet: 'src/assets/images/women_luxury_giftset_1796414838756.jpg',
    bakuchiolNightCream: 'src/assets/images/skincare_bakuchiol_cream_1797521983122.jpg',
    champagneHighlighter: 'src/assets/images/makeup_champagne_highlighter_1797521984120.jpg',
    keratinHairMask: 'src/assets/images/haircare_keratin_mask_1797521982862.jpg',
    rosemaryScalpSerum: 'src/assets/images/haircare_scalp_serum_1797521980205.jpg',
    himalayanRoseScrub: 'src/assets/images/bath_rose_scrub_1797521983416.jpg',
    oudDamaskExtrait: 'src/assets/images/perfume_oud_velvet_1797521987505.jpg',
    emeraldCamelliaCream: 'src/assets/images/nz_caviar_peptide_cream_1797832897118.jpg',
    velourLipElixir: 'src/assets/images/nz_velvet_lip_elixir_1797832952197.jpg',
    amberNeroliBathOil: 'src/assets/images/nz_neroli_bath_oil_1797832953136.jpg',
    safranRubisExtrait: 'src/assets/images/nz_damask_saffron_extrait_1797832953960.jpg',
    saffronEyeSerum: 'src/assets/images/nz_saffron_eye_serum_1797834169034.jpg',
    silkCushionCompact: 'src/assets/images/nz_silk_cushion_compact_1797834167787.jpg',
    camelliaHairMist: 'src/assets/images/nz_camellia_hair_mist_1797834167786.jpg',
    irisVioletParfum: 'src/assets/images/nz_iris_violet_parfum_1797834169584.jpg'
  };

  var STUDIO_PHOTO_VALUES = Object.keys(STUDIO_PHOTOS).map(function (k) { return STUDIO_PHOTOS[k]; });

  var EXPLICIT_CURATED_PHOTOS = [
    STUDIO_PHOTOS.heartGiftBox,
    STUDIO_PHOTOS.spongesBrushes,
    STUDIO_PHOTOS.bananaCompact,
    STUDIO_PHOTOS.polkaVanity,
    STUDIO_PHOTOS.white4PieceSkincare,
    STUDIO_PHOTOS.pastelSerums,
    STUDIO_PHOTOS.loosePowderJar,
    STUDIO_PHOTOS.matteLipstickSet,
    STUDIO_PHOTOS.womenRosePerfume,
    STUDIO_PHOTOS.womenPerfumeGiftset,
    STUDIO_PHOTOS.womenParfumOil,
    STUDIO_PHOTOS.amberPerfume,
    STUDIO_PHOTOS.candleDiffuser,
    STUDIO_PHOTOS.mistLavender,
    STUDIO_PHOTOS.peonyPerfume,
    STUDIO_PHOTOS.centellaAmpoule,
    STUDIO_PHOTOS.niacinamideBlue,
    STUDIO_PHOTOS.roseGelPrimer,
    STUDIO_PHOTOS.ccPrimerTrio,
    STUDIO_PHOTOS.dustyRoseLipstick,
    STUDIO_PHOTOS.eyeshadowBotanique,
    STUDIO_PHOTOS.bakuchiolNightCream,
    STUDIO_PHOTOS.champagneHighlighter,
    STUDIO_PHOTOS.keratinHairMask,
    STUDIO_PHOTOS.rosemaryScalpSerum,
    STUDIO_PHOTOS.himalayanRoseScrub,
    STUDIO_PHOTOS.oudDamaskExtrait,
    STUDIO_PHOTOS.emeraldCamelliaCream,
    STUDIO_PHOTOS.velourLipElixir,
    STUDIO_PHOTOS.amberNeroliBathOil,
    STUDIO_PHOTOS.safranRubisExtrait,
    STUDIO_PHOTOS.saffronEyeSerum,
    STUDIO_PHOTOS.silkCushionCompact,
    STUDIO_PHOTOS.camelliaHairMist,
    STUDIO_PHOTOS.irisVioletParfum
  ];

  // Exact 1-to-1 bijection across all 50 curated products and all 50 studio product photos
  var CURATED_ID_PHOTOS = {
    // Skincare (12)
    'NZP-101': STUDIO_PHOTOS.cleanser,
    'NZP-102': STUDIO_PHOTOS.serum,
    'NZP-103': STUDIO_PHOTOS.moisturizer,
    'NZP-104': STUDIO_PHOTOS.sunscreen,
    'NZP-116': STUDIO_PHOTOS.pastelSerums,
    'NZP-128': STUDIO_PHOTOS.tools,
    'NZP-191': STUDIO_PHOTOS.centellaAmpoule,
    'NZP-192': STUDIO_PHOTOS.koreanSet,
    'NZP-194': STUDIO_PHOTOS.giftSet,
    'NZP-195': STUDIO_PHOTOS.bakuchiolNightCream,
    'NZP-627': STUDIO_PHOTOS.white4PieceSkincare,
    'NZP-628': STUDIO_PHOTOS.niacinamideBlue,

    // Makeup (23)
    'NZP-201': STUDIO_PHOTOS.faceMakeup,
    'NZP-202': STUDIO_PHOTOS.dustyRoseLipstick,
    'NZP-203': STUDIO_PHOTOS.blushCompact,
    'NZP-206': STUDIO_PHOTOS.lipGloss,
    'NZP-208': STUDIO_PHOTOS.eyeshadowBotanique,
    'NZP-291': STUDIO_PHOTOS.bridalKit,
    'NZP-292': STUDIO_PHOTOS.bbCcPrimer,
    'NZP-293': STUDIO_PHOTOS.fixerSpray,
    'NZP-294': STUDIO_PHOTOS.liquidLipsticks,
    'NZP-295': STUDIO_PHOTOS.vanityCase,
    'NZP-296': STUDIO_PHOTOS.lashesContour,
    'NZP-297': STUDIO_PHOTOS.champagneHighlighter,
    'NZP-601': STUDIO_PHOTOS.heartGiftBox,
    'NZP-605': STUDIO_PHOTOS.eyeMakeup,
    'NZP-608': STUDIO_PHOTOS.matteLipstickSet,
    'NZP-609': STUDIO_PHOTOS.lipstick,
    'NZP-611': STUDIO_PHOTOS.ccPrimerTrio,
    'NZP-614': STUDIO_PHOTOS.roseGelPrimer,
    'NZP-616': STUDIO_PHOTOS.bananaCompact,
    'NZP-619': STUDIO_PHOTOS.loosePowderJar,
    'NZP-620': STUDIO_PHOTOS.spongesBrushes,
    'NZP-625': STUDIO_PHOTOS.polkaVanity,
    'NZP-626': STUDIO_PHOTOS.nailCare,

    // Haircare (4)
    'NZP-301': STUDIO_PHOTOS.shampoo,
    'NZP-303': STUDIO_PHOTOS.hairElixir,
    'NZP-304': STUDIO_PHOTOS.keratinHairMask,
    'NZP-305': STUDIO_PHOTOS.rosemaryScalpSerum,

    // Bath & Body (2)
    'NZP-401': STUDIO_PHOTOS.bodyButter,
    'NZP-402': STUDIO_PHOTOS.himalayanRoseScrub,

    // Fragrance (9)
    'NZP-501': STUDIO_PHOTOS.amberPerfume,
    'NZP-505': STUDIO_PHOTOS.candleDiffuser,
    'NZP-507': STUDIO_PHOTOS.fragrance,
    'NZP-510': STUDIO_PHOTOS.mistLavender,
    'NZP-513': STUDIO_PHOTOS.womenRosePerfume,
    'NZP-514': STUDIO_PHOTOS.womenPerfumeGiftset,
    'NZP-515': STUDIO_PHOTOS.womenParfumOil,
    'NZP-516': STUDIO_PHOTOS.peonyPerfume,
    'NZP-517': STUDIO_PHOTOS.oudDamaskExtrait,
    'NZP-196': STUDIO_PHOTOS.emeraldCamelliaCream,
    'NZP-298': STUDIO_PHOTOS.velourLipElixir,
    'NZP-403': STUDIO_PHOTOS.amberNeroliBathOil,
    'NZP-518': STUDIO_PHOTOS.safranRubisExtrait,
    'NZP-197': STUDIO_PHOTOS.saffronEyeSerum,
    'NZP-299': STUDIO_PHOTOS.silkCushionCompact,
    'NZP-306': STUDIO_PHOTOS.camelliaHairMist,
    'NZP-519': STUDIO_PHOTOS.irisVioletParfum
  };

  var DEFAULT_COLOR_EDITIONS = {
    'NZP-191': { productGroup: 'Facial Serum', colorName: 'Golden Honey Amber', colorHex: '#D8A04A' },
    'NZP-192': { productGroup: 'Skincare Kit', colorName: 'Pastel Sakura Pink', colorHex: '#F4C3D2' },
    'NZP-194': { productGroup: 'Skincare Kit', colorName: 'Soft Pearl Ivory', colorHex: '#E8DFD3' },
    'NZP-291': { productGroup: 'Complete Makeup Kit', colorName: 'Blush Ivory Ribbon', colorHex: '#E8B7C2' },
    'NZP-292': { productGroup: 'BB & CC Cream', colorName: 'Pastel Blush', colorHex: '#F2B8C6' },
    'NZP-293': { productGroup: 'Makeup Fixer', colorName: 'Frosted Champagne', colorHex: '#DEC9B0' },
    'NZP-294': { productGroup: 'Liquid Lipstick Set', colorName: 'Dusty Rose', colorHex: '#C47D88' },
    'NZP-295': { productGroup: 'Vanity Makeup Case', colorName: 'Pastel Blush Pink', colorHex: '#F3C2CF' },
    'NZP-296': { productGroup: 'Eye & Sculpt Edit', colorName: 'Pearl Blush Rose', colorHex: '#E5B0BE' }
  };

  var ORIGINAL_PHOTOS = {
    'Skincare': STUDIO_PHOTOS.koreanSet,
    'Makeup': STUDIO_PHOTOS.blushCompact,
    'Haircare': STUDIO_PHOTOS.shampoo,
    'Bath & Body': STUDIO_PHOTOS.bodyButter,
    'Fragrance': STUDIO_PHOTOS.fragrance
  };

  function isLegacySvgPath(src) {
    return typeof src === 'string' && src.indexOf('.svg') !== -1 && src.indexOf('data:') !== 0;
  }

  function getOriginalPhotoForCategory(catName) {
    return ORIGINAL_PHOTOS[catName] || STUDIO_PHOTOS.koreanSet;
  }

  function getOriginalPhotoForProduct(prod) {
    if (!prod) return STUDIO_PHOTOS.serum;
    if (prod.id && CURATED_ID_PHOTOS[prod.id]) {
      return CURATED_ID_PHOTOS[prod.id];
    }
    if (prod.image && EXPLICIT_CURATED_PHOTOS.indexOf(prod.image) !== -1) {
      return prod.image;
    }
    var cat = String(prod.category || '').toLowerCase();
    var text = [prod.subcategory || '', prod.name || '', (prod.keywords || []).join(' ')].join(' ').toLowerCase();

    if (/heart-shaped|heart box|magenta noir/.test(text)) {
      return STUDIO_PHOTOS.heartGiftBox;
    }
    if (/polka-dot|polka dot|hot fuchsia polka/.test(text)) {
      return STUDIO_PHOTOS.polkaVanity;
    }
    if (/alabaster white|minimalist daily facial/.test(text)) {
      return STUDIO_PHOTOS.white4PieceSkincare;
    }
    if (/centella|madagascar/.test(text)) {
      return STUDIO_PHOTOS.centellaAmpoule;
    }
    if (/periwinkle/.test(text)) {
      return STUDIO_PHOTOS.niacinamideBlue;
    }
    if (/pastel peptide|sunlit citrus|botanical mint sage/.test(text)) {
      return STUDIO_PHOTOS.pastelSerums;
    }
    if (/loose powder|loose setting powder|banana/.test(text)) {
      return STUDIO_PHOTOS.loosePowderJar;
    }
    if (/deep maroon|burgundy|wine lipstick/.test(text)) {
      return STUDIO_PHOTOS.matteLipstickSet;
    }
    if (/dusty rose/.test(text) && /lipstick/.test(text)) {
      return STUDIO_PHOTOS.dustyRoseLipstick;
    }
    if (/jardin botanique/.test(text)) {
      return STUDIO_PHOTOS.eyeshadowBotanique;
    }
    if (/rose gel.*primer|crystal rose/.test(text)) {
      return STUDIO_PHOTOS.roseGelPrimer;
    }
    if (/complexion trio|velvet bb/.test(text)) {
      return STUDIO_PHOTOS.ccPrimerTrio;
    }
    if (/teardrop|blender sponge/.test(text)) {
      return STUDIO_PHOTOS.spongesBrushes;
    }
    if (/nail|cuticle|gel polish|top coat|base coat/.test(text)) {
      return STUDIO_PHOTOS.nailCare;
    }
    if (/bridal|makeup hamper|complete.*makeup|makeup kit|makeup set/.test(text)) {
      return STUDIO_PHOTOS.bridalKit;
    }
    if (/vanity|organizer|makeup case|cosmetic box|makeup bag/.test(text)) {
      return STUDIO_PHOTOS.vanityCase;
    }
    if (/brush|blender|sponge|roller|gua sha|straightener|curler|dryer|manicure/.test(text)) {
      return STUDIO_PHOTOS.tools;
    }
    if (/4-piece|routine kit|rice & ceramide|korean.*kit|korean.*set/.test(text)) {
      return STUDIO_PHOTOS.koreanSet;
    }
    if (/gift set|gift box|self-care|travel kit|luxury.*kit/.test(text)) {
      return STUDIO_PHOTOS.giftSet;
    }

    if (cat === 'haircare' || /shampoo|conditioner|hair mask|hair oil|hair serum|hair spray|heat protectant|scalp|hair growth/.test(text)) {
      if (/perfume|mist/.test(text)) return STUDIO_PHOTOS.mistLavender;
      if (/keratin|hair mask|masque/.test(text)) return STUDIO_PHOTOS.keratinHairMask;
      if (/rosemary|scalp|redensyl|density/.test(text)) return STUDIO_PHOTOS.rosemaryScalpSerum;
      if (/scrub/.test(text)) return STUDIO_PHOTOS.himalayanRoseScrub;
      if (/oil|elixir/.test(text)) return STUDIO_PHOTOS.hairElixir;
      return STUDIO_PHOTOS.shampoo;
    }

    if (cat === 'fragrance' || /parfum|perfume|toilette|cologne|candle|body mist|fragrance|diffuser/.test(text)) {
      if (/candle|diffuser/.test(text)) return STUDIO_PHOTOS.candleDiffuser;
      if (/gift set|coffret/.test(text)) return STUDIO_PHOTOS.womenPerfumeGiftset;
      if (/discovery|trio/.test(text)) return STUDIO_PHOTOS.giftSet;
      if (/lavender|pillow mist|linen|solid/.test(text)) return STUDIO_PHOTOS.mistLavender;
      if (/roll-on|parfum oil|body mist/.test(text)) return STUDIO_PHOTOS.womenParfumOil;
      if (/oud/.test(text)) return STUDIO_PHOTOS.oudDamaskExtrait;
      if (/amber|saffron/.test(text)) return STUDIO_PHOTOS.amberPerfume;
      if (/peony|lychee|musk/.test(text)) return STUDIO_PHOTOS.peonyPerfume;
      if (/rose|floral|damask|lotus|women/.test(text)) return STUDIO_PHOTOS.womenRosePerfume;
      return STUDIO_PHOTOS.fragrance;
    }

    if (cat === 'bath & body' || /body butter|body scrub|body wash|body lotion|hand cream|foot cream|shower|bath|deodorant/.test(text)) {
      if (/scrub|polish|salt/.test(text)) return STUDIO_PHOTOS.himalayanRoseScrub;
      if (/body oil|shimmer/.test(text)) return STUDIO_PHOTOS.hairElixir;
      if (/body serum/.test(text)) return STUDIO_PHOTOS.pastelSerums;
      if (/body wash|shower|cleansing/.test(text)) return STUDIO_PHOTOS.cleanser;
      if (/lotion|hand cream|foot cream/.test(text)) return STUDIO_PHOTOS.sunscreen;
      if (/mist/.test(text)) return STUDIO_PHOTOS.mistLavender;
      return STUDIO_PHOTOS.bodyButter;
    }

    if (cat === 'makeup' || /lipstick|lip gloss|lip oil|lip tint|lip balm|lip liner|lip scrub|foundation|concealer|blush|bronzer|contour|highlighter|compact|primer|mascara|eyeliner|kajal|eyeshadow|brow|lash|bb cream|cc cream|setting spray|makeup fixer|loose powder/.test(text)) {
      if (/highlighter|illuminator|baked/.test(text)) return STUDIO_PHOTOS.champagneHighlighter;
      if (/bb cream|cc cream|bb & cc|primer/.test(text)) return STUDIO_PHOTOS.bbCcPrimer;
      if (/setting spray|makeup fixer|concealer/.test(text)) return STUDIO_PHOTOS.fixerSpray;
      if (/loose powder/.test(text)) return STUDIO_PHOTOS.loosePowderJar;
      if (/liquid lipstick|matte liquid|lip set|lipstick combo/.test(text)) return STUDIO_PHOTOS.liquidLipsticks;
      if (/false eyelash|lash|eyeliner|kajal|contour/.test(text)) return STUDIO_PHOTOS.lashesContour;
      if (/eyeshadow|palette|mascara|brow/.test(text)) return STUDIO_PHOTOS.eyeMakeup;
      if (/lip gloss|lip oil|lip tint|lip balm|lip scrub/.test(text)) return STUDIO_PHOTOS.lipGloss;
      if (/lipstick|lip liner/.test(text)) return STUDIO_PHOTOS.lipstick;
      if (/blush|bronzer|compact|powder/.test(text)) return STUDIO_PHOTOS.blushCompact;
      return STUDIO_PHOTOS.faceMakeup;
    }

    if (/sunscreen|spf/.test(text)) return STUDIO_PHOTOS.sunscreen;
    if (/cleanser|face wash|micellar|makeup remover|foaming|wash/.test(text)) return STUDIO_PHOTOS.cleanser;
    if (/toner|essence|mist|kit|set/.test(text)) return STUDIO_PHOTOS.koreanSet;
    if (/bakuchiol|bio-collagen|night recovery/.test(text)) return STUDIO_PHOTOS.bakuchiolNightCream;
    if (/moisturizer|night cream|eye cream|cream|mask|balm|butter|sleeping/.test(text)) return STUDIO_PHOTOS.moisturizer;
    if (/serum|elixir|ampoule|oil|drops|niacinamide|vitamin c|retinol|hyaluronic|centella|peptide/.test(text)) return STUDIO_PHOTOS.serum;

    return getOriginalPhotoForCategory(prod.category);
  }

  function getOriginalGalleryForProduct(prod) {
    var primary = getOriginalPhotoForProduct(prod);
    var cat = String((prod && prod.category) || '');
    var secondary = STUDIO_PHOTOS.koreanSet;
    if (cat === 'Makeup') {
      if (primary === STUDIO_PHOTOS.heartGiftBox) secondary = STUDIO_PHOTOS.bridalKit;
      else if (primary === STUDIO_PHOTOS.polkaVanity) secondary = STUDIO_PHOTOS.vanityCase;
      else if (primary === STUDIO_PHOTOS.spongesBrushes) secondary = STUDIO_PHOTOS.tools;
      else if (primary === STUDIO_PHOTOS.bananaCompact) secondary = STUDIO_PHOTOS.fixerSpray;
      else if (primary === STUDIO_PHOTOS.loosePowderJar) secondary = STUDIO_PHOTOS.bananaCompact;
      else if (primary === STUDIO_PHOTOS.matteLipstickSet) secondary = STUDIO_PHOTOS.lipstick;
      else if (primary === STUDIO_PHOTOS.dustyRoseLipstick) secondary = STUDIO_PHOTOS.liquidLipsticks;
      else if (primary === STUDIO_PHOTOS.eyeshadowBotanique) secondary = STUDIO_PHOTOS.eyeMakeup;
      else if (primary === STUDIO_PHOTOS.roseGelPrimer) secondary = STUDIO_PHOTOS.bbCcPrimer;
      else if (primary === STUDIO_PHOTOS.ccPrimerTrio) secondary = STUDIO_PHOTOS.faceMakeup;
      else if (primary === STUDIO_PHOTOS.bridalKit) secondary = STUDIO_PHOTOS.vanityCase;
      else if (primary === STUDIO_PHOTOS.bbCcPrimer) secondary = STUDIO_PHOTOS.faceMakeup;
      else if (primary === STUDIO_PHOTOS.fixerSpray) secondary = STUDIO_PHOTOS.blushCompact;
      else if (primary === STUDIO_PHOTOS.liquidLipsticks) secondary = STUDIO_PHOTOS.lipstick;
      else if (primary === STUDIO_PHOTOS.vanityCase) secondary = STUDIO_PHOTOS.tools;
      else if (primary === STUDIO_PHOTOS.lashesContour) secondary = STUDIO_PHOTOS.eyeMakeup;
      else if (primary === STUDIO_PHOTOS.champagneHighlighter) secondary = STUDIO_PHOTOS.blushCompact;
      else secondary = primary === STUDIO_PHOTOS.blushCompact ? STUDIO_PHOTOS.faceMakeup : STUDIO_PHOTOS.blushCompact;
    } else if (cat === 'Haircare') {
      if (primary === STUDIO_PHOTOS.keratinHairMask) secondary = STUDIO_PHOTOS.shampoo;
      else if (primary === STUDIO_PHOTOS.rosemaryScalpSerum) secondary = STUDIO_PHOTOS.hairElixir;
      else secondary = primary === STUDIO_PHOTOS.shampoo ? STUDIO_PHOTOS.keratinHairMask : STUDIO_PHOTOS.rosemaryScalpSerum;
    } else if (cat === 'Bath & Body') {
      secondary = primary === STUDIO_PHOTOS.himalayanRoseScrub ? STUDIO_PHOTOS.bodyButter : STUDIO_PHOTOS.himalayanRoseScrub;
    } else if (cat === 'Fragrance') {
      if (primary === STUDIO_PHOTOS.oudDamaskExtrait) secondary = STUDIO_PHOTOS.womenRosePerfume;
      else if (primary === STUDIO_PHOTOS.womenPerfumeGiftset) secondary = STUDIO_PHOTOS.womenRosePerfume;
      else if (primary === STUDIO_PHOTOS.amberPerfume) secondary = STUDIO_PHOTOS.fragrance;
      else if (primary === STUDIO_PHOTOS.candleDiffuser) secondary = STUDIO_PHOTOS.amberPerfume;
      else if (primary === STUDIO_PHOTOS.mistLavender) secondary = STUDIO_PHOTOS.peonyPerfume;
      else if (primary === STUDIO_PHOTOS.peonyPerfume) secondary = STUDIO_PHOTOS.womenRosePerfume;
      else secondary = primary === STUDIO_PHOTOS.womenRosePerfume ? STUDIO_PHOTOS.fragrance : STUDIO_PHOTOS.womenPerfumeGiftset;
    } else {
      if (primary === STUDIO_PHOTOS.bakuchiolNightCream) secondary = STUDIO_PHOTOS.moisturizer;
      else if (primary === STUDIO_PHOTOS.white4PieceSkincare) secondary = STUDIO_PHOTOS.koreanSet;
      else if (primary === STUDIO_PHOTOS.pastelSerums) secondary = STUDIO_PHOTOS.moisturizer;
      else if (primary === STUDIO_PHOTOS.centellaAmpoule) secondary = STUDIO_PHOTOS.koreanSet;
      else if (primary === STUDIO_PHOTOS.niacinamideBlue) secondary = STUDIO_PHOTOS.white4PieceSkincare;
      else secondary = primary === STUDIO_PHOTOS.koreanSet ? STUDIO_PHOTOS.moisturizer : STUDIO_PHOTOS.koreanSet;
    }
    return [primary, secondary];
  }

  var LEGACY_IMAGE_RENAMES = {
    'makeup_heart_giftbox_1796480998163.jpg': 'makeup_heart_giftbox_1796530069091.jpg',
    'makeup_sponges_brushes_1796480997794.jpg': 'makeup_sponges_brushes_1796530069509.jpg',
    'makeup_banana_compact_1796480999611.jpg': 'makeup_banana_compact_1796530070950.jpg',
    'makeup_polka_vanity_1796481000549.jpg': 'makeup_polka_vanity_1796530072011.jpg',
    'skincare_white_4piece_1796481000936.jpg': 'skincare_white_4piece_1796530072036.jpg',
    'skincare_pastel_serums_1796481003991.jpg': 'skincare_pastel_serums_1796530075091.jpg'
  };

  function normalizeAssetPath(src) {
    if (typeof src !== 'string' || !src) return src;
    if (src.indexOf('data:') === 0 || /^https?:\/\//i.test(src)) return src;
    var next = src.replace(/^\.?\/src\/assets\//, 'src/assets/');
    Object.keys(LEGACY_IMAGE_RENAMES).forEach(function (oldName) {
      if (next.indexOf(oldName) !== -1) {
        next = next.split(oldName).join(LEGACY_IMAGE_RENAMES[oldName]);
      }
    });
    return next;
  }

  function upgradeProductRecord(p) {
    var changed = false;
    var isCustomUpload = typeof p.image === 'string' && p.image.indexOf('data:') === 0;
    var isWinterUpload = typeof p.image === 'string' && p.image.indexOf('assets/images/winter-products/') === 0;
    var isWbProduct = typeof p.id === 'string' && p.id.indexOf('WB-') === 0;
    var hasCuratedIdOverride = Boolean(p.id && CURATED_ID_PHOTOS[p.id]);

    if (typeof p.image === 'string' && !isCustomUpload) {
      var normalizedImg = normalizeAssetPath(p.image);
      if (normalizedImg !== p.image) {
        p.image = normalizedImg;
        changed = true;
      }
    }
    if (Array.isArray(p.gallery) && p.gallery.length > 0) {
      p.gallery = p.gallery.map(function (src) {
        var norm = normalizeAssetPath(src);
        if (norm !== src) changed = true;
        return norm;
      });
    }

    var idealPhoto = getOriginalPhotoForProduct(p);

    if (!isCustomUpload && !isWbProduct && !isWinterUpload) {
      var isManagedStudioPhoto = STUDIO_PHOTO_VALUES.indexOf(p.image) !== -1;
      if (isLegacySvgPath(p.image) || !p.image || (hasCuratedIdOverride && p.image !== idealPhoto) || (isManagedStudioPhoto && p.image !== idealPhoto)) {
        p.image = idealPhoto;
        changed = true;
      }
    }
    if (!Array.isArray(p.gallery) || p.gallery.length === 0 || p.gallery.some(isLegacySvgPath) || changed) {
      if (!isWbProduct && !isWinterUpload) {
        var customImg = isCustomUpload ? p.image : idealPhoto;
        var pair = getOriginalGalleryForProduct(p);
        p.gallery = customImg === pair[0] ? pair : [customImg, pair[0]];
        changed = true;
      }
    }
    if (DEFAULT_COLOR_EDITIONS[p.id]) {
      var defColor = DEFAULT_COLOR_EDITIONS[p.id];
      if (!p.colorName || !p.colorHex || !p.productGroup) {
        p.productGroup = p.productGroup || defColor.productGroup;
        p.colorName = p.colorName || defColor.colorName;
        p.colorHex = p.colorHex || defColor.colorHex;
        changed = true;
      }
    }
    if (!p.qualityGrade && window.NayzoraLogic && window.NayzoraLogic.getProductQualityGrade) {
      p.qualityGrade = window.NayzoraLogic.getProductQualityGrade(p);
      changed = true;
    }
    return changed;
  }

  var DEFAULT_CONTENT = {
    heroKicker: 'Botanical Luxury Atelier',
    heroHeading: 'Discover Your Beauty Ritual',
    heroDescription: 'Elevate your everyday routine with beauty essentials designed to make you feel confident, radiant, and uniquely you.',
    heroImage: ORIGINAL_PHOTOS['Fragrance'],
    promoKicker: 'The Signature Ritual Offer',
    promoHeading: 'Complimentary Velvet Glow Savings',
    promoText: 'Enjoy 20% off curated beauty orders above ₹1,499 with code NAYZORA20 — plus complimentary shipping above ₹999.',
    promoCode: 'NAYZORA20'
  };

  var DEFAULT_SETTINGS = {
    brandName: 'NAYZORA BEAUTY',
    tagline: 'Beauty That Feels Like You.',
    logo: BRAND_LOGO_URL,
    contactEmail: 'concierge@nayzorabeauty.com',
    phone: '+91 22 4890 7720',
    currency: '₹',
    shippingCharge: 50,
    freeShippingThreshold: 999,
    announcementBar: 'Complimentary shipping on orders above ₹999 · Use WELCOME10 for 10% off your first ritual',
    instagram: 'https://instagram.com',
    facebook: 'https://facebook.com',
    pinterest: 'https://pinterest.com'
  };

  function initializeData() {
    // Upgrade default categories & products to original photorealistic images & quality grades
    DEFAULT_CATEGORIES.forEach(function (c) {
      c.image = getOriginalPhotoForCategory(c.name);
    });
    DEFAULT_PRODUCTS.forEach(upgradeProductRecord);
    if (window.NayzoraLogic && window.NayzoraLogic.ensureDistinctProductColors) {
      window.NayzoraLogic.ensureDistinctProductColors(DEFAULT_PRODUCTS);
    }

    var storedCategories = getData(KEYS.CATEGORIES);
    if (!storedCategories || !Array.isArray(storedCategories)) {
      saveData(KEYS.CATEGORIES, DEFAULT_CATEGORIES);
    } else {
      var catChanged = false;
      storedCategories.forEach(function (c) {
        if (isLegacySvgPath(c.image) || !c.image) {
          c.image = getOriginalPhotoForCategory(c.name);
          catChanged = true;
        } else {
          var normCatImg = normalizeAssetPath(c.image);
          if (normCatImg !== c.image) {
            c.image = normCatImg;
            catChanged = true;
          }
        }
      });
      if (catChanged) saveData(KEYS.CATEGORIES, storedCategories);
    }

    // Seed, merge new products, prune deprecated duplicate seeded clones, and sync 1-to-1 curated records
    var storedProducts = getData(KEYS.PRODUCTS);
    if (!storedProducts || !Array.isArray(storedProducts)) {
      saveData(KEYS.PRODUCTS, DEFAULT_PRODUCTS);
    } else {
      var prodChanged = false;
      var defaultMap = {};
      DEFAULT_PRODUCTS.forEach(function (dp) {
        defaultMap[dp.id] = dp;
      });
      var nextStored = [];
      var existingIds = {};
      storedProducts.forEach(function (p) {
        var isDeprecatedSeeded = /^NZP-\d{3}$/.test(String(p.id || '')) && !defaultMap[p.id] && !p.userAdded;
        if (isDeprecatedSeeded) {
          prodChanged = true;
          return;
        }
        var curated = defaultMap[p.id];
        if (curated && !p.userAdded) {
          if (
            p.name !== curated.name ||
            p.featured !== curated.featured ||
            p.bestSeller !== curated.bestSeller ||
            p.newArrival !== curated.newArrival ||
            p.sellerId !== curated.sellerId ||
            p.sellerName !== curated.sellerName ||
            (curated.qualityGrade && p.qualityGrade !== curated.qualityGrade)
          ) {
            p.name = curated.name;
            p.featured = curated.featured;
            p.bestSeller = curated.bestSeller;
            p.newArrival = curated.newArrival;
            if (curated.qualityGrade) p.qualityGrade = curated.qualityGrade;
            if (curated.sellerId) p.sellerId = curated.sellerId;
            if (curated.sellerName) p.sellerName = curated.sellerName;
            prodChanged = true;
          }
        }
        existingIds[p.id] = true;
        if (upgradeProductRecord(p)) prodChanged = true;
        nextStored.push(p);
      });
      var additions = DEFAULT_PRODUCTS.filter(function (dp) { return !existingIds[dp.id]; });
      if (additions.length > 0) {
        nextStored = nextStored.concat(additions);
        prodChanged = true;
      }
      if (window.NayzoraLogic && window.NayzoraLogic.ensureDistinctProductColors) {
        window.NayzoraLogic.ensureDistinctProductColors(nextStored);
        prodChanged = true;
      }
      if (prodChanged) saveData(KEYS.PRODUCTS, nextStored);
    }

    if (!getData(KEYS.COUPONS)) saveData(KEYS.COUPONS, DEFAULT_COUPONS);

    // Seed or backfill Buyer / Seller accountType on existing stored users
    var storedUsers = getData(KEYS.USERS);
    if (!storedUsers || !Array.isArray(storedUsers)) {
      saveData(KEYS.USERS, DEFAULT_USERS);
    } else {
      var updatedUsers = false;
      storedUsers.forEach(function (u) {
        if (!u.accountType) {
          if (u.id === 'USR-1002' || (u.email && u.email.toLowerCase() === 'meera@example.com')) {
            u.accountType = 'seller';
            u.shopName = u.shopName || 'Meera Botanicals Studio';
            u.shopBio = u.shopBio || 'Small-batch artisanal fragrances, cold-pressed oils, and clean botanical rituals.';
          } else {
            u.accountType = 'buyer';
            u.shopName = u.shopName || '';
            u.shopBio = u.shopBio || '';
          }
          updatedUsers = true;
        }
      });
      if (updatedUsers) saveData(KEYS.USERS, storedUsers);
    }

    // Seed or backfill order process status dates (statusHistory) & original item thumbnails
    var prodCatalog = getData(KEYS.PRODUCTS, DEFAULT_PRODUCTS);
    function upgradeOrderItems(ord) {
      var changed = false;
      (ord.items || []).forEach(function (it) {
        if (isLegacySvgPath(it.image) || !it.image) {
          var match = prodCatalog.find(function (p) { return p.id === it.productId; });
          it.image = match ? match.image : ORIGINAL_PHOTOS['Skincare'];
          changed = true;
        } else {
          var normItemImg = normalizeAssetPath(it.image);
          if (normItemImg !== it.image) {
            it.image = normItemImg;
            changed = true;
          }
        }
      });
      return changed;
    }

    DEFAULT_ORDERS.forEach(upgradeOrderItems);
    var storedOrders = getData(KEYS.ORDERS);
    if (!storedOrders || !Array.isArray(storedOrders)) {
      saveData(KEYS.ORDERS, DEFAULT_ORDERS);
    } else {
      var updatedOrders = false;
      var Logic = window.NayzoraLogic;
      storedOrders.forEach(function (o) {
        if (!o.statusHistory && Logic && Logic.ensureOrderStatusHistory) {
          o.statusHistory = Logic.ensureOrderStatusHistory(o);
          updatedOrders = true;
        }
        if (upgradeOrderItems(o)) updatedOrders = true;
      });
      if (updatedOrders) saveData(KEYS.ORDERS, storedOrders);
    }

    if (!getData(KEYS.REVIEWS)) saveData(KEYS.REVIEWS, DEFAULT_REVIEWS);

    var storedContent = getData(KEYS.CONTENT);
    if (!storedContent) {
      saveData(KEYS.CONTENT, DEFAULT_CONTENT);
    } else if (isLegacySvgPath(storedContent.heroImage) || !storedContent.heroImage) {
      storedContent.heroImage = DEFAULT_CONTENT.heroImage;
      saveData(KEYS.CONTENT, storedContent);
    } else {
      var normHero = normalizeAssetPath(storedContent.heroImage);
      if (normHero !== storedContent.heroImage) {
        storedContent.heroImage = normHero;
        saveData(KEYS.CONTENT, storedContent);
      }
    }

    var storedSettings = getData(KEYS.SETTINGS);
    if (!storedSettings) {
      saveData(KEYS.SETTINGS, DEFAULT_SETTINGS);
    } else if (isLegacySvgPath(storedSettings.logo) || !storedSettings.logo) {
      storedSettings.logo = BRAND_LOGO_URL;
      saveData(KEYS.SETTINGS, storedSettings);
    } else {
      var normLogo = normalizeAssetPath(storedSettings.logo);
      if (normLogo !== storedSettings.logo) {
        storedSettings.logo = normLogo;
        saveData(KEYS.SETTINGS, storedSettings);
      }
    }

    if (!getData(KEYS.CART)) saveData(KEYS.CART, []);
    if (!getData(KEYS.WISHLIST)) saveData(KEYS.WISHLIST, []);
    if (!getData(KEYS.COMPARE)) saveData(KEYS.COMPARE, []);
    if (!getData(KEYS.NEWSLETTER)) saveData(KEYS.NEWSLETTER, []);
    if (!getData(KEYS.MESSAGES)) saveData(KEYS.MESSAGES, []);
  }

  initializeData();

  window.NayzoraStorage = {
    KEYS: KEYS,
    getData: getData,
    saveData: saveData,
    removeData: removeData,
    getSessionData: getSessionData,
    saveSessionData: saveSessionData,
    removeSessionData: removeSessionData,
    initializeData: initializeData,
    generateId: generateId,
    DEFAULTS: {
      CONTENT: DEFAULT_CONTENT,
      SETTINGS: DEFAULT_SETTINGS
    }
  };
})(window);
