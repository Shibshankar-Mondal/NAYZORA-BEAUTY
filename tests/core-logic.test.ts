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

test('product quality grades classify by explicit tier or price and filter accurately', () => {
  const gradedProducts = [
    { id: 'Q1', name: 'Essential Mist', brand: 'NAYZORA', category: 'Skincare', price: 599, status: 'Active', stock: 12 },
    { id: 'Q2', name: 'Botanical Cream', brand: 'NAYZORA', category: 'Skincare', price: 999, status: 'Active', stock: 12 },
    { id: 'Q3', name: 'Clinical Ampoule', brand: 'NAYZORA', category: 'Skincare', price: 1599, status: 'Active', stock: 12 },
    { id: 'Q4', name: 'Atelier Extrait', brand: 'NAYZORA', category: 'Fragrance', price: 2499, status: 'Active', stock: 5 },
    { id: 'Q5', name: 'Custom Tier Balm', brand: 'NAYZORA', category: 'Bath & Body', price: 650, qualityGrade: 'Couture Atelier', status: 'Active', stock: 9 }
  ];

  assert.equal(Logic.getProductQualityGrade(gradedProducts[0]), 'Daily Essential');
  assert.equal(Logic.getProductQualityGrade(gradedProducts[1]), 'Botanical Reserve');
  assert.equal(Logic.getProductQualityGrade(gradedProducts[2]), 'Clinical Pro');
  assert.equal(Logic.getProductQualityGrade(gradedProducts[3]), 'Couture Atelier');
  assert.equal(Logic.getProductQualityGrade(gradedProducts[4]), 'Couture Atelier');

  const coutureOnly = Logic.filterAndSortProducts(gradedProducts, { quality: 'Couture Atelier' });
  assert.equal(coutureOnly.length, 2);
  assert.deepEqual(coutureOnly.map((p: { id: string }) => p.id).sort(), ['Q4', 'Q5']);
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
