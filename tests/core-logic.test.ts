import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const Logic = require('../js/core-logic.js');

const sampleProducts = [
  { id: 'P1', name: 'Rose Cleanser', brand: 'NAYZORA Atelier', category: 'Skincare', price: 749, originalPrice: 899, rating: 4.8, reviewCount: 40, stock: 20, status: 'Active', bestSeller: true, newArrival: false, createdAt: '2026-08-01' },
  { id: 'P2', name: 'Velvet Lipstick', brand: 'NAYZORA Color', category: 'Makeup', price: 899, originalPrice: 1099, rating: 4.9, reviewCount: 80, stock: 8, status: 'Active', bestSeller: true, newArrival: true, createdAt: '2026-11-01' },
  { id: 'P3', name: 'Inactive Serum', brand: 'NAYZORA Atelier', category: 'Skincare', price: 1200, originalPrice: 1200, rating: 4.5, reviewCount: 5, stock: 0, status: 'Inactive', bestSeller: false, newArrival: false, createdAt: '2026-07-01' }
];

const sampleCoupons = [
  { code: 'WELCOME10', discountType: 'percentage', discountValue: 10, minOrder: 499, maxDiscount: 500, expiryDate: '2027-12-31', status: 'Active' },
  { code: 'EXPIRED50', discountType: 'percentage', discountValue: 50, minOrder: 0, maxDiscount: 1000, expiryDate: '2024-01-01', status: 'Active' },
  { code: 'FLAT200', discountType: 'fixed', discountValue: 200, minOrder: 1000, maxDiscount: 0, expiryDate: '2027-12-31', status: 'Active' }
];

test('shipping rules: ₹50 up to ₹999, complimentary above ₹999', () => {
  assert.equal(Logic.calculateShipping(0), 0);
  assert.equal(Logic.calculateShipping(749), 50);
  assert.equal(Logic.calculateShipping(999), 50);
  assert.equal(Logic.calculateShipping(1000), 0);
});

test('coupon validation handles valid, expired, minimum order, and fixed caps', () => {
  const validPct = Logic.validateCoupon('welcome10', 1000, sampleCoupons, '2026-12-01');
  assert.equal(validPct.valid, true);
  assert.equal(validPct.discount, 100);

  const expired = Logic.validateCoupon('EXPIRED50', 1000, sampleCoupons, '2026-12-01');
  assert.equal(expired.valid, false);

  const belowMin = Logic.validateCoupon('FLAT200', 800, sampleCoupons, '2026-12-01');
  assert.equal(belowMin.valid, false);

  const validFixed = Logic.validateCoupon('FLAT200', 1200, sampleCoupons, '2026-12-01');
  assert.equal(validFixed.valid, true);
  assert.equal(validFixed.discount, 200);
});

test('cart totals compute subtotal, discount, shipping, and total accurately', () => {
  const totals = Logic.calculateCartTotals(
    [{ productId: 'P1', quantity: 1 }, { productId: 'P2', quantity: 1 }],
    sampleProducts,
    sampleCoupons[0],
    { shippingCharge: 50, freeShippingThreshold: 999 },
    '2026-12-01'
  );
  assert.equal(totals.subtotal, 1648);
  assert.equal(totals.discount, 164.8);
  assert.equal(totals.shipping, 0);
  assert.equal(totals.total, 1483.2);
});

test('filtering excludes inactive items and sorts by price & newest', () => {
  const activeAll = Logic.filterAndSortProducts(sampleProducts, {});
  assert.equal(activeAll.length, 2);

  const skincare = Logic.filterAndSortProducts(sampleProducts, { category: 'Skincare' });
  assert.equal(skincare.length, 1);
  assert.equal(skincare[0].id, 'P1');

  const desc = Logic.filterAndSortProducts(sampleProducts, { sort: 'price-desc' });
  assert.equal(desc[0].id, 'P2');
});

test('inventory status classification respects 10-unit low-stock threshold', () => {
  assert.equal(Logic.getInventoryStatus(0), 'Out of Stock');
  assert.equal(Logic.getInventoryStatus(10), 'Low Stock');
  assert.equal(Logic.getInventoryStatus(11), 'In Stock');
});

