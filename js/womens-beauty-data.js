/**
 * NAYZORA BEAUTY — Girls & Women Beauty & Personal Care Collection (120 Original Products)
 * Covers all 11 Categories:
 * 1. Face & Makeup (11)
 * 2. Eye & Brow Makeup (10)
 * 3. Lip Products (10)
 * 4. Skincare (12)
 * 5. Creams & Facials (14) — Cream & Fascias for all sets (Girls & Women)
 * 6. Hair Care (10)
 * 7. Body Care (10)
 * 8. Nail Care (8)
 * 9. Fragrances (15) — Women's Perfumes, Gift Sets & Roll-On Parfum Oils
 * 10. Beauty Tools & Accessories (10)
 * 11. Premium Beauty Collection (10)
 * Pure data + filtering/sorting module usable in Browser & Node (node:test).
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.NayzoraWomensBeautyData = factory();
  }
}(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var WB_IMAGES = {
    face: 'src/assets/images/women_face_makeup_1796414833473.jpg',
    blushCompact: 'src/assets/images/makeup_blush_compact_1796442178828.jpg',
    loosePowderJar: 'src/assets/images/makeup_loose_powder_jar_1797498848858.jpg',
    bananaCompact: 'src/assets/images/makeup_banana_compact_1796530070950.jpg',
    eye: 'src/assets/images/women_eye_makeup_1796414836004.jpg',
    eyeshadowBotanique: 'src/assets/images/makeup_eyeshadow_botanique_1797501694678.jpg',
    lip: 'src/assets/images/women_lip_products_1796414835234.jpg',
    lipAlt: 'src/assets/images/makeup_lipstick_photo_1796184487870.jpg',
    dustyRoseLipstick: 'src/assets/images/makeup_dusty_rose_lipstick_1797501691911.jpg',
    matteLipstickSet: 'src/assets/images/makeup_matte_lipstick_set_1797498848840.jpg',
    bridalKit: 'src/assets/images/makeup_bridal_kit_1796443489366.jpg',
    bbCcPrimer: 'src/assets/images/makeup_bb_cc_primer_1796443490570.jpg',
    ccPrimerTrio: 'src/assets/images/makeup_cc_primer_trio_1797501692001.jpg',
    roseGelPrimer: 'src/assets/images/makeup_rose_gel_primer_1797501688562.jpg',
    fixerSpray: 'src/assets/images/makeup_fixer_spray_1796443489889.jpg',
    liquidLipsticks: 'src/assets/images/makeup_liquid_lipsticks_1796443489477.jpg',
    vanityCase: 'src/assets/images/makeup_vanity_case_1796443492417.jpg',
    polkaVanity: 'src/assets/images/makeup_polka_vanity_1796530072011.jpg',
    heartGiftBox: 'src/assets/images/makeup_heart_giftbox_1796530069091.jpg',
    spongesBrushes: 'src/assets/images/makeup_sponges_brushes_1796530069509.jpg',
    lashesContour: 'src/assets/images/makeup_lashes_contour_1796443494731.jpg',
    cleanser: 'src/assets/images/skincare_cleanser_pump_1796442172779.jpg',
    skincare: 'src/assets/images/skincare_serum_photo_1796184487761.jpg',
    centellaAmpoule: 'src/assets/images/skincare_centella_ampoule_1797501688242.jpg',
    niacinamideBlue: 'src/assets/images/skincare_niacinamide_blue_1797501689593.jpg',
    moisturizer: 'src/assets/images/skincare_moisturizer_jar_1796442174367.jpg',
    sunscreen: 'src/assets/images/skincare_sunscreen_tube_1796442175580.jpg',
    koreanSet: 'src/assets/images/skincare_korean_set_1796442175234.jpg',
    white4Piece: 'src/assets/images/skincare_white_4piece_1796530072036.jpg',
    pastelSerums: 'src/assets/images/skincare_pastel_serums_1796530075091.jpg',
    shampoo: 'src/assets/images/haircare_shampoo_set_1796442177064.jpg',
    hair: 'src/assets/images/haircare_elixir_photo_1796184489600.jpg',
    body: 'src/assets/images/bath_body_butter_photo_1796184491091.jpg',
    nail: 'src/assets/images/women_nail_care_1796414836287.jpg',
    fragrance: 'src/assets/images/fragrance_parfum_photo_1796184492773.jpg',
    womenRosePerfume: 'src/assets/images/women_rose_perfume_1797441827959.jpg',
    womenPerfumeGiftset: 'src/assets/images/women_perfume_giftset_1797441829957.jpg',
    womenParfumOil: 'src/assets/images/women_parfum_oil_1797441828596.jpg',
    perfumeAmber: 'src/assets/images/perfume_amber_velours_1797498846352.jpg',
    perfumeCandle: 'src/assets/images/perfume_candle_diffuser_1797498846828.jpg',
    perfumeMist: 'src/assets/images/perfume_mist_lavender_1797498848048.jpg',
    perfumePeony: 'src/assets/images/perfume_peony_cristal_1797498846773.jpg',
    tools: 'src/assets/images/women_beauty_tools_1796414837847.jpg',
    premium: 'src/assets/images/women_luxury_giftset_1796414838756.jpg',
    keratinHairMask: 'src/assets/images/haircare_keratin_mask_1797521982862.jpg',
    scalpSerum: 'src/assets/images/haircare_scalp_serum_1797521980205.jpg',
    roseBodyScrub: 'src/assets/images/bath_rose_scrub_1797521983416.jpg',
    bakuchiolNightCream: 'src/assets/images/skincare_bakuchiol_cream_1797521983122.jpg',
    champagneHighlighter: 'src/assets/images/makeup_champagne_highlighter_1797521984120.jpg',
    oudVelvet: 'src/assets/images/perfume_oud_velvet_1797521987505.jpg',
    wbRoseQuartzRoller: 'src/assets/images/wb_rose_quartz_roller_1797832897850.jpg',
    wbPastelNailLacquers: 'src/assets/images/wb_pastel_nail_lacquers_1797832906851.jpg',
    wbPeonyPerfumeFlacon: 'src/assets/images/wb_peony_perfume_flacon_1797832896999.jpg',
    wbCoffretParfumSet: 'src/assets/images/wb_coffret_parfum_set_1797832898544.jpg',
    wbVanillaRollonOil: 'src/assets/images/wb_vanilla_rollon_oil_1797832895463.jpg',
    wbSilkCleanserDuo: 'src/assets/images/wb_silk_cleanser_duo_1797832954557.jpg',
    wbVelvetMascaraBrow: 'src/assets/images/wb_velvet_mascara_brow_1797832954167.jpg'
  };

  var WB_CATEGORIES = [
    'Face & Makeup',
    'Eye & Brow Makeup',
    'Lip Products',
    'Skincare',
    'Creams & Facials',
    'Hair Care',
    'Body Care',
    'Nail Care',
    'Fragrances',
    'Beauty Tools & Accessories',
    'Premium Beauty Collection'
  ];

  var STOREFRONT_CATEGORY_MAP = {
    'Face & Makeup': 'Makeup',
    'Eye & Brow Makeup': 'Makeup',
    'Lip Products': 'Makeup',
    'Skincare': 'Skincare',
    'Creams & Facials': 'Skincare',
    'Hair Care': 'Haircare',
    'Body Care': 'Bath & Body',
    'Nail Care': 'Makeup',
    'Fragrances': 'Fragrance',
    'Beauty Tools & Accessories': 'Makeup',
    'Premium Beauty Collection': 'Skincare'
  };

  var CATEGORY_PHOTO_MAP = {
    'Face & Makeup': [WB_IMAGES.face, WB_IMAGES.blushCompact],
    'Eye & Brow Makeup': [WB_IMAGES.eye, WB_IMAGES.lashesContour],
    'Lip Products': [WB_IMAGES.lip, WB_IMAGES.liquidLipsticks],
    'Skincare': [WB_IMAGES.skincare, WB_IMAGES.koreanSet],
    'Creams & Facials': [WB_IMAGES.moisturizer, WB_IMAGES.white4Piece],
    'Hair Care': [WB_IMAGES.shampoo, WB_IMAGES.hair],
    'Body Care': [WB_IMAGES.body, WB_IMAGES.cleanser],
    'Nail Care': [WB_IMAGES.wbPastelNailLacquers, WB_IMAGES.nail],
    'Fragrances': [WB_IMAGES.wbPeonyPerfumeFlacon, WB_IMAGES.fragrance],
    'Beauty Tools & Accessories': [WB_IMAGES.wbRoseQuartzRoller, WB_IMAGES.vanityCase],
    'Premium Beauty Collection': [WB_IMAGES.bridalKit, WB_IMAGES.premium]
  };

  function getPhotoPairForWbItem(wbCat, subcat, name) {
    var sub = String(subcat || '').toLowerCase();
    var title = String(name || '').toLowerCase();

    if (wbCat === 'Face & Makeup') {
      if (/^primer$/.test(sub)) return [WB_IMAGES.roseGelPrimer, WB_IMAGES.bbCcPrimer];
      if (/cc cream/.test(sub)) return [WB_IMAGES.ccPrimerTrio, WB_IMAGES.bbCcPrimer];
      if (/bb cream/.test(sub)) return [WB_IMAGES.bbCcPrimer, WB_IMAGES.face];
      if (/setting spray|concealer/.test(sub)) return [WB_IMAGES.fixerSpray, WB_IMAGES.face];
      if (/compact powder|loose powder/.test(sub)) return [WB_IMAGES.loosePowderJar, WB_IMAGES.bananaCompact];
      if (/highlighter/.test(sub)) return [WB_IMAGES.champagneHighlighter, WB_IMAGES.blushCompact];
      if (/contour/.test(sub)) return [WB_IMAGES.lashesContour, WB_IMAGES.blushCompact];
      if (/blush|bronzer/.test(sub)) return [WB_IMAGES.blushCompact, WB_IMAGES.face];
      return [WB_IMAGES.face, WB_IMAGES.blushCompact];
    }
    if (wbCat === 'Eye & Brow Makeup') {
      if (/eyeshadow/.test(sub) && /12-shade|rosewater/.test(title)) return [WB_IMAGES.eyeshadowBotanique, WB_IMAGES.eye];
      if (/mascara|eyebrow|brow/.test(sub)) return [WB_IMAGES.wbVelvetMascaraBrow, WB_IMAGES.eye];
      if (/false eyelashes|eyeliner|kajal/.test(sub)) return [WB_IMAGES.lashesContour, WB_IMAGES.eye];
      return [WB_IMAGES.eye, WB_IMAGES.eyeshadowBotanique];
    }
    if (wbCat === 'Lip Products') {
      if (/liquid lipstick/.test(sub)) return [WB_IMAGES.liquidLipsticks, WB_IMAGES.matteLipstickSet];
      if (/matte lipstick/.test(sub) && /petal|dusty/.test(title)) return [WB_IMAGES.dustyRoseLipstick, WB_IMAGES.lipAlt];
      if (/matte lipstick|lip liner/.test(sub)) return [WB_IMAGES.lipAlt, WB_IMAGES.liquidLipsticks];
      return [WB_IMAGES.lip, WB_IMAGES.lipAlt];
    }
    if (wbCat === 'Skincare') {
      if (/face wash|cleanser|makeup remover/.test(sub)) return [WB_IMAGES.wbSilkCleanserDuo, WB_IMAGES.cleanser];
      if (/sunscreen/.test(sub)) return [WB_IMAGES.sunscreen, WB_IMAGES.moisturizer];
      if (/niacinamide/.test(sub)) return [WB_IMAGES.niacinamideBlue, WB_IMAGES.pastelSerums];
      if (/face serum/.test(sub)) return [WB_IMAGES.centellaAmpoule, WB_IMAGES.skincare];
      if (/eye cream/.test(sub)) return [WB_IMAGES.pastelSerums, WB_IMAGES.skincare];
      if (/face mask/.test(sub)) return [WB_IMAGES.white4Piece, WB_IMAGES.koreanSet];
      if (/night cream/.test(sub) || /bakuchiol/.test(title)) return [WB_IMAGES.bakuchiolNightCream, WB_IMAGES.moisturizer];
      if (/moisturizer/.test(sub)) return [WB_IMAGES.moisturizer, WB_IMAGES.koreanSet];
      if (/toner/.test(sub)) return [WB_IMAGES.koreanSet, WB_IMAGES.cleanser];
      return [WB_IMAGES.skincare, WB_IMAGES.moisturizer];
    }
    if (wbCat === 'Creams & Facials') {
      if (/facial kits|sets/.test(sub)) return [WB_IMAGES.white4Piece, WB_IMAGES.koreanSet];
      if (/facial masks|peels/.test(sub)) return [WB_IMAGES.koreanSet, WB_IMAGES.pastelSerums];
      if (/brightening|glow/.test(sub)) return [WB_IMAGES.niacinamideBlue, WB_IMAGES.centellaAmpoule];
      if (/under-eye|neck/.test(sub)) return [WB_IMAGES.pastelSerums, WB_IMAGES.moisturizer];
      if (/sensitive|barrier/.test(sub)) return [WB_IMAGES.cleanser, WB_IMAGES.moisturizer];
      return [WB_IMAGES.moisturizer, WB_IMAGES.white4Piece];
    }
    if (wbCat === 'Hair Care') {
      if (/hair mask|keratin/.test(sub) || /hair mask|keratin/.test(title)) return [WB_IMAGES.keratinHairMask, WB_IMAGES.shampoo];
      if (/hair growth|redensyl|scalp/.test(sub) || /hair growth|redensyl|scalp/.test(title)) return [WB_IMAGES.scalpSerum, WB_IMAGES.hair];
      if (/hair oil|hair serum/.test(sub)) return [WB_IMAGES.hair, WB_IMAGES.shampoo];
      return [WB_IMAGES.shampoo, WB_IMAGES.hair];
    }
    if (wbCat === 'Body Care') {
      if (/body scrub|salt/.test(sub) || /body scrub|salt/.test(title)) return [WB_IMAGES.roseBodyScrub, WB_IMAGES.body];
      if (/body wash/.test(sub)) return [WB_IMAGES.cleanser, WB_IMAGES.body];
      if (/body lotion|hand cream|foot cream/.test(sub)) return [WB_IMAGES.sunscreen, WB_IMAGES.body];
      if (/body mist|deodorant/.test(sub)) return [WB_IMAGES.perfumeMist, WB_IMAGES.body];
      return [WB_IMAGES.body, WB_IMAGES.cleanser];
    }
    if (wbCat === 'Fragrances') {
      if (/gift set|coffret|discovery/.test(sub) || /gift set|coffret|4-piece/.test(title)) {
        return [WB_IMAGES.womenPerfumeGiftset, WB_IMAGES.womenRosePerfume];
      }
      if (/roll-on|parfum oil/.test(sub) || /roll-on/.test(title)) {
        return [WB_IMAGES.womenParfumOil, WB_IMAGES.fragrance];
      }
      if (/mist|lavande|lavender/.test(sub) || /mist|lavande|lavender/.test(title)) {
        return [WB_IMAGES.perfumeMist, WB_IMAGES.perfumePeony];
      }
      if (/oud/.test(sub) || /oud/.test(title)) {
        return [WB_IMAGES.oudVelvet, WB_IMAGES.womenRosePerfume];
      }
      if (/amber|saffron|l'or/.test(sub) || /amber|saffron|l'or/.test(title)) {
        return [WB_IMAGES.perfumeAmber, WB_IMAGES.fragrance];
      }
      if (/peony|lychee|lotus/.test(sub) || /peony|lychee|lotus/.test(title)) {
        return [WB_IMAGES.perfumePeony, WB_IMAGES.womenRosePerfume];
      }
      if (/rose|floral/.test(sub) || /rose/.test(title)) {
        return [WB_IMAGES.womenRosePerfume, WB_IMAGES.fragrance];
      }
      return [WB_IMAGES.fragrance, WB_IMAGES.perfumeAmber];
    }
    if (wbCat === 'Nail Care') {
      if (/pastel|ballet|lavender|lilac|opaline/.test(title)) return [WB_IMAGES.wbPastelNailLacquers, WB_IMAGES.nail];
      return [WB_IMAGES.nail, WB_IMAGES.wbPastelNailLacquers];
    }
    if (wbCat === 'Beauty Tools & Accessories') {
      if (/roller|gua sha|sculpt/.test(sub) || /roller|gua sha|sculpt/.test(title)) return [WB_IMAGES.wbRoseQuartzRoller, WB_IMAGES.tools];
      if (/blender|sponge/.test(sub) || /blender|sponge/.test(title)) return [WB_IMAGES.spongesBrushes, WB_IMAGES.tools];
      if (/organizer/.test(sub) || /organizer/.test(title)) return [WB_IMAGES.polkaVanity, WB_IMAGES.vanityCase];
      if (/vanity/.test(sub) || /vanity/.test(title)) return [WB_IMAGES.vanityCase, WB_IMAGES.tools];
      return [WB_IMAGES.tools, WB_IMAGES.wbRoseQuartzRoller];
    }
    if (wbCat === 'Premium Beauty Collection') {
      if (/self-care/.test(sub) || /self-care|sanctuary/.test(title)) return [WB_IMAGES.perfumeCandle, WB_IMAGES.premium];
      if (/lip & cheek|couture/.test(title)) return [WB_IMAGES.heartGiftBox, WB_IMAGES.bridalKit];
      if (/makeup set|bridal/.test(sub) || /makeup set|bridal/.test(title)) return [WB_IMAGES.bridalKit, WB_IMAGES.premium];
      if (/travel/.test(sub) || /travel/.test(title)) return [WB_IMAGES.vanityCase, WB_IMAGES.premium];
      if (/korean|natural skincare|organic/.test(sub) || /korean|rice/.test(title)) return [WB_IMAGES.koreanSet, WB_IMAGES.premium];
      return [WB_IMAGES.premium, WB_IMAGES.bridalKit];
    }
    return CATEGORY_PHOTO_MAP[wbCat] || [WB_IMAGES.skincare, WB_IMAGES.koreanSet];
  }

  var REVIEW_AUTHORS = [
    'Ananya Sharma', 'Diya Kapoor', 'Meera Krishnan', 'Riya Deshmukh',
    'Saanvi Patel', 'Aaradhya Verma', 'Naina Malhotra', 'Tara Joshi',
    'Kavya Nair', 'Ishita Chatterjee', 'Zoya Khan', 'Priya Menon'
  ];

  var REVIEW_TEMPLATES = [
    { title: 'Weightless luxury finish', body: 'Blends effortlessly into skin and feels truly high-end from the very first use. Already on my second bottle.' },
    { title: 'Worth every rupee', body: 'The texture, soft fragrance, and staying power easily rival international prestige counters. Packaging is gorgeous too.' },
    { title: 'Gentle and long-lasting', body: 'Wore this through a full 10-hour workday and evening dinner with zero irritation or fading.' },
    { title: 'Instant vanity favorite', body: 'Delivered neatly sealed with a smooth, refined formula that gives a soft-focus glow without feeling heavy.' }
  ];

  // Compact catalog definition: [id, wbCategory, subcategory, brand, name, price, originalPrice, rating, reviewCount, size, qualityGrade, description, ingredients, benefits, createdAt, altPhoto?]
  var RAW_ITEMS = [
    // ================= 1. FACE & MAKEUP (11) =================
    ['WB-001', 'Face & Makeup', 'Primer', 'NAYZORA Veil', 'Rose Quartz Pore-Blurring Silk Primer', 1199, 1499, 4.9, 142, '30 ml', 'Clinical Pro',
      'Breathable rose-water and niacinamide blurring primer that smooths pores and grips foundation for 16-hour satin wear.',
      'Rosa Damascena Water, Niacinamide 3%, Squalane, Silica Microspheres, Vitamin E',
      ['Soft-focus pore minimization', 'Extends makeup wear up to 16 hours', 'Silicone-light, non-comedogenic grip'], '2026-11-28'],
    ['WB-002', 'Face & Makeup', 'Foundation', 'NAYZORA Color', 'Lumière Second-Skin Serum Foundation SPF 30', 1699, 2099, 4.9, 218, '30 ml', 'Couture Atelier',
      'Medium-to-buildable luminous liquid foundation infused with hyaluronic acid and pearl pigments for natural glass-skin radiance.',
      'Hyaluronic Acid, Sea Buckthorn Extract, Mineral Titanium Dioxide, Vitamin C',
      ['Weightless 24-hour breathable coverage', 'Zero oxidation or cakey creasing', 'Built-in broad-spectrum SPF 30'], '2026-11-26'],
    ['WB-003', 'Face & Makeup', 'BB Cream', 'NAYZORA Skin', 'Petal Dew Hydrating Botanical BB Cream SPF 35', 849, 1049, 4.7, 134, '40 ml', 'Botanical Reserve',
      'All-in-one tinted beauty balm with centella and white tea that evens skin tone while quenching dry patches all day.',
      'Centella Asiatica, Camellia Sinensis Extract, Glycerin, Mineral Iron Oxides',
      ['Sheer-to-light dewy everyday tint', 'Calms redness while hydrating', 'Effortless fingertip blending'], '2026-10-19'],
    ['WB-004', 'Face & Makeup', 'CC Cream', 'NAYZORA Skin', 'Lavender Tone-Correcting Radiance CC Cream', 949, 1199, 4.8, 96, '35 ml', 'Clinical Pro',
      'Smart color-correcting cream with lilac micro-pigments and peptides to neutralize dullness, sallowness, and uneven redness.',
      'Peptide Complex, Licorice Root, Lavender Floral Water, Broad-Spectrum UV Filters',
      ['Neutralizes redness and sallow undertones', 'Visibly brightens tired complexions', 'Velvet natural finish'], '2026-11-04'],
    ['WB-005', 'Face & Makeup', 'Concealer', 'NAYZORA Color', 'Cloud-Lift Crease-Proof Radiant Concealer', 799, 999, 4.9, 188, '8 ml', 'Clinical Pro',
      'Serum-rich full-coverage concealer powered by caffeine and arnica to brighten dark circles without settling into fine lines.',
      'Caffeine, Arnica Montana, Ceramide NP, Plant Squalane, Soft-Focus Mica',
      ['Brightens under-eyes instantly', '14-hour crease-resistant wear', 'Plush doe-foot precision wand'], '2026-11-21'],
    ['WB-006', 'Face & Makeup', 'Compact Powder', 'NAYZORA Veil', 'Silk Airbrush Micro-Milled Compact Powder', 899, 1149, 4.8, 127, '10 g', 'Botanical Reserve',
      'Ultra-fine talc-free pressed powder infused with rice silk to blot excess shine and leave a velvety, photo-ready finish.',
      'Oryza Sativa Starch, Jojoba Esters, Kaolin Clay, Chamomile Extract',
      ['Talc-free breathable matte control', 'Zero white flashback in flash photos', 'Includes plush puff and mirror'], '2026-10-28'],
    ['WB-007', 'Face & Makeup', 'Blush', 'NAYZORA Color', 'Blossom Cloud Silky Cream-to-Powder Blush', 949, 1199, 4.9, 165, '6.5 g', 'Botanical Reserve',
      'Buildable pastel-rose blush that melts seamlessly onto cheeks like silk and dries down to a soft-focus petal flush.',
      'Camellia Seed Oil, Shea Esters, Rosehip Extract, Micronized Mineral Pigments',
      ['Watercolor flush that never streaks', 'Works over bare skin or foundation', 'Enriched with skin-softening rosehip'], '2026-11-25'],
    ['WB-008', 'Face & Makeup', 'Bronzer', 'NAYZORA Sun', 'Riviera Cashmere Sun-Kissed Matte Bronzer', 1099, 1349, 4.8, 89, '9 g', 'Botanical Reserve',
      'Finely milled warm-neutral bronzing powder with cocoa butter for an authentic golden-hour tan without orange undertones.',
      'Theobroma Cacao Seed Butter, Mango Butter, Vitamin E, Mineral Earth Pigments',
      ['Never muddy or patchy', 'Infused with tropical plant butters', 'Subtle satin-matte warmth'], '2026-09-29'],
    ['WB-009', 'Face & Makeup', 'Contour', 'NAYZORA Color', 'Sculpt Atelier Soft-Shadow Cream Contour Stick', 999, 1249, 4.7, 78, '8.5 g', 'Clinical Pro',
      'Cool-toned architectural cream contour stick that carves cheekbones and jawline naturally and blends in seconds.',
      'Jojoba Oil, Candelilla Wax, Vitamin E, Ultra-Blendable Mineral Pigments',
      ['True shadow undertone for realistic sculpting', 'Creamy glide with zero tugging', 'Travel-friendly twist-up format'], '2026-10-12'],
    ['WB-010', 'Face & Makeup', 'Highlighter', 'NAYZORA Glow', 'Champagne Pearl Glass-Glow Liquid Highlighter', 1149, 1399, 4.9, 154, '15 ml', 'Grand Reserve',
      'Micro-shimmer illuminating drops delivering a refined lit-from-within champagne sheen with zero chunky glitter.',
      'Pearl Powder, Rosehip Oil, Squalane, Botanical Glycerin, Fine Synthetic Fluorphlogopite',
      ['Glass-skin sheen without visible glitter', 'Mix into foundation or tap onto cheekbones', 'Weightless hydrating serum base'], '2026-11-27'],
    ['WB-011', 'Face & Makeup', 'Setting Spray', 'NAYZORA Veil', 'Rosewater & Peony 18-Hour Dewy Setting Mist', 849, 1049, 4.8, 176, '100 ml', 'Botanical Reserve',
      'Ultra-fine aerosol-free cloud mist that melts powder layers together and locks makeup through heat and humidity.',
      'Rosa Centifolia Water, Paeonia Lactiflora Extract, Panthenol, Film-Forming Botanical Polymer',
      ['18-hour transfer-resistant lock', 'Micro-fine cloud atomizer nozzle', 'Alcohol-free soothing hydration'], '2026-11-18'],

    // ================= 2. EYE & BROW MAKEUP (10) =================
    ['WB-012', 'Eye & Brow Makeup', 'Eyeshadow Palettes', 'NAYZORA Color', 'Rosewater & Lilac 12-Shade Velvet Eyeshadow Palette', 1899, 2399, 4.9, 198, '14.4 g', 'Couture Atelier',
      'Twelve buttery mattes, satin petals, and duochrome champagne shimmers curated for effortless daytime to bridal eye artistry.',
      'Jojoba Seed Oil, Shea Esters, Micronized Mineral Pigments, Vitamin E',
      ['Zero fallout one-swipe pigment payoff', 'Blends smoothly without patchiness', 'Rose-gold mirrored keepsake compact'], '2026-11-29'],
    ['WB-013', 'Eye & Brow Makeup', 'Eyeshadow Palettes', 'NAYZORA Color', 'Soft Nude Cashmere Everyday 6-Pan Eyeshadow Quad', 1249, 1549, 4.8, 112, '7.2 g', 'Botanical Reserve',
      'Compact neutral taupe, almond, and rose-gold shimmer edit tailored for refined five-minute morning eye looks.',
      'Squalane, Rice Bran Extract, Mineral Pigments',
      ['Curated foolproof daily neutral harmony', 'Crease-proof 12-hour wear', 'Handbag-ready magnetic case'], '2026-10-14'],
    ['WB-014', 'Eye & Brow Makeup', 'Eyeliner', 'NAYZORA Eyes', 'Calligraphy Micro-Tip Waterproof Liquid Eyeliner', 649, 799, 4.8, 164, '1.2 ml', 'Clinical Pro',
      'Ultra-black Japanese calligraphy brush-tip liquid liner for razor-sharp feline wings that stay smudge-free through humidity.',
      'Carbon Black Mineral Pigment, Aloe Leaf Juice, Waterproof Flexible Polymer',
      ['0.1 mm precision tapered brush tip', '24-hour waterproof and tear-proof', 'Dries in 3 seconds with satin-matte finish'], '2026-11-15'],
    ['WB-015', 'Eye & Brow Makeup', 'Eyeliner', 'NAYZORA Eyes', 'Espresso Velvet Glide Gel Eyeliner Pencil', 599, 749, 4.7, 91, '1.4 g', 'Daily Essential',
      'Creamy dark-espresso gel pencil that tightlines softly and smudges seamlessly for a diffused romantic eye contour.',
      'Carnauba Wax, Sweet Almond Oil, Vitamin E, Iron Oxides',
      ['Soft espresso tone flatters every eye color', 'Ophthalmologist-tested for sensitive eyes', 'Built-in smudger tip'], '2026-09-24'],
    ['WB-016', 'Eye & Brow Makeup', 'Kajal', 'NAYZORA Eyes', 'Noir Almond Botanical Deep-Black Kajal', 499, 649, 4.9, 245, '0.35 g', 'Botanical Reserve',
      'Intensely pigmented 16-hour smudge-proof kajal enriched with cold-pressed almond oil and camphor for cooling waterline comfort.',
      'Prunus Amygdalus Oil, Castor Oil, Camphor Extract, Vitamin E',
      ['One-stroke jet-black waterline intensity', 'Safe for contact lens wearers', 'Cooling, non-stinging botanical care'], '2026-11-23'],
    ['WB-017', 'Eye & Brow Makeup', 'Mascara', 'NAYZORA Eyes', 'Flutter Silk Panoramic Tubing Mascara', 899, 1099, 4.9, 204, '9.5 ml', 'Clinical Pro',
      'Peptide-infused tubing mascara that wraps each lash in weightless micro-tubes for dramatic curl and zero raccoon smudges.',
      'Biotinoyl Tripeptide-1, Panthenol, Rice Bran Wax, Castor Seed Oil',
      ['Zero flaking or under-eye transfer', 'Rinses off gently with warm water', 'Lifts and fans lashes from root to tip'], '2026-11-24'],
    ['WB-018', 'Eye & Brow Makeup', 'Mascara', 'NAYZORA Eyes', 'Velvet Lash Volume & Waterproof Curl Mascara', 849, 1049, 4.7, 118, '10 ml', 'Botanical Reserve',
      'Hourglass-wand volumizing mascara formulated with beeswax alternative and argan oil for plush, feathery fullness.',
      'Argania Spinosa Oil, Candelilla Wax, Vitamin B5, Botanical Fibers',
      ['Instant 3x plush volume without clumping', 'All-day curl retention', 'Conditioning oil blend keeps lashes soft'], '2026-10-09'],
    ['WB-019', 'Eye & Brow Makeup', 'Eyebrow Pencil', 'NAYZORA Eyes', 'Feather-Stroke Micro-Precision Eyebrow Pencil', 549, 699, 4.8, 146, '0.09 g', 'Daily Essential',
      'Ultra-slim 1.5 mm retractable brow pencil with built-in spoolie to draw natural hair-like strokes that never turn waxy.',
      'Soybean Oil, Sunflower Wax, Vitamin E, Mineral Pigments',
      ['Hair-like precision tip', 'Sweat-resistant 12-hour hold', 'Dual-ended grooming spoolie'], '2026-11-02'],
    ['WB-020', 'Eye & Brow Makeup', 'Brow Gel', 'NAYZORA Eyes', 'Clear Peptide Sculpt & Laminate Brow Gel', 699, 849, 4.8, 129, '6.5 ml', 'Clinical Pro',
      'Flexible-hold clear brow lamination gel enriched with castor peptides to lift, tame, and nourish brows without white residue.',
      'Castor Peptides, Aloe Vera, Panthenol, Botanical Styling Gum',
      ['Flake-free laminated feather effect', 'Never stiff or crunchy', 'Conditions brow hairs over time'], '2026-11-16'],
    ['WB-021', 'Eye & Brow Makeup', 'False Eyelashes', 'NAYZORA Eyes', 'Whisper Wispy 3D Faux-Mink False Eyelashes (3 Pairs)', 749, 949, 4.8, 87, '3 Pairs + Mini Glue', 'Couture Atelier',
      'Hand-knotted ultra-lightweight tapered vegan lashes on an invisible cotton band, reusable up to 20 wears.',
      '100% Cruelty-Free Korean PBT Silk Fibers, Latex-Free Adhesive Included',
      ['Weightless invisible band for seamless blending', 'Reusable up to 20 wears', 'Includes gentle latex-free lash adhesive'], '2026-10-22'],

    // ================= 3. LIP PRODUCTS (10) =================
    ['WB-022', 'Lip Products', 'Matte Lipstick', 'NAYZORA Lip', 'Cashmere Petal Soft-Focus Matte Lipstick', 899, 1099, 4.9, 231, '4 g', 'Botanical Reserve',
      'Cushiony velvet-matte bullet lipstick infused with rosehip and hyaluronic spheres for rich rose-nude color without dryness.',
      'Rosa Canina Oil, Hyaluronic Filling Spheres, Shea Butter, Vitamin E',
      ['One-swipe plush velvet-matte opacity', 'Non-drying 10-hour comfort', 'Magnetic champagne-gold casing'], '2026-11-28'],
    ['WB-023', 'Lip Products', 'Matte Lipstick', 'NAYZORA Lip', 'Mauve Couture Powder-Matte Satin Lipstick', 949, 1199, 4.8, 152, '4 g', 'Couture Atelier',
      'Modern soft-lavender mauve matte lipstick that blurs vertical lip lines for an effortless Parisian diffused finish.',
      'Camellia Japonica Oil, Squalane, Kaolin Silk, Mineral Pigments',
      ['Blurs lip texture with soft-focus finish', 'Weightless breathable pigment', 'Flattering cool-mauve rose shade'], '2026-11-11'],
    ['WB-024', 'Lip Products', 'Liquid Lipstick', 'NAYZORA Lip', 'Velvet Whip 16-Hour Transfer-Proof Liquid Lipstick', 799, 999, 4.8, 194, '5.5 ml', 'Clinical Pro',
      'Mousse-lightweight liquid lipstick that sets to a kiss-proof matte veil while keeping lips supple with avocado oil.',
      'Persea Gratissima Oil, Vitamin E, Flexible Matte Elastomers',
      ['16-hour mask- and coffee-proof wear', 'Whipped non-cracking formula', 'Sculpted arrow applicator for crisp edges'], '2026-11-20', WB_IMAGES.matteLipstickSet],
    ['WB-025', 'Lip Products', 'Liquid Lipstick', 'NAYZORA Lip', 'Blush Berry Cloud Matte Liquid Lip Cream', 749, 949, 4.7, 108, '5 ml', 'Botanical Reserve',
      'Plush berry-rose liquid lip cream delivering buildable romantic pigment from sheer blotted stain to full evening drama.',
      'Jojoba Esters, Raspberry Seed Oil, Tocopherol',
      ['Buildable stain or full velvet finish', 'Zero sticky or tight feel', 'Delicate vanilla-rose aroma'], '2026-10-07', WB_IMAGES.lipAlt],
    ['WB-026', 'Lip Products', 'Lip Gloss', 'NAYZORA Lip', 'Crystal Peony Plumping Peptide Lip Gloss', 749, 949, 4.9, 173, '6 ml', 'Botanical Reserve',
      'High-mirror non-sticky sheer blush lip gloss powered by tripeptides and sweet almond oil for visibly fuller, glassy lips.',
      'Palmitoyl Tripeptide-1, Sweet Almond Oil, Squalane, Rose Pearl Mica',
      ['Mirror-glass shine with zero stickiness', 'Gentle non-tingling peptide plump', 'Cushiony oversized plush wand'], '2026-11-22'],
    ['WB-027', 'Lip Products', 'Lip Liner', 'NAYZORA Lip', 'Silk Contour Creamy Nude Lip Liner Pencil', 499, 649, 4.8, 139, '1.2 g', 'Daily Essential',
      'Ultra-creamy universal rose-nude lip liner that defines, subtly overlines, and prevents feathering all day.',
      'Candelilla Wax, Jojoba Seed Oil, Vitamin E, Mineral Pigments',
      ['Glides without dragging delicate lips', 'Water-resistant feather-proof barrier', 'Universal rose-nude shade matches every lipstick'], '2026-10-25'],
    ['WB-028', 'Lip Products', 'Lip Tint', 'NAYZORA Lip', 'Water-Dew Korean Rose & Berry Lip Cheek Tint', 649, 799, 4.9, 187, '8 ml', 'Botanical Reserve',
      'Bouncy jelly-water tint infused with hibiscus and hyaluronic acid for a freshly bitten popsicle stain that lasts 10 hours.',
      'Hibiscus Sabdariffa Extract, Sodium Hyaluronate, Pomegranate Juice, Glycerin',
      ['Weightless bare-lip staining power', 'Doubles as a dewy cheek flush', 'Buildable sheer-to-vivid rose glow'], '2026-11-19'],
    ['WB-029', 'Lip Products', 'Lip Balm', 'NAYZORA Lip', 'Shea & Rose Petal Ceramide Tinted Lip Balm', 449, 549, 4.8, 214, '4.5 g', 'Daily Essential',
      'Restorative butter-rich lip balm with ceramides and rose wax that heals dry, chapped lips with a whisper of pink tint.',
      'Butyrospermum Parkii Butter, Ceramide EOP, Rose Flower Wax, Sweet Almond Oil',
      ['Repairs cracked lips overnight', 'Sheer flattering pastel-pink wash', '100% petrolatum-free botanical butter'], '2026-10-30'],
    ['WB-030', 'Lip Products', 'Lip Oil', 'NAYZORA Lip', 'Nectar Glow Botanical Rosehip & Cherry Lip Oil', 799, 999, 4.9, 196, '6.5 ml', 'Couture Atelier',
      'Cold-pressed cherry kernel and rosehip elixir oil that drenches lips in glossy cushiony nourishment and translucent shine.',
      'Prunus Cerasus Seed Oil, Rosehip Oil, Jojoba Oil, Vitamin E',
      ['Deep conditioning treatment + glossy finish', 'Never tacky or heavy', 'Leaves lips pillow-soft even after fading'], '2026-11-27'],
    ['WB-031', 'Lip Products', 'Lip Scrub', 'NAYZORA Lip', 'Pink Sugar & Vanilla Bean Polishing Lip Scrub', 499, 649, 4.7, 94, '15 g', 'Daily Essential',
      'Micro-fine organic cane sugar and sweet almond oil scrub that buffs away dry flakes for a smooth matte-lipstick canvas.',
      'Sucrose, Sweet Almond Oil, Shea Butter, Madagascar Vanilla Extract, Beetroot Powder',
      ['Polishes flaky lips in 30 seconds', 'Leaves behind a nourishing oil cushion', 'Food-grade clean botanical ingredients'], '2026-09-19'],

    // ================= 4. SKINCARE (12) =================
    ['WB-032', 'Skincare', 'Face Wash', 'NAYZORA Atelier', 'Pink Lotus & Amino Acid Cloud Foaming Face Wash', 599, 749, 4.8, 184, '120 ml', 'Daily Essential',
      'pH-balanced 5.5 amino acid gel-to-cloud face wash that sweeps away excess sebum and urban pollution without stripping moisture.',
      'Nelumbo Nucifera Extract, Sodium Cocoyl Glycinate, Glycerin, Panthenol',
      ['Zero tight or squeaky dryness', 'Soothes sensitive and reactive skin', 'Gentle morning and evening lather'], '2026-10-18'],
    ['WB-033', 'Skincare', 'Cleanser', 'NAYZORA Atelier', 'Oat Milk & Ceramide Barrier Soothing Cleanser', 699, 899, 4.9, 156, '150 ml', 'Botanical Reserve',
      'Milky non-foaming cream cleanser formulated with colloidal oat and 3 ceramides to calm redness and reinforce dry barriers.',
      'Avena Sativa Kernel Flour, Ceramides NP/AP/EOP, Squalane, Chamomile',
      ['Calms flaky, sensitized complexions', 'Dermatologist-tested fragrance-free milk', 'Maintains healthy skin microbiome'], '2026-11-08'],
    ['WB-034', 'Skincare', 'Makeup Remover', 'NAYZORA Atelier', 'Camellia Silk Melt-Away Cleansing Balm Makeup Remover', 899, 1099, 4.9, 179, '90 g', 'Botanical Reserve',
      'Sherbet-to-oil botanical balm that dissolves waterproof mascara, SPF, and long-wear lipstick effortlessly with zero eye sting.',
      'Camellia Japonica Seed Oil, Meadowfoam Oil, Vitamin E, Chamomile Extract',
      ['Melts waterproof makeup in one rinse', 'Zero blurry-eye residue', 'Includes hygienic magnetic spatula'], '2026-11-17'],
    ['WB-035', 'Skincare', 'Toner', 'NAYZORA Atelier', 'Damask Rose & Rice Ferment Glass-Skin Essence Toner', 799, 999, 4.8, 162, '150 ml', 'Botanical Reserve',
      'Alcohol-free bouncy essence toner with 70% fermented rice filtrate and rose hydrosol to plump, balance, and refine pores.',
      'Saccharomyces/Rice Ferment Filtrate, Rosa Damascena Water, Betaine, Allantoin',
      ['Instant dewy glass-skin bounce', 'Preps skin for deeper serum absorption', 'Refines uneven skin texture'], '2026-11-05'],
    ['WB-036', 'Skincare', 'Face Serum', 'NAYZORA Atelier', 'Triple Hyaluronic & Peptide Plumping Face Serum', 1299, 1599, 4.9, 211, '30 ml', 'Clinical Pro',
      'Multi-molecular hyaluronic acid paired with copper peptides to flood skin with 72-hour deep hydration and bounce.',
      'Multi-Weight Hyaluronic Acid, Copper Tripeptide-1, Polyglutamic Acid, Panthenol',
      ['Visibly plumps dehydration lines in 15 minutes', 'Layer-friendly non-pilling texture', '72-hour moisture reservoir'], '2026-11-25'],
    ['WB-037', 'Skincare', 'Vitamin C Serum', 'NAYZORA Clinical', '15% Ethyl Vitamin C + Ferulic Radiance Serum', 1399, 1699, 4.9, 248, '30 ml', 'Clinical Pro',
      'Stabilized non-oxidizing 15% Vitamin C with ferulic acid and Kakadu plum to brighten dark spots and ignite luminous clarity.',
      '3-O-Ethyl Ascorbic Acid 15%, Ferulic Acid 0.5%, Vitamin E, Kakadu Plum Extract',
      ['Fades dullness & uneven hyperpigmentation', 'Stable amber glass dropper prevents oxidation', 'Zero sticky citrus residue'], '2026-11-29'],
    ['WB-038', 'Skincare', 'Niacinamide Serum', 'NAYZORA Clinical', '10% Niacinamide + 1% Zinc Pore Clarity Serum', 999, 1249, 4.8, 224, '30 ml', 'Clinical Pro',
      'Clarifying clinical serum balancing oil production, tightening enlarged pores, and fading post-blemish marks gently.',
      'Niacinamide 10%, Zinc PCA 1%, Acetyl Glucosamine, Centella Asiatica',
      ['Visibly tightens pores within 2 weeks', 'Balances T-zone shine without flaking', 'Calms blemish-prone redness'], '2026-11-12'],
    ['WB-039', 'Skincare', 'Moisturizer', 'NAYZORA Atelier', 'Cloud Ceramide & Squalane Whipped Daily Moisturizer', 1149, 1399, 4.9, 193, '50 ml', 'Botanical Reserve',
      'Feather-light whipped gel-cream fortified with five bio-identical ceramides and olive squalane for silky all-day hydration.',
      '5-Ceramide Complex, Squalane, Shea Butter, Centella Asiatica, Glycerin',
      ['Restores compromised lipid barrier', 'Sits smoothly under sunscreen & makeup', 'Non-greasy satin bounce'], '2026-11-22'],
    ['WB-040', 'Skincare', 'Night Cream', 'NAYZORA Atelier', 'Bakuchiol & Lavender Peptide Overnight Repair Night Cream', 1499, 1849, 4.9, 138, '50 ml', 'Grand Reserve',
      'Cocooning plant-retinol night cream uniting 1% bakuchiol, lavender hydrosol, and peptides to firm and renew while you sleep.',
      'Bakuchiol 1%, Lavandula Angustifolia Oil, Matrixyl Peptides, Marula Oil',
      ['Retinol-like smoothing with zero peeling', 'Wakes skin up rested and supple', 'Calming bedtime botanical aroma'], '2026-11-26'],
    ['WB-041', 'Skincare', 'Sunscreen SPF 50', 'NAYZORA Sun', 'Invisible Silk Dew Sunscreen SPF 50 PA++++', 849, 1049, 4.9, 267, '50 ml', 'Clinical Pro',
      'Next-generation photostable broad-spectrum SPF 50 fluid with hyaluronic acid that melts invisibly with zero white cast.',
      'Tinosorb S, Uvinul A Plus, Hyaluronic Acid, Niacinamide, Ectoin',
      ['100% zero white cast on all skin tones', 'Water-light non-greasy satin finish', 'No eye sting or makeup pilling'], '2026-11-27'],
    ['WB-042', 'Skincare', 'Face Masks', 'NAYZORA Spa', 'French Pink Clay & Rosehip Detox Glow Face Mask', 899, 1099, 4.8, 121, '85 g', 'Botanical Reserve',
      'Creamy kaolin and French rose clay mask that draws out congestion and polishes skin without ever cracking dry.',
      'French Pink Kaolin Clay, Rosehip Oil, Hibiscus AHA, Aloe Vera Juice',
      ['Unclogs pores and restores instant glow', 'Creamy non-drying comfort for 10 minutes', 'Reveals baby-soft texture'], '2026-10-20'],
    ['WB-043', 'Skincare', 'Eye Cream', 'NAYZORA Clinical', 'Peptide & Green Coffee Brightening Under-Eye Cream', 1099, 1349, 4.8, 149, '15 ml', 'Clinical Pro',
      'Cooling ceramic-tip eye cream powered by green coffee caffeine, niacinamide, and peptides to visibly de-puff and brighten.',
      'Coffea Arabica Extract, Acetyl Tetrapeptide-5, Niacinamide, Squalane',
      ['Reduces morning puffiness on contact', 'Softens dark circles and crow’s feet', 'Smooths concealer application'], '2026-11-14'],

    // ================= 5. HAIR CARE (10) =================
    ['WB-044', 'Hair Care', 'Shampoo', 'NAYZORA Botanics', 'Silk Protein & Rosewater Sulfate-Free Gentle Shampoo', 749, 949, 4.8, 168, '300 ml', 'Botanical Reserve',
      'Creamy sulfate-free shampoo infused with hydrolyzed silk protein and rose hydrosol to cleanse gently while amplifying shine.',
      'Hydrolyzed Silk Protein, Rosa Damascena Water, Pro-Vitamin B5, Mild Coconut Cleansers',
      ['Color-safe and keratin-treatment safe', 'Leaves strands bouncy and weightless', 'Sulfate-, paraben-, and silicone-free'], '2026-11-10'],
    ['WB-045', 'Hair Care', 'Conditioner', 'NAYZORA Botanics', 'Camellia & Shea Velvet Detangling Conditioner', 799, 999, 4.8, 151, '300 ml', 'Botanical Reserve',
      'Rich slip-enhancing conditioner with Japanese camellia oil and shea butter that melts knots and seals frizzy cuticles.',
      'Camellia Japonica Oil, Shea Butter, Argan Oil, Biotin',
      ['Instant slip detangling in the shower', 'Tames humidity frizz for 48 hours', 'Soft cashmere smoothness without heaviness'], '2026-11-09'],
    ['WB-046', 'Hair Care', 'Hair Oil', 'NAYZORA Botanics', 'Golden Marula, Bhringraj & Amla Botanical Hair Oil', 999, 1249, 4.9, 189, '100 ml', 'Botanical Reserve',
      'Cold-pressed pre-wash scalp and length oil uniting marula, bhringraj, and amla to fortify roots and restore mirror luster.',
      'Sclerocarya Birrea Oil, Eclipta Alba, Emblica Officinalis, Sweet Almond Oil',
      ['Nourishes dry scalps and brittle ends', 'Rinses clean in a single wash', 'Non-sticky luxury botanical blend'], '2026-11-24'],
    ['WB-047', 'Hair Care', 'Hair Serum', 'NAYZORA Botanics', 'Glass-Shine Argan & Squalane Anti-Frizz Hair Serum', 899, 1099, 4.9, 174, '50 ml', 'Clinical Pro',
      'Feather-light leave-in serum that polishes split ends, locks out monsoon humidity, and imparts glossy salon-blowout shine.',
      'Argania Spinosa Oil, Sugarcane Squalane, Abyssinian Oil, Vitamin E',
      ['Zero greasy weight even on fine hair', 'Smooths flyaways instantly', 'Delicate white-tea floral trail'], '2026-11-21'],
    ['WB-048', 'Hair Care', 'Hair Mask', 'NAYZORA Botanics', 'Keratin & Hibiscus Deep Bond-Repair Hair Mask', 1149, 1399, 4.9, 143, '200 g', 'Grand Reserve',
      'Intensive 10-minute restorative hair masque with plant keratin and hibiscus ceramides to revive heat- and bleach-stressed hair.',
      'Plant Keratin Amino Acids, Hibiscus Flower Extract, Ceramide NG, Mango Butter',
      ['Repairs dry brittle strands in one use', 'Restores elasticity and silky bounce', 'Reduces breakage by up to 68%'], '2026-11-18'],
    ['WB-049', 'Hair Care', 'Heat Protectant', 'NAYZORA Botanics', 'Thermal Shield 230°C Silk Heat Protectant Mist', 749, 899, 4.8, 126, '150 ml', 'Clinical Pro',
      'Weightless thermal defense spray shielding hair up to 230°C during blow-drying, straightening, or curling with UV protection.',
      'Hydrolyzed Wheat Protein, Moringa Seed Extract, Panthenol, Thermal Copolymer',
      ['Protects up to 230°C hot tool styling', 'Speeds up blow-dry time', 'Prevents color fade and split ends'], '2026-10-27'],
    ['WB-050', 'Hair Care', 'Hair Spray', 'NAYZORA Botanics', 'Petal Air Touch-Soft Flexible Hold Hair Spray', 699, 849, 4.7, 84, '200 ml', 'Daily Essential',
      'Brushable micro-mist finishing spray that preserves soft waves and sleek updos with natural movement and zero sticky helmet stiffness.',
      'Bamboo Extract, Pro-Vitamin B5, Botanical Resin, White Rose Essence',
      ['Flexible touchable hold all evening', 'Brushes out cleanly with no white flakes', 'Humidity-blocking soft shine'], '2026-10-11'],
    ['WB-051', 'Hair Care', 'Hair Growth Care Products', 'NAYZORA Clinical', '3% Redensyl + Rosemary Peptide Hair Growth Scalp Serum', 1399, 1699, 4.9, 219, '60 ml', 'Couture Atelier',
      'Non-oily water-based leave-in follicle tonic combining 3% Redensyl, Anagain, and organic rosemary to boost fuller hair density.',
      'Redensyl 3%, Anagain 2%, Rosmarinus Officinalis Water, Caffeine, Biotin',
      ['Targets thinning hairlines and shedding', 'Absorbs cleanly with zero oily residue', 'Clinically inspired daily scalp ritual'], '2026-11-28'],
    ['WB-052', 'Hair Care', 'Hair Growth Care Products', 'NAYZORA Botanics', 'Rosemary & Biotin Follicle-Awakening Scalp Tonic', 849, 1049, 4.8, 132, '100 ml', 'Botanical Reserve',
      'Refreshing herbal spray tonic steeped with steamed rosemary leaf, peppermint, and biotin to invigorate scalp circulation.',
      'Rosemary Leaf Distillate, Biotin, Peppermint Hydrosol, Niacinamide',
      ['Cooling scalp refresh between washes', 'Supports stronger, thicker-looking roots', 'Lightweight non-greasy spray'], '2026-11-06'],
    ['WB-053', 'Hair Care', 'Shampoo', 'NAYZORA Clinical', 'Biotin & Caffeine Density-Boost Hair Growth Shampoo', 799, 999, 4.8, 117, '250 ml', 'Clinical Pro',
      'Energizing root-lifting shampoo with caffeine, saw palmetto, and biotin to minimize wash-day fall and add airy crown volume.',
      'Caffeine, Biotin, Saw Palmetto Extract, Rosemary Oil, Zinc PCA',
      ['Reduces wash-day hair breakage', 'Clears buildup for healthier follicles', 'Adds buoyant natural root lift'], '2026-10-31'],

    // ================= 6. BODY CARE (10) =================
    ['WB-054', 'Body Care', 'Body Wash', 'NAYZORA Spa', 'Peony Blush & Rose Milk Silk Cream Body Wash', 599, 749, 4.8, 167, '300 ml', 'Daily Essential',
      'Soap-free velvety shower cream infused with rose milk, oat amino acids, and hyaluronic acid for petal-soft skin after every shower.',
      'Paeonia Officinalis Extract, Oat Milk, Glycerin, Sweet Almond Oil',
      ['Rich cushiony lather without sulfates', 'Leaves a delicate peony-rose veil', 'Keeps dry skin hydrated post-shower'], '2026-11-03'],
    ['WB-055', 'Body Care', 'Body Scrub', 'NAYZORA Spa', 'Pink Himalayan Salt & Rosehip Radiance Body Scrub', 799, 999, 4.9, 154, '250 g', 'Grand Reserve',
      'Whipped mineral sugar-and-salt polish steeped in rosehip and sweet almond oil to smooth bumps and leave limbs glowing.',
      'Fine Himalayan Pink Salt, Organic Cane Sugar, Rosehip Oil, Shea Butter, Vitamin E',
      ['Polishes rough elbows, knees, and dull skin', 'Rinses into a silky oil glow', 'Helps prevent post-shave ingrowns'], '2026-11-16'],
    ['WB-056', 'Body Care', 'Body Lotion', 'NAYZORA Spa', 'Lavender Silk & Niacinamide Hydrating Body Lotion', 699, 899, 4.8, 148, '300 ml', 'Botanical Reserve',
      'Fast-absorbing 48-hour body emulsion blending French lavender, 3% niacinamide, and squalane for smooth, even-toned skin.',
      'Niacinamide 3%, Lavandula Angustifolia, Olive Squalane, Shea Esters',
      ['Absorbs in seconds with zero stickiness', 'Visibly smooths uneven body tone', 'Calming spa lavender-vanilla scent'], '2026-11-13'],
    ['WB-057', 'Body Care', 'Body Butter', 'NAYZORA Spa', 'Whipped Cashmere Vanilla & Shea Soufflé Body Butter', 999, 1249, 4.9, 202, '200 g', 'Couture Atelier',
      'Decadent cloud-whipped raw shea, cocoa butter, and Madagascar vanilla soufflé that wraps dry skin in 72-hour velvet comfort.',
      'Unrefined Shea Butter, Cocoa Butter, Marula Oil, Vanilla Planifolia Extract',
      ['72-hour cocooning barrier nourishment', 'Whipped airy texture melts on touch', 'Warm cashmere vanilla scent'], '2026-11-26'],
    ['WB-058', 'Body Care', 'Hand Cream', 'NAYZORA Spa', 'Rosewater & Sweet Almond Velvet Cuticle Hand Cream', 449, 549, 4.8, 134, '60 ml', 'Daily Essential',
      'Non-greasy handbag hand cream enriched with shea butter, keratin peptides, and rosewater to soften palms and strengthen nails.',
      'Shea Butter, Sweet Almond Oil, Panthenol, Rosa Damascena Hydrosol',
      ['Absorbs cleanly—type or drive right away', 'Softens dry cuticles and knuckles', 'Chic travel-ready squeeze tube'], '2026-10-15'],
    ['WB-059', 'Body Care', 'Foot Cream', 'NAYZORA Spa', '10% Urea & Peppermint Soft-Heel Repair Foot Cream', 499, 649, 4.8, 112, '100 ml', 'Clinical Pro',
      'Intensive overnight heel-restoring balm combining 10% smoothing urea, kokum butter, and cooling peppermint oil.',
      'Urea 10%, Kokum Butter, Mentha Piperita Oil, Tea Tree Extract, Glycerin',
      ['Softens rough, cracked heels in 5 nights', 'Cooling relief for tired feet', 'Non-slip quick-absorbing cream'], '2026-10-08'],
    ['WB-060', 'Body Care', 'Deodorant', 'NAYZORA Spa', 'White Tea & AHA Aluminum-Free Botanical Deodorant', 549, 699, 4.8, 128, '50 ml', 'Clinical Pro',
      'Clean roll-on serum deodorant with mandelic acid and white tea that neutralizes odor and visibly brightens underarms.',
      'Mandelic Acid, Camellia Sinensis Extract, Aloe Vera, Zinc Ricinoleate',
      ['Aluminum- and baking-soda-free comfort', 'All-day fresh botanical odor control', 'Zero white stains on dark clothing'], '2026-11-01'],
    ['WB-061', 'Body Care', 'Body Mist', 'NAYZORA Spa', 'Blush Peony & Cashmere Peach Refreshing Body Mist', 649, 799, 4.8, 159, '150 ml', 'Daily Essential',
      'Delicate alcohol-light skin-conditioning body mist layered with juicy peach blossom, pink peony, and soft white musk.',
      'Aloe Barbadensis Water, Glycerin, Peony Blossom & White Musk Accord',
      ['Instant uplifting floral-fruity veil', 'Hydrates skin while scenting lightly', 'Perfect post-shower or gym refresher'], '2026-11-19'],
    ['WB-062', 'Body Care', 'Body Lotion', 'NAYZORA Spa', 'Golden Rose & Squalane Illuminating Body Milk', 849, 1049, 4.9, 97, '200 ml', 'Botanical Reserve',
      'Luminous satin body milk kissed with ultra-fine champagne pearls to give collarbones and legs an effortless editorial sheen.',
      'Squalane, Rosehip Oil, Vitamin E, Fine Mineral Champagne Mica',
      ['Subtle transfer-resistant golden sheen', 'Deeply hydrates dry skin', 'Ideal for evening and festive wear'], '2026-11-20'],
    ['WB-063', 'Body Care', 'Body Wash', 'NAYZORA Spa', 'Chamomile & Oat Milk Calming Evening Shower Oil', 899, 1099, 4.9, 104, '250 ml', 'Couture Atelier',
      'Silky botanical shower oil that transforms into a comforting milk upon contact with water, leaving skin cashmere-soft.',
      'Sweet Almond Oil, Chamomile Extract, Oat Kernel Oil, Vitamin E',
      ['Zero-foam luxury oil-to-milk cleanse', 'Restores winter-dry skin immediately', 'Tranquil evening spa aroma'], '2026-11-23'],

    // ================= 7. NAIL CARE (8) =================
    ['WB-064', 'Nail Care', 'Nail Polish', 'NAYZORA Nails', 'Ballet Blush 12-Free High-Gloss Nail Polish', 399, 499, 4.8, 142, '10 ml', 'Daily Essential',
      'Chip-resistant breathable sheer pastel-pink lacquer crafted with a wide fan brush for salon-smooth one-coat perfection.',
      '12-Free Plant-Based Solvents, Bamboo Silica, Vitamin E, Mineral Pigments',
      ['Breathable 12-free non-toxic formula', '7-day glossy chip resistance', 'Curved salon-wide fan applicator'], '2026-11-15'],
    ['WB-065', 'Nail Care', 'Nail Polish', 'NAYZORA Nails', 'Soft Lavender Lilac Pearl Breathable Nail Lacquer', 429, 529, 4.9, 118, '10 ml', 'Botanical Reserve',
      'Dreamy pastel-lavender nail lacquer with subtle opalescent pearl sheen that brightens every hand tone effortlessly.',
      '12-Free Eco Lacquer Base, Pearl Mineral Shimmer, Calcium Pantothenate',
      ['Self-leveling streak-free pastel finish', 'Quick-dry in under 90 seconds', 'Strengthens weak nail plates'], '2026-11-24'],
    ['WB-066', 'Nail Care', 'Gel Polish', 'NAYZORA Nails', 'Opaline Nude No-UV Plump Effect Gel Polish', 549, 699, 4.9, 163, '12 ml', 'Clinical Pro',
      'Cushiony gel-like mirror shine in flattering pearl nude—delivers 10-day gel fullness with zero UV lamp required.',
      'Bio-Sourced Gel Resin, Biotin, Bamboo Extract, Opaline Pigments',
      ['Salon gel plumpness without UV lamp', 'Removes cleanly with regular remover', 'Up to 10-day high-gloss wear'], '2026-11-22'],
    ['WB-067', 'Nail Care', 'Gel Polish', 'NAYZORA Nails', 'Rose Quartz French Sheer Gel-Effect Polish', 549, 699, 4.8, 109, '12 ml', 'Clinical Pro',
      'Translucent milky rose-quartz gel lacquer ideal for clean-girl manicures and timeless glazed-pearl nail looks.',
      'Plant-Derived Gel Polymer, Rosehip Extract, Vitamin E',
      ['Glazed clean-manicure transparency', 'Ultra-smooth self-leveling gloss', 'Zero yellowing or staining'], '2026-10-29'],
    ['WB-068', 'Nail Care', 'Base Coat', 'NAYZORA Nails', 'Keratin Ridge-Filling Strengthening Base Coat', 449, 549, 4.8, 95, '10 ml', 'Clinical Pro',
      'Silky ridge-smoothing primer base coat enriched with botanical keratin and calcium to stop peeling and lock color in place.',
      'Hydrolyzed Plant Keratin, Calcium, Horsetail Extract, Vitamin B5',
      ['Fills ridges for glass-smooth polish', 'Prevents dark-shade nail staining', 'Doubles manicure wear time'], '2026-10-17'],
    ['WB-069', 'Nail Care', 'Top Coat', 'NAYZORA Nails', 'Mirror-Glass 60-Second UV-Shield Top Coat', 449, 549, 4.9, 137, '10 ml', 'Clinical Pro',
      'Fast-setting crystal-clear top coat that cures polish to touch-dry gloss in 60 seconds and prevents fading or chipping.',
      'High-Gloss Bio-Resin, UV Absorber, Vitamin E',
      ['Touch-dry in 60 seconds', 'Plump mirror-shine seal', 'Prevents pastel shades from yellowing'], '2026-11-12'],
    ['WB-070', 'Nail Care', 'Cuticle Oil', 'NAYZORA Nails', 'Golden Botanical Jojoba & Rose Cuticle Elixir Oil', 599, 749, 4.9, 151, '15 ml', 'Botanical Reserve',
      'Cold-pressed jojoba, sweet almond, and dried rose-petal cuticle oil with glass dropper to banish hangnails and boost healthy nail growth.',
      'Simmondsia Chinensis Oil, Sweet Almond Oil, Vitamin E, Dried Rose Petals',
      ['Instantly softens dry ragged cuticles', 'Promotes resilient natural nail growth', 'Absorbs cleanly with delicate floral scent'], '2026-11-25'],
    ['WB-071', 'Nail Care', 'Nail Care Kits', 'NAYZORA Nails', 'Maison Éclat Complete 6-Piece Salon Nail Care Kit', 1699, 2149, 4.9, 124, '6 Full-Size Pieces', 'Couture Atelier',
      'Complete at-home manicure wardrobe: Blush, Opaline Nude & Lilac polishes, Base Coat, Mirror Top Coat, Cuticle Oil, and crystal glass file.',
      '12-Free Botanical Lacquers, Jojoba Cuticle Oil, Czech Crystal Glass File',
      ['Everything needed for studio manicures at home', 'Curated pastel pink, nude & lavender trio', 'Presented in keepsake vanity box'], '2026-11-28'],

    // ================= 8. FRAGRANCES — WOMEN'S PERFUMES (15) =================
    ['WB-072', 'Fragrances', 'Premium Perfumes', 'NAYZORA Parfums', 'Fleur de Rose & Cashmere Musk Signature Perfume', 2699, 3299, 4.9, 184, '100 ml', 'Couture Atelier',
      'Radiant feminine signature blending Turkish rose petals, sparkling lychee, white peony, and warm cashmere musk.',
      'Top: Lychee & Bergamot · Heart: Turkish Rose & Peony · Base: Cashmere Musk & Cedar',
      ['12-hour graceful floral-musk trail', 'Small-batch macerated French essence', 'Faceted crystal flacon with gold cap'], '2026-11-29', WB_IMAGES.womenRosePerfume],
    ['WB-073', 'Fragrances', 'Premium Perfumes', 'NAYZORA Parfums', 'Lavande Velours & Warm Vanilla Couture Perfume', 2499, 2999, 4.9, 146, '100 ml', 'Couture Atelier',
      'Modern serene elegance marrying Haute-Provence lavender blossom, orange flower, toasted almond, and Madagascar vanilla.',
      'Top: French Lavender & Mandarin · Heart: Orange Blossom · Base: Madagascar Vanilla & Tonka',
      ['Balanced floral-gourmand sophistication', 'Transitions seamlessly from office to evening', 'Long-lasting 10+ hour skin wear'], '2026-11-22'],
    ['WB-074', 'Fragrances', 'Eau de Parfum', 'NAYZORA Parfums', 'Peony Silk & White Jasmine Eau de Parfum', 1999, 2499, 4.8, 163, '50 ml', 'Couture Atelier',
      'Dewy morning bouquet of crushed pink peony, sambac jasmine, pear blossom, and creamy sandalwood.',
      'Top: Pear Blossom · Heart: Pink Peony & Jasmine · Base: Mysore Sandalwood',
      ['Romantic airy floral signature', '22% concentrated Eau de Parfum oil', 'Travel-friendly 50 ml glass bottle'], '2026-11-17', WB_IMAGES.perfumePeony],
    ['WB-075', 'Fragrances', 'Eau de Parfum', 'NAYZORA Parfums', 'Amber Blush & Saffron Blossom Eau de Parfum', 2199, 2699, 4.9, 138, '50 ml', 'Couture Atelier',
      'Luminous skin-scent weaving Kashmiri saffron, rosewater, golden ambergris accord, and soft spun praline.',
      'Top: Kashmiri Saffron & Pink Pepper · Heart: Rosewater · Base: Golden Amber & Musk',
      ['Compliment-magnet luminous amber trail', 'Rich 12-hour sillage', 'Crafted with IFRA-certified fine oils'], '2026-11-25', WB_IMAGES.perfumeAmber],
    ['WB-076', 'Fragrances', 'Eau de Toilette', 'NAYZORA Parfums', 'Neroli Cloud & Mandarin Petal Eau de Toilette', 1499, 1849, 4.8, 112, '75 ml', 'Botanical Reserve',
      'Crisp sun-drenched citrus floral sparkling with sweet mandarin, Tunisian neroli, white tea, and sheer clean musk.',
      'Top: Sweet Mandarin & Bergamot · Heart: Neroli & White Tea · Base: Clean Cotton Musk',
      ['Refreshing daytime sophistication', 'Ideal for warm sunny climates', 'Effortless crisp second-skin scent'], '2026-10-21'],
    ['WB-077', 'Fragrances', 'Eau de Toilette', 'NAYZORA Parfums', 'Rosewater & Lychee Dew Eau de Toilette', 1399, 1749, 4.7, 98, '75 ml', 'Botanical Reserve',
      'Playful translucent floral combining juicy pink lychee, damask rosebuds, and dewy freesia.',
      'Top: Pink Lychee & Grapefruit · Heart: Damask Rose & Freesia · Base: Soft Cedar',
      ['Light, fresh and effortlessly wearable', 'Never overpowering in close spaces', 'Beautiful everyday signature mist'], '2026-10-13', WB_IMAGES.perfumePeony],
    ['WB-078', 'Fragrances', "Women's Body Mist", 'NAYZORA Parfums', "Vanilla Orchid & Pink Sugar Women's Hair & Body Mist", 799, 999, 4.8, 177, '150 ml', 'Daily Essential',
      'All-over scented veil with conditioning aloe and panthenol that wraps hair and skin in dreamy vanilla orchid and rose petals.',
      'Vanilla Orchid Accord, Pink Peony, Aloe Leaf Water, Pro-Vitamin B5',
      ['Safe for both hair strands and skin', 'Soft sweet-floral comfort veil', 'Zero drying alcohol feel'], '2026-11-15', WB_IMAGES.perfumeMist],
    ['WB-079', 'Fragrances', 'Luxury Fragrances', 'NAYZORA Parfums', "L'Or Éthéré 30% Pure Extrait Luxury Fragrance", 3599, 4399, 5.0, 119, '50 ml Extrait', 'Couture Atelier',
      'Haute parfumerie 30% pure extrait fusing golden honeyed jasmine, Bulgarian rose otto, creamy iris butter, and warm amber.',
      'Top: Bergamot & Saffron · Heart: Rose Otto & Iris Butter · Base: Golden Amber & Benzoin',
      ['16+ hour unforgettable luxury longevity', 'Numbered atelier collector bottle', 'Presented in velvet-lined gift coffret'], '2026-11-30'],
    ['WB-080', 'Fragrances', 'Luxury Fragrances', 'NAYZORA Parfums', 'Velvet Oud & Damask Rose Reserve Luxury Parfum', 3299, 3999, 4.9, 105, '50 ml Extrait', 'Grand Reserve',
      'Opulent evening masterpiece softening smoky white oud with velvety Damask rose, raspberry nectar, and creamy sandalwood.',
      'Top: Raspberry Nectar · Heart: Damask Rose & Praline · Base: White Oud & Sandalwood',
      ['Sensual festive and gala signature', 'Silky balanced rose-oud harmony', 'High-concentration extrait projection'], '2026-11-26'],

    // ================= 9. BEAUTY TOOLS & ACCESSORIES (10) =================
    ['WB-081', 'Beauty Tools & Accessories', 'Makeup Brushes', 'NAYZORA Tools', 'Rose-Gold Cloud 10-Piece Vegan Makeup Brush Set', 1799, 2299, 4.9, 192, '10 Brushes + Pouch', 'Couture Atelier',
      'Ten whisper-soft synthetic taklon face and eye brushes with rose-gold ferrules and blush-pearl handles in a satin travel clutch.',
      'Cruelty-Free Ultra-Plush Taklon Bristles, Rose-Gold Aluminum Ferrules, Satin Case',
      ['Zero shedding or bristle irritation', 'Covers foundation, blush, contour & eye artistry', 'Includes blush satin roll pouch'], '2026-11-27'],
    ['WB-082', 'Beauty Tools & Accessories', 'Beauty Blender', 'NAYZORA Tools', 'Velvet-Bounce Latex-Free Teardrop Beauty Blender Duo', 549, 699, 4.8, 214, '2 Sponges + Stand', 'Daily Essential',
      'Hydrophilic micro-pore blush sponges that expand when damp to press foundation and concealer into an airbrushed finish.',
      'Latex-Free Hydrophilic Polyurethane Foam, Rose-Gold Drying Stand',
      ['Absorbs minimal product for less waste', 'Precision tip reaches inner eye corners', 'Includes breathable drying stand'], '2026-11-18'],
    ['WB-083', 'Beauty Tools & Accessories', 'Makeup Organizers', 'NAYZORA Tools', 'Crystal Vanity 360° Rotating Blush & Acrylic Makeup Organizer', 1499, 1899, 4.8, 128, '3-Tier Adjustable', 'Botanical Reserve',
      'Dust-resistant fluted clear acrylic and blush-gold rotating vanity organizer holding up to 45 skincare bottles, lipsticks, and brushes.',
      'BPA-Free Thick Fluted Acrylic, Silent Ball-Bearing Brass Base',
      ['Adjustable shelf heights fit tall serums', 'Smooth 360-degree silent swivel', 'Keeps dressing tables effortlessly tidy'], '2026-11-07'],
    ['WB-084', 'Beauty Tools & Accessories', 'Facial Rollers', 'NAYZORA Tools', 'Authentic Rose Quartz Dual-Ended Sculpting Facial Roller', 1099, 1399, 4.9, 176, '1 Tool + Satin Bag', 'Botanical Reserve',
      'Hand-polished natural Brazilian rose quartz roller with whisper-quiet brackets to cool, de-puff, and boost serum absorption.',
      '100% Natural Grade-A Rose Quartz, Anti-Squeak Champagne Gold Frame',
      ['De-puffs morning face and under-eyes', 'Enhances lymphatic facial relaxation', 'Stays naturally cool on skin'], '2026-11-21'],
    ['WB-085', 'Beauty Tools & Accessories', 'Gua Sha', 'NAYZORA Tools', 'Heart-Sculpt Pink Jade & Rose Quartz Gua Sha Stone', 899, 1149, 4.9, 189, '1 Stone + Guide', 'Botanical Reserve',
      'Ergonomically beveled heart-contour rose quartz gua sha crafted to hug cheekbones, jawline, and brow bones with silky glide.',
      '100% Natural Hand-Carved Rose Quartz, Illustrated Ritual Guide',
      ['Releases jaw tension and lifts facial contours', 'Smooth hand-beveled edges never tug', 'Includes velvet storage pouch'], '2026-11-24'],
    ['WB-086', 'Beauty Tools & Accessories', 'Hair Straighteners', 'NAYZORA Tools', 'Lumière Pearl Ceramic Ionic Hair Straightener', 2999, 3699, 4.9, 148, '5 Temp Settings', 'Couture Atelier',
      'Floating pearl-ceramic plates infused with negative-ion technology for one-pass glass-sleek straightening or soft ribbon waves.',
      'Tourmaline Pearl-Ceramic Floating Plates, Digital Heat Control (140°C–220°C), Swivel Cord',
      ['Heats up in 25 seconds flat', 'Zero snagging or heat-spot frizz', 'Auto shut-off safety after 60 minutes'], '2026-11-28'],
    ['WB-087', 'Beauty Tools & Accessories', 'Hair Curlers', 'NAYZORA Tools', 'Silk-Wave 32mm Rose-Gold Ceramic Hair Curler Wand', 2499, 3099, 4.8, 116, '32 mm Barrel', 'Couture Atelier',
      'Ionic tourmaline ceramic barrel that shapes bouncy, frizz-free Parisian waves and blowout curls with lasting shine.',
      '32 mm Rose-Gold Ceramic Barrel, Cool Tip, Heat-Resistant Glove Included',
      ['Creates effortless loose glam waves', 'Even heat minimizes cuticle stress', 'Includes thermal styling glove'], '2026-11-16'],
    ['WB-088', 'Beauty Tools & Accessories', 'Hair Dryers', 'NAYZORA Tools', 'AeroSilk High-Speed Ionic Salon Hair Dryer', 3499, 4299, 4.9, 139, '1800W Brushless', 'Couture Atelier',
      'Feather-light pearl-blush high-velocity ionic dryer engineered to dry hair 2x faster at lower heat for glossy, frizz-free volume.',
      'High-Speed Ionic Motor, Magnetic Concentrator & Diffuser Nozzles, Cool-Shot Button',
      ['Cuts drying time in half gently', 'Includes magnetic diffuser for curls', 'Whisper-quiet lightweight grip'], '2026-11-29'],
    ['WB-089', 'Beauty Tools & Accessories', 'Manicure Kits', 'NAYZORA Tools', 'Rose-Gold Atelier 8-Piece Luxury Manicure Kit', 949, 1199, 4.8, 102, '8 Tools + Case', 'Botanical Reserve',
      'Precision surgical-grade stainless steel nail clippers, cuticle pusher, nipper, tweezers, and glass file in a blush-leatherette travel case.',
      'Rose-Gold Plated Japanese Stainless Steel, Crystal File, Blush Vegan Leather Case',
      ['Razor-sharp rust-resistant salon tools', 'Compact snap-shut travel clutch', 'Complete nail & brow grooming suite'], '2026-10-26'],
    ['WB-090', 'Beauty Tools & Accessories', 'Makeup Brushes', 'NAYZORA Tools', 'Silk-Touch Precision Lash Curler & Brow Tweezers Duo', 699, 899, 4.8, 119, '2 Tools + Refill Pads', 'Daily Essential',
      'Ergonomic eye-hugging rose-gold eyelash curler with silicone cushions paired with slant-tip precision brow tweezers.',
      'Rose-Gold Carbon Steel, 2 Extra Silicone Cushion Pads',
      ['Pinch-free panoramic lash lift', 'Slant tweezers grab finest stray hairs', 'Balanced ergonomic finger grip'], '2026-10-19'],

    // ================= 10. PREMIUM BEAUTY COLLECTION (10) =================
    ['WB-091', 'Premium Beauty Collection', 'Luxury Skincare Kits', 'NAYZORA Privé', 'Lumière Botanique 5-Piece Luxury Skincare Ritual Coffret', 3999, 4999, 5.0, 164, '5 Full & Deluxe Pieces', 'Grand Reserve',
      'Our crown-jewel vanity coffret pairing Gentle Cleansing Bar, Restorative Serum, Barrier Moisturizer, Botanical Face Oil, and Jardin Floral Perfume.',
      'Ceramides, Squalane, Kashmiri Saffron, Damask Rose Otto, Cold-Pressed Botanical Oils',
      ['Complete morning-to-evening glow wardrobe', 'Linen-textured gold-foiled keepsake box', 'Saves 20% vs purchasing individually'], '2026-11-30'],
    ['WB-092', 'Premium Beauty Collection', 'Korean Beauty Products', 'NAYZORA Seoul Edit', 'Seoul Glass-Skin 4-Step Korean Beauty Glow Set', 2699, 3399, 4.9, 187, '4 Full-Size Steps', 'Couture Atelier',
      'Authentic K-beauty layering quartet featuring Rice Ferment Essence Toner, Snail-Free Mucin Peptide Ampoule, Centella Gel Cream, and SPF 50 Dew.',
      '70% Fermented Rice Filtrate, Phyto-Mucin, Centella Asiatica, Niacinamide',
      ['Achieves translucent dewy glass-skin radiance', 'Feather-light non-comedogenic K-beauty layers', 'Calms sensitivity while deeply hydrating'], '2026-11-28'],
    ['WB-093', 'Premium Beauty Collection', 'Korean Beauty Products', 'NAYZORA Seoul Edit', 'Ginseng & Fermented Rice Korean Sleeping Mask & Essence Duo', 2199, 2699, 4.9, 134, '2 Full-Size Jars', 'Clinical Pro',
      'Overnight Korean botanical renewal duo harnessing red ginseng root and rice milk to revitalize tired, stressed complexions.',
      'Panax Ginseng Root Extract, Fermented Rice Water, Adenosine, Ceramide NP',
      ['Wakes skin visibly brighter and firmer', 'Bouncy gel-cream texture sinks in cleanly', 'Inspired by traditional Korean herbal beauty'], '2026-11-21'],
    ['WB-094', 'Premium Beauty Collection', 'Premium Makeup Sets', 'NAYZORA Color Privé', 'Rose Atelier 6-Piece Full-Face Premium Makeup Set', 3499, 4399, 4.9, 152, '6 Bestselling Pieces', 'Couture Atelier',
      'Curated glam suite combining Silk Primer, Luminous Foundation, Blossom Blush, 12-Shade Rose Palette, Tubing Mascara, and Cashmere Matte Lipstick.',
      'Skin-First Mineral Pigments, Hyaluronic Acid, Rosehip & Camellia Botanical Oils',
      ['Complete effortless bridal & party glam wardrobe', 'Universal flattering rose-nude harmony', 'Presented in pastel blush ribbon gift box'], '2026-11-29'],
    ['WB-095', 'Premium Beauty Collection', 'Organic Beauty Products', 'NAYZORA Pure Earth', 'Certified Organic Rosehip, Saffron & Marula Facial Elixir Trio', 2499, 3099, 4.9, 119, '3 × 20 ml Droppers', 'Botanical Reserve',
      'Three cold-pressed, unrefined 100% organic plant oils—Rosehip Brightening, Saffron Radiance, and Marula Barrier—in UV-shielded glass.',
      '100% USDA-Style Cold-Pressed Organic Rosehip, Saffron-Infused Jojoba, Virgin Marula Oil',
      ['Zero synthetic fragrance or fillers', 'Mix and match for seasonal skin needs', 'Cold-pressed for maximum antioxidant potency'], '2026-11-18'],
    ['WB-096', 'Premium Beauty Collection', 'Natural Skincare', 'NAYZORA Pure Earth', 'Calm Meadow Botanical Natural Skincare 4-Piece Edit', 2299, 2849, 4.8, 108, '4 Natural Essentials', 'Botanical Reserve',
      'Gentle plant-powered routine featuring Oat Milk Cleanser, Chamomile Rose Toner, Squalane Dew Moisturizer, and Pink Clay Mask.',
      'Colloidal Oat, Chamomile, Damask Rose, Olive Squalane, French Pink Clay',
      ['99% naturally derived gentle botanicals', 'Safe for pregnancy and sensitive skin', 'Eco-conscious recyclable frosted glass'], '2026-11-11'],
    ['WB-097', 'Premium Beauty Collection', 'Travel Beauty Kits', 'NAYZORA Privé', 'Jet-Set Glow 6-Piece Cabin-Approved Travel Beauty Kit', 1699, 2099, 4.9, 173, '6 Travel Minis + Pouch', 'Botanical Reserve',
      'TSA-friendly pastel lavender pouch stocked with Face Wash, Essence Toner, Vitamin C Serum, Ceramide Moisturizer, SPF 50, and Tinted Lip Balm.',
      'Complete 6-Step Travel Skincare Wardrobe in Refillable Frosted Bottles',
      ['Cabin-bag compliant luxury travel sizes', 'Includes waterproof pastel lavender zip pouch', 'Maintains your skincare routine anywhere'], '2026-11-25'],
    ['WB-098', 'Premium Beauty Collection', 'Self-Care Gift Sets', 'NAYZORA Spa Privé', 'Lavender & Rose Sanctuary Sunday Self-Care Gift Set', 2799, 3499, 5.0, 196, '5 Spa Indulgences', 'Couture Atelier',
      'Restorative at-home spa gift box featuring Peony Body Wash, Pink Salt Scrub, Cashmere Body Butter, Rose Quartz Gua Sha, and Silk Eye Mask.',
      'Shea Butter, Himalayan Salt, Natural Rose Quartz, Mulberry Silk Eye Mask',
      ['Ready-to-gift satin ribbon presentation', 'Turns any evening into a tranquil spa retreat', 'Beloved birthday and anniversary gift'], '2026-11-29'],
    ['WB-099', 'Premium Beauty Collection', 'Premium Makeup Sets', 'NAYZORA Color Privé', 'Soft-Glam Lip & Cheek Couture Trio Gift Set', 1899, 2399, 4.9, 141, '3 Full-Size Icons', 'Couture Atelier',
      'Effortless monochromatic rose glow trio bundling Blossom Cloud Blush, Cashmere Petal Matte Lipstick, and Nectar Glow Lip Oil.',
      'Rosehip Oil, Hyaluronic Spheres, Camellia Seed Oil, Vitamin E',
      ['Three full-size viral pink-nude favorites', 'Coordinated monochromatic glow in 2 minutes', 'Gift-ready embossed blush keepsake box'], '2026-11-23'],
    ['WB-100', 'Premium Beauty Collection', 'Luxury Skincare Kits', 'NAYZORA Privé', 'Bridal & Festive Radiance 7-Piece Grand Atelier Trunk', 4999, 6299, 5.0, 129, '7 Full-Size Luxury Icons', 'Grand Reserve',
      'Our ultimate celebration coffret uniting Vitamin C Serum, Peptide Night Cream, SPF 50 Dew, Fleur de Rose Perfume, Rose Eyeshadow Palette, Matte Lipstick, and Gua Sha.',
      'Full Clinical + Botanical + Haute Parfumerie Luxury Atelier Wardrobe',
      ['7 full-size hero icons in one keepsake trunk', 'Complete bridal prep skincare, makeup & scent', 'Complimentary handwritten gift card ready'], '2026-11-30'],

    // ================= 11. CREAMS & FACIALS — ALL SETS FOR GIRLS & WOMEN (14) =================
    ['WB-101', 'Creams & Facials', 'Day Creams', 'NAYZORA Youth Glow', 'Dewy Cloud Peach Gel-Cream for Teens & Young Girls', 699, 899, 4.9, 168, '50 ml', 'Botanical Reserve',
      'Feather-light oil-free hydration cream formulated for girls and teen skin to balance shine while keeping cheeks petal-soft all school and college day.',
      'Peach Flower Extract, Niacinamide 2%, Aloe Vera Juice, Panthenol B5',
      ['Non-greasy breathability for young & teen skin', 'Gentle pore-friendly daily hydration', 'Ideal Girls & Women everyday starter cream'], '2026-12-08', WB_IMAGES.sunscreen],
    ['WB-102', 'Creams & Facials', 'Day Creams', 'NAYZORA Skin', 'Velvet Silk Hydra-Radiance Day Cream SPF 25 (Women\'s Edit)', 1199, 1499, 4.9, 194, '50 ml', 'Couture Atelier',
      'Cushiony daytime facial cream crafted for women to smooth texture, lock in moisture for 16 hours, and create a velvet makeup-ready canvas.',
      'Hyaluronic Tri-Complex, Damask Rose Water, Ceramide NP, Mineral UV Shield',
      ['Plumps fine dehydration lines instantly', 'Sits smoothly under foundation or sunscreen', 'Tailored for everyday women\'s radiance sets'], '2026-12-09', WB_IMAGES.moisturizer],
    ['WB-103', 'Creams & Facials', 'Night Creams', 'NAYZORA Botanics', 'Moonlight Rose & Shea Overnight Recovery Cream', 1299, 1599, 4.9, 176, '50 ml', 'Botanical Reserve',
      'Restorative sleeping cream that wraps fatigued skin in cold-pressed rosehip and whip-light shea ceramides for supple morning bounce.',
      'Rosa Canina Seed Oil, Whipped Shea Esters, Squalane, Lavender Hydrosol',
      ['Repairs daytime dryness while you sleep', 'Suitable for both girls and women skin sets', 'Zero heavy pillow transfer'], '2026-12-06', WB_IMAGES.body],
    ['WB-104', 'Creams & Facials', 'Night Creams', 'NAYZORA Clinical', 'Bakuchiol & Peptide Age-Renewal Velvet Night Cream', 1549, 1949, 4.9, 143, '50 ml', 'Clinical Pro',
      'Gentle retinol-alternative facial night cream powered by plant bakuchiol and biomimetic peptides to visibly firm and brighten without peeling.',
      'Bakuchiol 1.5%, Matrixyl 3000 Peptides, Niacinamide, Vitamin E',
      ['Smooths expression lines gently overnight', 'Zero retinoid irritation or redness', 'Refines skin elasticity and tone'], '2026-12-10', WB_IMAGES.centellaAmpoule],
    ['WB-105', 'Creams & Facials', 'Facial Kits & Sets', 'NAYZORA Youth Glow', 'Fresh Petal Teen & Girls 4-Step Clear Facial Kit', 1399, 1799, 4.9, 212, '4-Step Boxed Set', 'Botanical Reserve',
      'Complete gentle home facial set designed for girls and teens: Foam Wash, Willow Bark Polish, Soothing Rose Gel Mask, and Matte Dew Day Cream.',
      'White Willow Bark, Rosewater, Niacinamide 3%, Chamomile, Aloe Gel',
      ['4 coordinated steps for clear, fresh glow', 'Gentle pH-balanced ritual for young skin', 'Full-value Cream & Fascias starter set'], '2026-12-11', WB_IMAGES.white4Piece],
    ['WB-106', 'Creams & Facials', 'Facial Kits & Sets', 'NAYZORA Seoul Edit', 'Seoul Glass-Skin 5-Step Spa Facial Treatment Set', 2299, 2899, 5.0, 228, '5-Step Deluxe Set', 'Couture Atelier',
      'Multi-step Korean facial spa set uniting Milk Cleanser, Rice Enzyme Exfoliant, Centella Ampoule, Collagen Massage Cream, and Hydro-Glow Mask.',
      'Fermented Rice Filtrate, Centella Asiatica, Hydrolyzed Collagen, Squalane',
      ['Salon-grade K-beauty facial in 25 minutes', 'Designed for all Girls & Women skin sets', 'Delivers instant mirror glass-skin bounce'], '2026-12-12', WB_IMAGES.koreanSet],
    ['WB-107', 'Creams & Facials', 'Facial Kits & Sets', 'NAYZORA Privé', 'Royal Saffron & 24K Gold 6-Step Bridal Facial Set', 2899, 3699, 5.0, 189, '6-Step Grand Kit', 'Grand Reserve',
      'Complete festive and bridal facial suite with Gold Cleansing Milk, Saffron Scrub, Firming Massage Cream, Radiance Gel, Peel-Off Gold Mask, and Glow Balm.',
      '24K Colloidal Gold, Kashmiri Saffron, Sweet Almond Oil, Licorice Extract',
      ['All-in-one pre-event & bridal facial ritual', 'Up to 6 complete salon-level sessions per box', 'Leaves skin luminous and camera-ready'], '2026-12-12', WB_IMAGES.premium],
    ['WB-108', 'Creams & Facials', 'Facial Masks & Peels', 'NAYZORA Glow', 'Rose Quartz Hydra-Plump Botanical Sheet Mask Pack (5 Sheets)', 749, 949, 4.8, 161, '5 × 25 ml Sheets', 'Botanical Reserve',
      'Biodegradable silk-cupra facial masks drenched in rose hydrosol, hyaluronic serum, and soothing niacinamide for instant 15-minute radiance.',
      'Rosa Damascena Hydrosol, Triple Hyaluronic Acid, Niacinamide, Allantoin',
      ['Instant red-carpet hydration boost in 15 mins', 'Fits all face contours comfortably', 'Loved by both girls and women weekly sets'], '2026-12-03', WB_IMAGES.roseGelPrimer],
    ['WB-109', 'Creams & Facials', 'Facial Masks & Peels', 'NAYZORA Pure Earth', 'Kashmiri Saffron & Pink Kaolin Radiance Facial Masque', 999, 1299, 4.9, 152, '75 g Jar', 'Botanical Reserve',
      'Whipped non-drying clay and cream facial mask that gently lifts impurities while infusing dull skin with bright saffron and sweet almond warmth.',
      'French Pink Kaolin, Kashmiri Saffron, Sweet Almond Milk, Licorice Root',
      ['Detoxifies pores without tight dryness', 'Brightens post-sun or fatigued skin', 'Creamy whipped spa texture'], '2026-12-05', WB_IMAGES.skincare],
    ['WB-110', 'Creams & Facials', 'Brightening & Glow Creams', 'NAYZORA Clinical', 'Vitamin C + Glutathione Spot-Correcting Radiance Cream', 1249, 1549, 4.9, 184, '50 ml', 'Clinical Pro',
      'Fast-absorbing brightening facial cream combining stabilized Vitamin C, Glutathione, and Alpha Arbutin to fade dullness and uneven tone.',
      '3-O-Ethyl Ascorbic Acid, Glutathione, Alpha Arbutin 1%, Ferulic Acid',
      ['Visibly boosts clarity in 14 days', 'Weightless satin finish for humid weather', 'Non-comedogenic glow care for all tones'], '2026-12-07', WB_IMAGES.niacinamideBlue],
    ['WB-111', 'Creams & Facials', 'Brightening & Glow Creams', 'NAYZORA Botanics', 'Kumkumadi & Saffron Silk Illuminating Day-to-Night Cream', 1399, 1749, 4.8, 147, '50 g Jar', 'Botanical Reserve',
      'Heritage botanical cream whipped with saffron threads, lotus extract, and rice ceramides for a soft golden-lit everyday complexion glow.',
      'Kashmiri Saffron Threads, Lotus Flower Extract, Rice Bran Ceramides, Sandalwood',
      ['Softens dull patches and uneven tan', 'Silky cushion texture melts on contact', 'Inspired by timeless radiant facial rituals'], '2026-12-04', WB_IMAGES.ccPrimerTrio],
    ['WB-112', 'Creams & Facials', 'Sensitive & Barrier Creams', 'NAYZORA Pure Earth', 'Colloidal Oat & Ceramide Gentle Barrier Cream (Girls & Sensitive Skin)', 849, 1099, 4.9, 171, '60 ml', 'Clinical Pro',
      'Fragrance-free soothing cream formulated especially for delicate teen, girl, and reactive women\'s skin to calm redness and rebuild moisture barriers.',
      'Colloidal Oatmeal 2%, 5-Ceramide Matrix, Panthenol, Madecassoside',
      ['Zero fragrance or essential oils', 'Calms dry flakes and post-acne redness', 'Dermatologist-tested gentle barrier care'], '2026-12-09', WB_IMAGES.cleanser],
    ['WB-113', 'Creams & Facials', 'Anti-Aging & Firming Creams', 'NAYZORA Clinical', 'Pro-Collagen Sculpt & Lift Facial Massage Cream', 1649, 2049, 4.9, 136, '50 ml Jar', 'Couture Atelier',
      'Rich slip-balanced facial massage and firming cream designed for Gua Sha, facial roller, or upward hand-sculpting rituals for lifted contours.',
      'Vegan Collagen Peptides, Adenosine, Rosehip Oil, Squalane, Shea Butter',
      ['Ideal cushion glide for Gua Sha & facial yoga', 'Visibly softens fine lines and firms jawline', 'Deeply nourishes mature & dry skin sets'], '2026-12-11', WB_IMAGES.tools],
    ['WB-114', 'Creams & Facials', 'Under-Eye & Neck Creams', 'NAYZORA Clinical', 'Caffeine & Tri-Peptide Brightening Eye & Neck Contour Cream', 1099, 1399, 4.8, 129, '30 ml', 'Clinical Pro',
      'Targeted brightening cream for delicate under-eye circles and neck lines, cooling puffiness while smoothing skin texture overnight and under concealer.',
      'Green Coffee Caffeine, Tri-Peptide-1, Niacinamide, Hyaluronic Acid, Arnica',
      ['Reduces morning under-eye puffiness', 'Smooths delicate neck and eye creases', 'Prevents concealer from creasing'], '2026-12-08', WB_IMAGES.pastelSerums],

    // ================= 12. WOMEN'S PERFUME EXPANSION (+6 -> 15 FRAGRANCES) =================
    ['WB-115', 'Fragrances', 'Floral & Rose Perfumes', 'NAYZORA Parfums', "Fleur de Camélia & White Jasmine Women's Eau de Parfum", 2499, 3099, 4.9, 214, '100 ml', 'Grand Reserve',
      'Luminescent faceted blush-crystal women\'s fine fragrance uniting night-blooming white jasmine, blush camellia petals, crisp pear blossom, and silk cashmeran.',
      'Top: Pear Blossom & Bergamot · Heart: White Jasmine & Blush Camellia · Base: Silk Cashmeran & White Musk',
      ['Radiant 14-hour petal-soft floral trail', 'Sculpted blush-crystal glass flacon with gold cap', 'Crafted with pure cold-enfleurage floral absolutes'], '2026-12-18', WB_IMAGES.wbPeonyPerfumeFlacon],
    ['WB-116', 'Fragrances', 'Floral & Rose Perfumes', 'NAYZORA Parfums', "Jardin de Lotus & White Magnolia Women's Perfume", 2099, 2599, 4.8, 151, '50 ml', 'Botanical Reserve',
      'Serene petal-soft women\'s perfume weaving dewy pink lotus, creamy white magnolia, green tea blossom, and airy cedarwood.',
      'Top: Green Tea & Pear · Heart: Pink Lotus & White Magnolia · Base: Blonde Cedar & Musk',
      ['Crisp clean floral aura for daytime wear', 'Breathable skin-hugging elegance', 'Phthalate-free vegan fine fragrance'], '2026-12-12', WB_IMAGES.perfumePeony],
    ['WB-117', 'Fragrances', "Women's Perfume Gift Sets", 'NAYZORA Parfums', "Maison des Fleurs 4-Piece Women's Crystal Discovery Coffret", 3199, 3999, 5.0, 228, '4 × 15 ml Velvet Coffret', 'Grand Reserve',
      'Heirloom ivory velvet jewelry coffret cradling four miniature faceted crystal women\'s Eau de Parfums—Champagne Neroli, Blush Peony, Golden Amber, and Iris Lilas.',
      'Four 15 ml Extrait-Grade Miniatures (Neroli, Peony, Amber, Iris Botanical Absolutes)',
      ['Four signature moods inside a keepsake velvet box', 'Gold-clasp presentation coffret ready for gifting', 'Travel-approved faceted crystal miniatures'], '2026-12-18', WB_IMAGES.wbCoffretParfumSet],
    ['WB-118', 'Fragrances', "Women's Perfume Gift Sets", 'NAYZORA Parfums', 'Blossom & Silk Bridal Perfume Layering Coffret', 3499, 4299, 4.9, 172, '2 × 30 ml + 15 ml', 'Couture Atelier',
      'Celebratory fragrance wardrobe pairing two floral Eau de Parfums with a conditioning Jasmine Hair & Pulse-Point Mist for unforgettable wedding & festive sillage.',
      'Damask Rose EDP (30 ml), Amber Peony EDP (30 ml), Jasmine Conditioning Mist (15 ml)',
      ['Designed for custom scent layering longevity', 'Gift-ready gold-trimmed collector box', 'Beloved bridal, birthday & anniversary gift'], '2026-12-14', WB_IMAGES.premium],
    ['WB-119', 'Fragrances', 'Roll-On Parfum Oils', 'NAYZORA Parfums', "Tahitian Vanilla Orchid & Golden Amber Women's Roll-On Elixir", 1249, 1549, 4.9, 178, '15 ml Crystal Roll-On', 'Couture Atelier',
      'Alcohol-free botanical parfum oil infused with golden Tahitian vanilla bean, creamy white orchid petals, and warm amber resin inside a crystal roller flacon.',
      'Cold-Pressed Jojoba Oil, Tahitian Vanilla Bean Absolute, White Orchid, Golden Amber Resin',
      ['100% alcohol-free—safe for sensitive skin & hair', 'Warm skin-melting 12-hour intimate trail', 'Spill-proof brushed gold handbag roll-on'], '2026-12-18', WB_IMAGES.wbVanillaRollonOil],
    ['WB-120', 'Fragrances', "Women's Body Mist", 'NAYZORA Parfums', "Sakura Petal & Cashmere Cloud Women's Scented Mist", 899, 1149, 4.8, 149, '150 ml', 'Daily Essential',
      'Ultra-fine petal-soft hair and body perfume mist enriched with lotus water and panthenol to wrap skin in cherry blossom, soft iris, and clean musk.',
      'Prunus Serrulata Extract, Lotus Flower Water, Panthenol B5, White Iris Accord',
      ['Leaves hair & skin lightly perfumed and dewy', 'Fresh non-sticky cloud-mist atomizer', 'Ideal everyday pick-me-up for girls & women'], '2026-12-11', WB_IMAGES.perfumeMist]
  ];

  function buildReviews(id, rating, idx) {
    var r1 = REVIEW_TEMPLATES[idx % REVIEW_TEMPLATES.length];
    var r2 = REVIEW_TEMPLATES[(idx + 1) % REVIEW_TEMPLATES.length];
    var author1 = REVIEW_AUTHORS[idx % REVIEW_AUTHORS.length];
    var author2 = REVIEW_AUTHORS[(idx + 5) % REVIEW_AUTHORS.length];
    return [
      {
        id: 'WBR-' + id + '-1',
        productId: id,
        author: author1,
        rating: Math.min(5, Math.max(4, Math.round(rating))),
        title: r1.title,
        comment: r1.body,
        verified: true,
        createdAt: '2026-11-24'
      },
      {
        id: 'WBR-' + id + '-2',
        productId: id,
        author: author2,
        rating: 5,
        title: r2.title,
        comment: r2.body,
        verified: true,
        createdAt: '2026-11-18'
      }
    ];
  }

  var WOMENS_BEAUTY_PRODUCTS = RAW_ITEMS.map(function (row, idx) {
    var id = row[0];
    var wbCat = row[1];
    var subcat = row[2];
    var brand = row[3];
    var name = row[4];
    var price = row[5];
    var originalPrice = row[6];
    var rating = row[7];
    var reviewCount = row[8];
    var size = row[9];
    var qualityGrade = row[10];
    var description = row[11];
    var ingredients = row[12];
    var benefits = row[13];
    var createdAt = row[14];
    var customImg = row[15];

    var catPair = getPhotoPairForWbItem(wbCat, subcat, name);
    var primaryImage = customImg || catPair[0];
    var gallery = primaryImage === catPair[0] ? [catPair[0], catPair[1]] : [primaryImage, catPair[0]];

    return {
      id: id,
      sku: 'NZ-' + id,
      name: name,
      brand: brand,
      wbCategory: wbCat,
      category: STOREFRONT_CATEGORY_MAP[wbCat] || 'Makeup',
      subcategory: subcat,
      price: price,
      originalPrice: originalPrice,
      rating: rating,
      reviewCount: reviewCount,
      stock: 18 + ((idx * 7) % 38),
      size: size,
      qualityGrade: qualityGrade,
      status: 'Active',
      featured: idx < 8,
      bestSeller: reviewCount >= 165,
      newArrival: createdAt >= '2026-11-20',
      image: primaryImage,
      gallery: gallery,
      keywords: [
        wbCat,
        subcat,
        'Girls & Women',
        wbCat === 'Creams & Facials' ? 'Cream & Fascias Creams and Facials All Sets' : '',
        wbCat === 'Fragrances' ? "Perfume Women Women's Perfume Perfume for Women Ladies Fragrance Scented Mist" : ''
      ].filter(Boolean),
      description: description,
      ingredients: ingredients,
      benefits: benefits,
      usage: 'Apply gently as part of your daily NAYZORA BEAUTY ritual for luminous, lasting comfort.',
      createdAt: createdAt,
      reviews: buildReviews(id, rating, idx)
    };
  });

  function getDiscountPercent(price, originalPrice) {
    var p = Number(price) || 0;
    var orig = Number(originalPrice) || 0;
    if (orig <= p || orig <= 0) return 0;
    return Math.round(((orig - p) / orig) * 100);
  }

  function getSubcategories(products, category) {
    var list = products || [];
    if (category && category !== 'All') {
      var targetCat = String(category).toLowerCase();
      list = list.filter(function (p) {
        return String(p.wbCategory || '').toLowerCase() === targetCat;
      });
    }
    var counts = {};
    var ordered = [];
    list.forEach(function (p) {
      var sub = String(p.subcategory || '').trim();
      if (!sub) return;
      if (!counts[sub]) {
        counts[sub] = 0;
        ordered.push(sub);
      }
      counts[sub] += 1;
    });
    return ordered.map(function (sub) {
      return { name: sub, count: counts[sub] };
    });
  }

  function filterAndSortWomensProducts(products, options) {
    var opts = options || {};
    var list = (products || []).slice();

    if (opts.category && opts.category !== 'All') {
      var targetCat = String(opts.category).toLowerCase();
      list = list.filter(function (p) {
        return String(p.wbCategory || '').toLowerCase() === targetCat;
      });
    }

    if (opts.subcategory && opts.subcategory !== 'All') {
      var targetSub = String(opts.subcategory).toLowerCase();
      list = list.filter(function (p) {
        return String(p.subcategory || '').toLowerCase() === targetSub;
      });
    }

    if (opts.quality && opts.quality !== 'All') {
      var targetQuality = String(opts.quality).toLowerCase();
      list = list.filter(function (p) {
        return String(p.qualityGrade || '').toLowerCase() === targetQuality;
      });
    }

    if (opts.search && String(opts.search).trim()) {
      var q = String(opts.search).trim().toLowerCase();
      list = list.filter(function (p) {
        var kwText = Array.isArray(p.keywords) ? p.keywords.join(' ').toLowerCase() : '';
        return (
          String(p.name || '').toLowerCase().indexOf(q) !== -1 ||
          String(p.subcategory || '').toLowerCase().indexOf(q) !== -1 ||
          String(p.wbCategory || '').toLowerCase().indexOf(q) !== -1 ||
          String(p.qualityGrade || '').toLowerCase().indexOf(q) !== -1 ||
          String(p.brand || '').toLowerCase().indexOf(q) !== -1 ||
          String(p.description || '').toLowerCase().indexOf(q) !== -1 ||
          kwText.indexOf(q) !== -1
        );
      });
    }

    var sortBy = opts.sort || 'popularity';
    list.sort(function (a, b) {
      if (sortBy === 'price-asc') return Number(a.price) - Number(b.price);
      if (sortBy === 'price-desc') return Number(b.price) - Number(a.price);
      if (sortBy === 'rating') {
        if (Number(b.rating) !== Number(a.rating)) return Number(b.rating) - Number(a.rating);
        return Number(b.reviewCount || 0) - Number(a.reviewCount || 0);
      }
      if (sortBy === 'newest') {
        return String(b.createdAt || '').localeCompare(String(a.createdAt || ''));
      }
      // Default: popularity (reviewCount weighted by rating)
      var scoreA = (Number(a.reviewCount) || 0) * (Number(a.rating) || 4.5);
      var scoreB = (Number(b.reviewCount) || 0) * (Number(b.rating) || 4.5);
      return scoreB - scoreA;
    });

    // When showing All categories/subcategories sorted by Popularity without a search query, interleave top items across all categories
    if (sortBy === 'popularity' && (!opts.category || opts.category === 'All') && (!opts.subcategory || opts.subcategory === 'All') && (!opts.search || !String(opts.search).trim())) {
      var buckets = {};
      WB_CATEGORIES.forEach(function (c) { buckets[c] = []; });
      list.forEach(function (p) {
        if (!buckets[p.wbCategory]) buckets[p.wbCategory] = [];
        buckets[p.wbCategory].push(p);
      });
      var interleaved = [];
      var added = true;
      var round = 0;
      while (added) {
        added = false;
        for (var ci = 0; ci < WB_CATEGORIES.length; ci++) {
          var catList = buckets[WB_CATEGORIES[ci]];
          if (catList && catList[round]) {
            interleaved.push(catList[round]);
            added = true;
          }
        }
        round++;
      }
      return interleaved;
    }

    return list;
  }

  return {
    CATEGORIES: WB_CATEGORIES,
    IMAGES: WB_IMAGES,
    PRODUCTS: WOMENS_BEAUTY_PRODUCTS,
    getDiscountPercent: getDiscountPercent,
    getSubcategories: getSubcategories,
    filterAndSortWomensProducts: filterAndSortWomensProducts
  };
}));