test('order process status history records Processing, Reached CPD Center, Out for Delivery, and Delivered dates & times', () => {
  assert.ok(Logic.ORDER_STATUSES.includes('Reached CPD Center'));
  assert.ok(
    Logic.ORDER_STATUSES.indexOf('Shipped') < Logic.ORDER_STATUSES.indexOf('Reached CPD Center') &&
    Logic.ORDER_STATUSES.indexOf('Reached CPD Center') < Logic.ORDER_STATUSES.indexOf('Out for Delivery')
  );

  const baseOrder = {
    id: 'NZ-ORD-TEST',
    status: 'Confirmed',
    createdAt: '2026-12-01T10:00:00.000Z',
    statusHistory: {
      Pending: '2026-12-01T10:00:00.000Z',
      Confirmed: '2026-12-01T10:05:00.000Z'
    }
  };

  const afterProcessing = Logic.buildOrderStatusHistory(baseOrder, 'Processing', '2026-12-01T14:30:00.000Z');
  assert.equal(afterProcessing.Pending, '2026-12-01T10:00:00.000Z');
  assert.equal(afterProcessing.Confirmed, '2026-12-01T10:05:00.000Z');
  assert.equal(afterProcessing.Processing, '2026-12-01T14:30:00.000Z');

  const afterShipped = Logic.buildOrderStatusHistory(
    { ...baseOrder, status: 'Processing', statusHistory: afterProcessing },
    'Shipped',
    '2026-12-02T09:00:00.000Z'
  );
  assert.equal(afterShipped.Shipped, '2026-12-02T09:00:00.000Z');

  const afterCpd = Logic.buildOrderStatusHistory(
    { ...baseOrder, status: 'Shipped', statusHistory: afterShipped },
    'Reached CPD Center',
    '2026-12-02T19:45:00.000Z'
  );
  assert.equal(afterCpd['Reached CPD Center'], '2026-12-02T19:45:00.000Z');

  // Legacy Delivered order without explicit Reached CPD Center should interpolate chronologically between Shipped and Out for Delivery
  const legacyWithShippedAndOut = Logic.ensureOrderStatusHistory({
    id: 'NZ-LEGACY-CPD',
    status: 'Delivered',
    createdAt: '2026-10-18T11:20:00.000Z',
    statusHistory: {
      Pending: '2026-10-18T11:20:00.000Z',
      Confirmed: '2026-10-18T11:45:00.000Z',
      Processing: '2026-10-18T16:10:00.000Z',
      Shipped: '2026-10-19T10:30:00.000Z',
      'Out for Delivery': '2026-10-21T08:15:00.000Z',
      Delivered: '2026-10-21T14:40:00.000Z'
    }
  });
  assert.ok(legacyWithShippedAndOut['Reached CPD Center']);
  const shippedMs = new Date(legacyWithShippedAndOut.Shipped).getTime();
  const cpdMs = new Date(legacyWithShippedAndOut['Reached CPD Center']).getTime();
  const outMs = new Date(legacyWithShippedAndOut['Out for Delivery']).getTime();
  assert.ok(cpdMs > shippedMs && cpdMs < outMs, 'CPD timestamp must fall chronologically between Shipped and Out for Delivery');

  const legacyBackfill = Logic.ensureOrderStatusHistory({
    id: 'NZ-LEGACY',
    status: 'Delivered',
    createdAt: '2026-11-10T08:00:00.000Z'
  });
  assert.ok(legacyBackfill.Pending);
  assert.ok(legacyBackfill.Confirmed);
  assert.ok(legacyBackfill.Processing);
  assert.ok(legacyBackfill.Shipped);
  assert.ok(legacyBackfill['Reached CPD Center']);
  assert.ok(legacyBackfill['Out for Delivery']);
  assert.ok(legacyBackfill.Delivered);
});

test('product quality grades and getProductQualityProfile classify all 5 tiers and category purity guarantees', () => {
  const gradedProducts = [
    { id: 'Q1', name: 'Essential Mist', brand: 'NAYZORA', category: 'Skincare', price: 599, status: 'Active', stock: 12 },
    { id: 'Q2', name: 'Botanical Cream', brand: 'NAYZORA', category: 'Skincare', price: 999, status: 'Active', stock: 12 },
    { id: 'Q3', name: 'Clinical Ampoule', brand: 'NAYZORA', category: 'Skincare', price: 1599, status: 'Active', stock: 12 },
    { id: 'Q4', name: 'Atelier Extrait', brand: 'NAYZORA', category: 'Fragrance', price: 2499, status: 'Active', stock: 5 },
    { id: 'Q5', name: 'Custom Tier Balm', brand: 'NAYZORA', category: 'Bath & Body', price: 650, qualityGrade: 'Couture Atelier', status: 'Active', stock: 9 },
    { id: 'Q6', name: 'Oud Grand Reserve', brand: 'NAYZORA', category: 'Fragrance', price: 3299, qualityGrade: 'Grand Reserve', status: 'Active', stock: 10 }
  ];

  assert.equal(Logic.getProductQualityGrade(gradedProducts[0]), 'Daily Essential');
  assert.equal(Logic.getProductQualityGrade(gradedProducts[1]), 'Botanical Reserve');
  assert.equal(Logic.getProductQualityGrade(gradedProducts[2]), 'Clinical Pro');
  assert.equal(Logic.getProductQualityGrade(gradedProducts[3]), 'Couture Atelier');
  assert.equal(Logic.getProductQualityGrade(gradedProducts[4]), 'Couture Atelier');
  assert.equal(Logic.getProductQualityGrade(gradedProducts[5]), 'Grand Reserve');

  const grandProfile = Logic.getProductQualityProfile(gradedProducts[5]);
  assert.equal(grandProfile.grade, 'Grand Reserve');
  assert.equal(grandProfile.tierRank, 5);
  assert.equal(grandProfile.standardCode, 'Grand Cru Pure Lab');
  assert.ok(grandProfile.checks.some((c: string) => c.includes('IFRA')));

  const hairProfile = Logic.getProductQualityProfile({ category: 'Haircare', qualityGrade: 'Clinical Pro' });
  assert.equal(hairProfile.tierRank, 3);
  assert.ok(hairProfile.checks.some((c: string) => c.includes('sulfates')));

  const coutureOnly = Logic.filterAndSortProducts(gradedProducts, { quality: 'Couture Atelier' });
  assert.equal(coutureOnly.length, 2);
  assert.deepEqual(coutureOnly.map((p: { id: string }) => p.id).sort(), ['Q4', 'Q5']);

  const grandOnly = Logic.filterAndSortProducts(gradedProducts, { quality: 'Grand Reserve' });
  assert.equal(grandOnly.length, 1);
  assert.equal(grandOnly[0].id, 'Q6');

  const searchByStandard = Logic.filterAndSortProducts(gradedProducts, { search: 'Grand Cru Pure Lab' });
  assert.equal(searchByStandard.length, 1);
  assert.equal(searchByStandard[0].id, 'Q6');
});

test('centralized Quick View store manages open/closed state, quantity clamping, gallery index, and subscribers', () => {
  const store = Logic.createQuickViewStore();
  assert.deepEqual(store.getState(), {
    isOpen: false,
    productId: null,
    quantity: 1,
    activeImageIndex: 0
  });

  const events: Array<{ isOpen: boolean; productId: string | null; quantity: number; activeImageIndex: number }> = [];
  const unsubscribe = store.subscribe((next: { isOpen: boolean; productId: string | null; quantity: number; activeImageIndex: number }) => {
    events.push(next);
  });

  store.open('NZP-291');
  assert.equal(store.getState().isOpen, true);
  assert.equal(store.getState().productId, 'NZP-291');
  assert.equal(store.getState().quantity, 1);
  assert.equal(events.length, 1);

  store.setQuantity(3, 5);
  assert.equal(store.getState().quantity, 3);
  store.setQuantity(99, 5);
  assert.equal(store.getState().quantity, 5);
  store.setQuantity(0, 5);
  assert.equal(store.getState().quantity, 1);

  store.setActiveImage(1);
  assert.equal(store.getState().activeImageIndex, 1);

  store.close();
  assert.equal(store.getState().isOpen, false);
  assert.equal(store.getState().productId, null);
  assert.equal(store.getState().quantity, 1);
  assert.equal(store.getState().activeImageIndex, 0);

  const countBeforeUnsub = events.length;
  unsubscribe();
  store.open('WB-001');
  assert.equal(store.getState().isOpen, true);
  assert.equal(store.getState().productId, 'WB-001');
  assert.equal(events.length, countBeforeUnsub, 'Unsubscribed listener must not receive further updates');
});

test('ensureDistinctProductColors assigns unique color names and hex values when a product appears 2+ times', () => {
  const duplicates = [
    { id: 'D1', productGroup: 'Complete Makeup Kit', name: 'Kit A', colorName: 'Blush Ivory', colorHex: '#E8B7C2' },
    { id: 'D2', productGroup: 'Complete Makeup Kit', name: 'Kit B', colorName: 'Blush Ivory', colorHex: '#E8B7C2' },
    { id: 'D3', productGroup: 'Complete Makeup Kit', name: 'Kit C' },
    { id: 'S1', productGroup: 'Single Item', name: 'Unique Item', colorName: 'Rose Gold', colorHex: '#D6A49B' }
  ];

  Logic.ensureDistinctProductColors(duplicates);

  const kitColors = duplicates.slice(0, 3).map((d) => `${d.colorName}|${d.colorHex}`);
  assert.equal(new Set(kitColors).size, 3, 'All 3 instances of the same product group must have distinct colors');
  assert.equal(duplicates[3].colorName, 'Rose Gold', 'Single-instance items keep their color untouched');
});

test('estimateOrderDelivery computes realistic ETAs and progress across order lifecycle stages', () => {
  const nowIso = '2026-12-05T10:00:00.000Z';

  const processingEta = Logic.estimateOrderDelivery(
    { id: 'O-1', status: 'Processing', createdAt: '2026-12-03T10:00:00.000Z' },
    nowIso
  );
  assert.equal(processingEta.isDelivered, false);
  assert.equal(processingEta.isCancelled, false);
  assert.equal(processingEta.daysRemaining, 4);
  assert.equal(processingEta.windowText, '3–4 business days');
  assert.ok(processingEta.progressPercent > 20 && processingEta.progressPercent < 60);

  const cpdEta = Logic.estimateOrderDelivery(
    { id: 'O-2', status: 'Reached CPD Center', createdAt: '2026-12-02T10:00:00.000Z' },
    nowIso
  );
  assert.equal(cpdEta.daysRemaining, 2);
  assert.equal(cpdEta.windowText, '1–2 business days');

  const outEta = Logic.estimateOrderDelivery(
    { id: 'O-3', status: 'Out for Delivery', createdAt: '2026-12-01T10:00:00.000Z' },
    nowIso
  );
  assert.equal(outEta.daysRemaining, 0);
  assert.equal(outEta.windowText, 'Arriving today by 8:00 PM');

  const deliveredEta = Logic.estimateOrderDelivery(
    {
      id: 'O-4',
      status: 'Delivered',
      createdAt: '2026-11-20T10:00:00.000Z',
      statusHistory: { Delivered: '2026-11-23T14:30:00.000Z' }
    },
    nowIso
  );
  assert.equal(deliveredEta.isDelivered, true);
  assert.equal(deliveredEta.progressPercent, 100);
  assert.equal(deliveredEta.estimatedDate, '2026-11-23T14:30:00.000Z');

  const cancelledEta = Logic.estimateOrderDelivery(
    {
      id: 'O-5',
      status: 'Cancelled',
      createdAt: '2026-11-20T10:00:00.000Z',
      statusHistory: { Cancelled: '2026-11-20T12:00:00.000Z' }
    },
    nowIso
  );
  assert.equal(cancelledEta.isCancelled, true);
  assert.equal(cancelledEta.progressPercent, 0);
});

test('lookupOrderByIdAndEmail validates inputs and securely matches Order ID + Email case-insensitively', () => {
  const sampleOrders = [
    {
      id: 'NZ-ORD-8524',
      status: 'Processing',
      createdAt: '2026-11-28T10:15:00.000Z',
      customer: { name: 'Ananya Sharma', email: 'ananya@example.com', city: 'Mumbai', state: 'Maharashtra', pin: '400050' },
      items: [{ productId: 'NZP-208', name: 'Palette', price: 1899, quantity: 1, lineTotal: 1899 }],
      total: 1899
    }
  ];

  assert.equal(Logic.lookupOrderByIdAndEmail('', 'ananya@example.com', sampleOrders).code, 'MISSING_ORDER_ID');
  assert.equal(Logic.lookupOrderByIdAndEmail('NZ-ORD-8524', '', sampleOrders).code, 'MISSING_EMAIL');
  assert.equal(Logic.lookupOrderByIdAndEmail('NZ-ORD-8524', 'not-an-email', sampleOrders).code, 'INVALID_EMAIL');
  assert.equal(Logic.lookupOrderByIdAndEmail('NZ-ORD-8524', 'wrong@example.com', sampleOrders).code, 'NOT_FOUND');
  assert.equal(Logic.lookupOrderByIdAndEmail('NZ-ORD-9999', 'ananya@example.com', sampleOrders).code, 'NOT_FOUND');

  const found = Logic.lookupOrderByIdAndEmail('  nz-ord-8524 ', ' ANANYA@EXAMPLE.COM ', sampleOrders, '2026-12-05T10:00:00.000Z');
  assert.equal(found.ok, true);
  assert.equal(found.order.id, 'NZ-ORD-8524');
  assert.equal(found.estimatedDelivery.status, 'Processing');
  assert.equal(found.currentStageIndex, 2);
  assert.equal(found.stages.length, 7);
});

test('getDeliveryProcessGuide returns shipping tier, deterministic 3-5 day ETA window, and 5-step delivery roadmap', () => {
  const nowIso = '2026-12-05T10:00:00.000Z';
  const settings = { shippingCharge: 50, freeShippingThreshold: 999 };

  const paidGuide = Logic.getDeliveryProcessGuide(749, settings, nowIso);
  assert.equal(paidGuide.isFreeShipping, false);
  assert.equal(paidGuide.shippingCost, 50);
  assert.equal(paidGuide.remainingForFree, 251);
  assert.equal(paidGuide.estimatedWindowLabel, '3–5 business days');
  assert.equal(paidGuide.estimatedStartIso, '2026-12-08T10:00:00.000Z');
  assert.equal(paidGuide.estimatedEndIso, '2026-12-10T10:00:00.000Z');
  assert.equal(paidGuide.steps.length, 5);
  assert.equal(paidGuide.steps[0].step, '01');
  assert.equal(paidGuide.steps[4].step, '05');

  const freeGuide = Logic.getDeliveryProcessGuide(1450, settings, nowIso);
  assert.equal(freeGuide.isFreeShipping, true);
  assert.equal(freeGuide.shippingCost, 0);
  assert.equal(freeGuide.remainingForFree, 0);
  assert.ok(freeGuide.shippingTierLabel.includes('Complimentary'));
});

test('calculateCartTotals preserves product category and distinct color edition metadata', () => {
  const coloredCatalog = [
    { id: 'C1', name: 'Matte Lip Kit', brand: 'NAYZORA Color', category: 'Makeup', size: '3 pcs', colorName: 'Rose Berry', colorHex: '#DE5D83', price: 1199, stock: 12, image: 'src/assets/images/lip.jpg' }
  ];
  const totals = Logic.calculateCartTotals([{ productId: 'C1', quantity: 2 }], coloredCatalog, null, { shippingCharge: 50, freeShippingThreshold: 999 });
  assert.equal(totals.items.length, 1);
  assert.equal(totals.items[0].category, 'Makeup');
  assert.equal(totals.items[0].colorName, 'Rose Berry');
  assert.equal(totals.items[0].colorHex, '#DE5D83');
  assert.equal(totals.items[0].lineTotal, 2398);
});

test('parseIngredientList splits comma/semicolon lists while preserving parenthetical notes and deduplicating', () => {
  const parsed = Logic.parseIngredientList(
    'Vitamin C (10%, L-Ascorbic Acid), Hyaluronic Acid, Kashmiri Saffron Extract; Niacinamide (5%), Hyaluronic Acid.'
  );
  assert.deepEqual(parsed, [
    'Vitamin C (10%, L-Ascorbic Acid)',
    'Hyaluronic Acid',
    'Kashmiri Saffron Extract',
    'Niacinamide (5%)'
  ]);
  assert.deepEqual(Logic.parseIngredientList(''), []);
  assert.deepEqual(Logic.parseIngredientList(['Rosehip Oil', ' Squalane ']), ['Rosehip Oil', 'Squalane']);
});

test('getShowcaseChapterForTime maps playback timestamps to product chapters and showcase MP4 exists', async () => {
  const fs = await import('node:fs');
  const path = await import('node:path');
  assert.equal(Logic.getShowcaseChapterForTime(0.5).key, 'intro');
  assert.equal(Logic.getShowcaseChapterForTime(5.0).key, 'skincare');
  assert.equal(Logic.getShowcaseChapterForTime(18.0).key, 'gifts');
  assert.equal(Logic.getShowcaseChapterForTime(30.0).key, 'makeup');
  assert.equal(Logic.getShowcaseChapterForTime(42.0).key, 'tools');
  assert.equal(Logic.getShowcaseChapterForTime(50.0).key, 'rituals');
  assert.equal(Logic.getShowcaseChapterForTime(63.0).key, 'outro');

  const mp4Path = path.resolve(process.cwd(), 'src/assets/videos/nayzora-collection-showcase.mp4');
  const webmPath = path.resolve(process.cwd(), 'src/assets/videos/nayzora-collection-showcase.webm');
  assert.ok(fs.existsSync(mp4Path), 'All-products showcase MP4 must exist on disk');
  assert.ok(fs.statSync(mp4Path).size > 500_000, 'Showcase MP4 must be a real high-quality video file');
  assert.ok(fs.existsSync(webmPath), 'All-products showcase WebM must exist on disk for VS Code / Electron playback');
  assert.ok(fs.statSync(webmPath).size > 500_000, 'Showcase WebM must be a real high-quality video file');
});

test('validateNewProductInput rejects missing name/category or invalid price/stock and accepts valid input', () => {
  assert.equal(Logic.validateNewProductInput({ name: 'A', category: 'Skincare', price: 999, stock: 10 }).ok, false);
  assert.equal(Logic.validateNewProductInput({ name: 'Saffron Cream', category: '', price: 999, stock: 10 }).ok, false);
  assert.equal(Logic.validateNewProductInput({ name: 'Saffron Cream', category: 'Skincare', price: 0, stock: 10 }).ok, false);
  assert.equal(Logic.validateNewProductInput({ name: 'Saffron Cream', category: 'Skincare', price: 999, originalPrice: -5, stock: 10 }).ok, false);
  assert.equal(Logic.validateNewProductInput({ name: 'Saffron Cream', category: 'Skincare', price: 999, stock: -1 }).ok, false);

  const valid = Logic.validateNewProductInput({
    name: 'Royal Rose & Saffron Night Cream',
    category: 'Skincare',
    wbCategory: 'Creams & Facials',
    price: 1299,
    originalPrice: 1599,
    stock: 25
  });
  assert.equal(valid.ok, true);
});

test('buildNewProductRecord normalizes fields, parses benefits, maps Creams & Facials keywords, and generates deterministic SKU/ID', () => {
  const record = Logic.buildNewProductRecord(
    {
      name: 'Kashmiri Saffron Bridal Facial Kit',
      brand: 'NAYZORA Atelier',
      wbCategory: 'Creams & Facials',
      category: 'Skincare',
      subcategory: 'Facial Kits & Sets',
      price: 1899,
      originalPrice: 1499,
      stock: 18,
      size: '5-Step Set',
      qualityGrade: 'Couture Atelier',
      image: 'src/assets/images/skincare_white_4piece_1796530072036.jpg',
      benefits: 'Brightens complexion\nDeep barrier hydration\n\nIncludes rose mist',
      featured: true,
      bestSeller: false,
      newArrival: true,
      createdAt: '2026-12-16'
    },
    () => 'NZP-9001'
  );

  assert.equal(record.id, 'NZP-9001');
  assert.equal(record.sku, 'NZ-SK-9001');
  assert.equal(record.wbCategory, 'Creams & Facials');
  assert.equal(record.category, 'Skincare');
  assert.equal(record.subcategory, 'Facial Kits & Sets');
  assert.equal(record.originalPrice, 1899);
  assert.equal(record.qualityGrade, 'Couture Atelier');
  assert.deepEqual(record.benefits, [
    'Brightens complexion',
    'Deep barrier hydration',
    'Includes rose mist'
  ]);
  assert.equal(record.featured, true);
  assert.equal(record.newArrival, true);
  assert.equal(record.userAdded, true);
  assert.ok(record.keywords.includes('creams & facials'));
  assert.ok(record.keywords.includes('cream & fascias'));
  assert.equal(Logic.WB_CATEGORY_STOREFRONT_MAP['Creams & Facials'], 'Skincare');
  assert.ok(Logic.SUBCATEGORY_SUGGESTIONS_BY_WB_CATEGORY['Creams & Facials'].includes('Facial Kits & Sets'));
});

test('toggleCompareId toggles IDs, prevents duplicates, and enforces 4-item maximum', () => {
  assert.equal(Logic.MAX_COMPARE_ITEMS, 4);
  let state = Logic.toggleCompareId([], 'A');
  assert.equal(state.added, true);
  assert.deepEqual(state.ids, ['A']);

  state = Logic.toggleCompareId(state.ids, 'B');
  state = Logic.toggleCompareId(state.ids, 'C');
  state = Logic.toggleCompareId(state.ids, 'D');
  assert.deepEqual(state.ids, ['A', 'B', 'C', 'D']);

  const capped = Logic.toggleCompareId(state.ids, 'E');
  assert.equal(capped.limitReached, true);
  assert.equal(capped.added, false);
  assert.deepEqual(capped.ids, ['A', 'B', 'C', 'D']);

  const removed = Logic.toggleCompareId(capped.ids, 'B');
  assert.equal(removed.removed, true);
  assert.deepEqual(removed.ids, ['A', 'C', 'D']);

  const ignored = Logic.toggleCompareId(removed.ids, '');
  assert.equal(ignored.added, false);
  assert.equal(ignored.removed, false);
  assert.deepEqual(ignored.ids, ['A', 'C', 'D']);
});

test('buildProductComparisonMatrix matches shared ingredients, price spread, benefits, and tied winners', () => {
  assert.equal(Logic.normalizeIngredientKey('Niacinamide (5%)'), 'niacinamide');
  assert.equal(Logic.normalizeIngredientKey('Niacinamide 10%'), 'niacinamide');
  assert.equal(Logic.normalizeIngredientKey('Hyaluronic Acid'), 'hyaluronic acid');

  const matrix = Logic.buildProductComparisonMatrix([
    {
      id: 'CMP-1',
      name: 'Glow Serum',
      brand: 'NAYZORA Atelier',
      category: 'Skincare',
      price: 999,
      originalPrice: 1299,
      rating: 4.7,
      reviewCount: 42,
      size: '30 ml',
      stock: 15,
      qualityGrade: 'Clinical Pro',
      ingredients: 'Niacinamide (5%), Hyaluronic Acid, Saffron Extract',
      benefits: ['Brightens skin tone', 'Deeply hydrates']
    },
    {
      id: 'CMP-2',
      name: 'Grand Reserve Elixir A',
      brand: 'NAYZORA Atelier',
      category: 'Skincare',
      price: 2199,
      originalPrice: 2499,
      rating: 5.0,
      reviewCount: 88,
      size: '50 ml',
      stock: 6,
      qualityGrade: 'Grand Reserve',
      ingredients: 'Niacinamide 10%, Hyaluronic Acid, Bakuchiol',
      benefits: ['Firms visibly', 'Triple-purified botanical actives']
    },
    {
      id: 'CMP-3',
      name: 'Grand Reserve Elixir B',
      brand: 'NAYZORA Atelier',
      category: 'Skincare',
      price: 2399,
      originalPrice: 2799,
      rating: 5.0,
      reviewCount: 64,
      size: '50 ml',
      stock: 18,
      qualityGrade: 'Grand Reserve',
      ingredients: 'Hyaluronic Acid, Ceramide NP',
      benefits: ['Restores barrier']
    }
  ]);

  assert.equal(matrix.count, 3);
  assert.equal(matrix.priceSpread.min, 999);
  assert.equal(matrix.priceSpread.max, 2399);
  assert.equal(matrix.priceSpread.diff, 1400);
  assert.equal(matrix.highlights.lowestPriceId, 'CMP-1');
  assert.deepEqual(matrix.highlights.highestRatedIds, ['CMP-2', 'CMP-3']);
  assert.deepEqual(matrix.highlights.topQualityIds, ['CMP-2', 'CMP-3']);
  assert.equal(matrix.highlights.hasPriceDiff, true);
  assert.equal(matrix.highlights.hasSizeDiff, true);
  assert.equal(matrix.highlights.hasCategoryDiff, false);

  const sharedKeys = matrix.sharedIngredients.map((r: { key: string }) => r.key).sort();
  assert.deepEqual(sharedKeys, ['hyaluronic acid', 'niacinamide']);
  assert.equal(matrix.items[0].benefits.length, 2);
  assert.equal(matrix.items[1].stockStatus, 'Low Stock');
});

test('computeHeroParallaxOffsets computes clamped multi-plane parallax transforms and subtle opacity fade', () => {
  const top = Logic.computeHeroParallaxOffsets(0, 700);
  assert.equal(top.progress, 0);
  assert.equal(top.filmY, 0);
  assert.equal(top.videoY, 0);
  assert.equal(top.videoScale, 1);
  assert.equal(top.trustY, 0);
  assert.equal(top.filmOpacity, 1);

  const negative = Logic.computeHeroParallaxOffsets(-120, 700);
  assert.deepEqual(negative, top);

  const mid = Logic.computeHeroParallaxOffsets(350, 700);
  assert.equal(mid.progress, 0.5);
  assert.ok(mid.filmY > 0 && mid.videoY < 0, 'Film frame and inner video should move in opposing parallax depth');
  assert.ok(mid.videoScale > 1 && mid.videoScale <= 1.08);
  assert.ok(mid.trustY > 0 && mid.chipsY > 0);
  assert.ok(mid.heroImgY > mid.filmY, 'Hero editorial image should travel deeper than foreground film card');
  assert.equal(mid.filmOpacity, 1, 'Film should stay fully opaque through mid-hero scroll');

  const past = Logic.computeHeroParallaxOffsets(1600, 700);
  assert.equal(past.progress, 1);
  assert.equal(past.videoScale, 1.08);
  assert.equal(past.heroImgScale, 1.11);
  assert.ok(Math.abs(past.videoY) <= 6, 'Inner video parallax must stay inside its scale bleed margin');
  assert.ok(past.filmY + past.chipsY <= 20, 'Combined film and chips shift must stay clear of hero action buttons');
  assert.ok(past.filmOpacity >= 0.75 && past.filmOpacity < 1);
});

test('resolveHeroFilmAction selects retry, fallback reel, play button, play, or wait deterministically', () => {
  assert.equal(
    Logic.resolveHeroFilmAction({ readyState: 4, networkState: 1, hasError: false, paused: false, autoplayBlocked: false, timedOut: false, triedAllSources: false }),
    'play'
  );
  assert.equal(
    Logic.resolveHeroFilmAction({ readyState: 4, networkState: 1, hasError: false, paused: true, autoplayBlocked: true, timedOut: false, triedAllSources: false }),
    'show-play-button'
  );
  assert.equal(
    Logic.resolveHeroFilmAction({ readyState: 0, networkState: 3, hasError: false, paused: true, autoplayBlocked: false, timedOut: false, triedAllSources: false }),
    'retry-alt-source'
  );
  assert.equal(
    Logic.resolveHeroFilmAction({ readyState: 0, networkState: 3, hasError: true, paused: true, autoplayBlocked: false, timedOut: false, triedAllSources: true }),
    'fallback-reel'
  );
  assert.equal(
    Logic.resolveHeroFilmAction({ readyState: 0, networkState: 2, hasError: false, paused: true, autoplayBlocked: false, timedOut: true, triedAllSources: false }),
    'retry-alt-source'
  );
  assert.equal(
    Logic.resolveHeroFilmAction({ readyState: 1, networkState: 2, hasError: false, paused: true, autoplayBlocked: false, timedOut: true, triedAllSources: true }),
    'fallback-reel'
  );
  assert.equal(
    Logic.resolveHeroFilmAction({ readyState: 0, networkState: 2, hasError: false, paused: true, autoplayBlocked: false, timedOut: false, triedAllSources: false }),
    'wait'
  );
});

