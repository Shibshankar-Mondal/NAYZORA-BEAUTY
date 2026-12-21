import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const WB = require('../js/womens-beauty-data.js');
const Logic = require('../js/core-logic.js');

test('girls & women beauty catalog provides 120 original unique products across all 11 categories including Creams & Facials and Women Perfumes', () => {
  assert.equal(WB.PRODUCTS.length, 120);
  assert.equal(WB.CATEGORIES.length, 11);
  assert.ok(WB.CATEGORIES.includes('Creams & Facials'));
  assert.ok(WB.CATEGORIES.includes('Fragrances'));

  const ids = new Set(WB.PRODUCTS.map((p: { id: string }) => p.id));
  const names = new Set(WB.PRODUCTS.map((p: { name: string }) => p.name));
  assert.equal(ids.size, 120);
  assert.equal(names.size, 120);

  for (const cat of WB.CATEGORIES) {
    const inCat = WB.PRODUCTS.filter((p: { wbCategory: string }) => p.wbCategory === cat);
    assert.ok(inCat.length >= 8, `Expected at least 8 products in ${cat}, got ${inCat.length}`);
  }

  const creamsFacials = WB.PRODUCTS.filter((p: { wbCategory: string }) => p.wbCategory === 'Creams & Facials');
  assert.equal(creamsFacials.length, 14);
  const subcats = WB.getSubcategories(WB.PRODUCTS, 'Creams & Facials');
  assert.ok(subcats.length >= 8, `Expected at least 8 distinct sub-categories in Creams & Facials, got ${subcats.length}`);

  const fragrances = WB.PRODUCTS.filter((p: { wbCategory: string }) => p.wbCategory === 'Fragrances');
  assert.equal(fragrances.length, 15);
  const fragranceSubcats = WB.getSubcategories(WB.PRODUCTS, 'Fragrances');
  assert.ok(fragranceSubcats.length >= 7, `Expected at least 7 distinct sub-categories in Fragrances, got ${fragranceSubcats.length}`);
});

test('all 120 products have valid pricing, discounts, studio images on disk, ratings, descriptions, and reviews', () => {
  for (const p of WB.PRODUCTS) {
    assert.ok(p.price > 0, `Invalid price for ${p.id}`);
    assert.ok(p.originalPrice >= p.price, `Original price below sale price for ${p.id}`);
    assert.ok(WB.getDiscountPercent(p.price, p.originalPrice) > 0, `Expected discount for ${p.id}`);
    assert.ok(p.image.startsWith('src/assets/images/') && p.image.endsWith('.jpg'), `Expected relative studio JPG for ${p.id}`);
    const diskPath = path.resolve(process.cwd(), p.image);
    assert.ok(fs.existsSync(diskPath), `Missing image file on disk for ${p.id}: ${diskPath}`);
    assert.ok(p.rating >= 4.5 && p.rating <= 5.0);
    assert.ok(Array.isArray(p.reviews) && p.reviews.length >= 2);
    assert.ok(p.description.length > 20);
  }

  const distinctImages = new Set(WB.PRODUCTS.map((p: { image: string }) => p.image));
  assert.ok(distinctImages.size >= 36, `Expected at least 36 distinct studio images across catalog, got ${distinctImages.size}`);

  const fragranceProducts = WB.PRODUCTS.filter((p: { wbCategory: string }) => p.wbCategory === 'Fragrances');
  const fragranceDistinct = new Set(fragranceProducts.map((p: { image: string }) => p.image));
  assert.ok(fragranceDistinct.size >= 8, `Expected at least 8 distinct Women Perfume studio images, got ${fragranceDistinct.size}`);

  const skincareProducts = WB.PRODUCTS.filter((p: { wbCategory: string }) => p.wbCategory === 'Skincare');
  const skincareDistinct = new Set(skincareProducts.map((p: { image: string }) => p.image));
  assert.ok(skincareDistinct.size >= 7, `Expected at least 7 distinct Skincare studio images (cleanser, serum, night cream, moisturizer, sunscreen, toner, mask), got ${skincareDistinct.size}`);

  const makeupCats = new Set(['Face & Makeup', 'Eye & Brow Makeup', 'Lip Products']);
  const makeupProducts = WB.PRODUCTS.filter((p: { wbCategory: string }) => makeupCats.has(p.wbCategory));
  const makeupDistinct = new Set(makeupProducts.map((p: { image: string }) => p.image));
  assert.ok(makeupDistinct.size >= 12, `Expected at least 12 distinct Makeup studio images across Face/Eye/Lip, got ${makeupDistinct.size}`);
});

test('category filtering, subcategory filtering, search, and all sort orders work accurately', () => {
  const nailOnly = WB.filterAndSortWomensProducts(WB.PRODUCTS, { category: 'Nail Care' });
  assert.equal(nailOnly.length, 8);
  assert.ok(nailOnly.every((p: { wbCategory: string }) => p.wbCategory === 'Nail Care'));

  const creamsOnly = WB.filterAndSortWomensProducts(WB.PRODUCTS, { category: 'Creams & Facials' });
  assert.equal(creamsOnly.length, 14);
  assert.ok(creamsOnly.every((p: { wbCategory: string }) => p.wbCategory === 'Creams & Facials'));

  const facialKitsOnly = WB.filterAndSortWomensProducts(WB.PRODUCTS, {
    category: 'Creams & Facials',
    subcategory: 'Facial Kits & Sets'
  });
  assert.equal(facialKitsOnly.length, 3);
  assert.ok(facialKitsOnly.every((p: { subcategory: string }) => p.subcategory === 'Facial Kits & Sets'));

  const womenPerfumeSearch = WB.filterAndSortWomensProducts(WB.PRODUCTS, { search: 'perfume women' });
  assert.equal(womenPerfumeSearch.length, 15);
  assert.ok(womenPerfumeSearch.every((p: { wbCategory: string }) => p.wbCategory === 'Fragrances'));

  const giftSetsOnly = WB.filterAndSortWomensProducts(WB.PRODUCTS, {
    category: 'Fragrances',
    subcategory: "Women's Perfume Gift Sets"
  });
  assert.equal(giftSetsOnly.length, 2);

  const fasciasSearch = WB.filterAndSortWomensProducts(WB.PRODUCTS, { search: 'fascias' });
  assert.equal(fasciasSearch.length, 14);

  const girlsSearch = WB.filterAndSortWomensProducts(WB.PRODUCTS, { search: 'girls' });
  assert.ok(girlsSearch.length >= 6);

  const guaShaSearch = WB.filterAndSortWomensProducts(WB.PRODUCTS, { search: 'gua sha' });
  assert.ok(guaShaSearch.length >= 1);
  assert.ok(guaShaSearch.some((p: { subcategory: string }) => p.subcategory === 'Gua Sha'));

  const priceAsc = WB.filterAndSortWomensProducts(WB.PRODUCTS, { sort: 'price-asc' });
  assert.ok(priceAsc[0].price <= priceAsc[priceAsc.length - 1].price);

  const priceDesc = WB.filterAndSortWomensProducts(WB.PRODUCTS, { sort: 'price-desc' });
  assert.ok(priceDesc[0].price >= priceDesc[priceDesc.length - 1].price);

  const byRating = WB.filterAndSortWomensProducts(WB.PRODUCTS, { sort: 'rating' });
  assert.ok(byRating[0].rating >= byRating[byRating.length - 1].rating);

  const byNewest = WB.filterAndSortWomensProducts(WB.PRODUCTS, { sort: 'newest' });
  assert.ok(byNewest[0].createdAt >= byNewest[byNewest.length - 1].createdAt);

  const grandReserveWb = WB.filterAndSortWomensProducts(WB.PRODUCTS, { quality: 'Grand Reserve' });
  assert.ok(grandReserveWb.length >= 9, `Expected at least 9 Grand Reserve products in Girls & Women catalog, got ${grandReserveWb.length}`);
  assert.ok(grandReserveWb.every((p: { qualityGrade: string }) => p.qualityGrade === 'Grand Reserve'));
});

test('all storefront HTML and JS image references use relative paths and exist on disk', () => {
  const rootDir = process.cwd();
  const filesToScan: string[] = [];

  for (const entry of fs.readdirSync(rootDir)) {
    if (entry.endsWith('.html')) filesToScan.push(path.join(rootDir, entry));
  }
  const walkJs = (dir: string) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walkJs(full);
      else if (entry.name.endsWith('.js')) filesToScan.push(full);
    }
  };
  walkJs(path.join(rootDir, 'js'));

  const badLeadingSlash: string[] = [];
  const missingFiles: string[] = [];

  for (const filePath of filesToScan) {
    const text = fs.readFileSync(filePath, 'utf8');
    if (text.includes('/src/assets/images/')) {
      badLeadingSlash.push(path.relative(rootDir, filePath));
    }
    const matches = [
      ...(text.match(/src\/assets\/images\/[a-zA-Z0-9_.-]+\.(?:jpg|jpeg|png|webp|svg)/g) || []),
      ...(text.match(/assets\/images\/winter-products\/[a-zA-Z0-9_.-]+\.(?:jpg|jpeg|png|webp|svg)/g) || [])
    ];
    for (const rel of matches) {
      if (!fs.existsSync(path.join(rootDir, rel))) {
        missingFiles.push(`${path.relative(rootDir, filePath)} -> ${rel}`);
      }
    }
  }

  assert.deepEqual(badLeadingSlash, [], `Found root-relative /src/assets/images/ paths in: ${badLeadingSlash.join(', ')}`);
  assert.deepEqual(missingFiles, [], `Found missing studio image files: ${missingFiles.join(', ')}`);
});

test('storefront catalog in storage.js serves 50 unique product images, upgrades quality tiers, prunes deprecated clones, and upgrades stale localStorage records', () => {
  const storageCode = fs.readFileSync(path.join(process.cwd(), 'js/storage.js'), 'utf8');
  const store: Record<string, string> = {
    nayzora_products: JSON.stringify([
      {
        id: 'NZP-619',
        name: 'HD Translucent Banana Loose Setting Powder — Golden Banana',
        category: 'Makeup',
        subcategory: 'Setting Powder',
        price: 799,
        rating: 4.9,
        reviewCount: 147,
        bestSeller: true,
        newArrival: true,
        image: 'src/assets/images/makeup_banana_compact_1796530070950.jpg',
        createdAt: '2026-12-05'
      },
      {
        id: 'NZP-516',
        name: "Fleur de Peony & White Musk Women's Eau de Parfum",
        category: 'Fragrance',
        subcategory: "Women's Eau de Parfum",
        price: 2199,
        rating: 4.8,
        reviewCount: 47,
        bestSeller: true,
        newArrival: true,
        image: 'src/assets/images/women_rose_perfume_1797441827959.jpg',
        createdAt: '2026-12-12'
      },
      {
        id: 'NZP-602',
        name: 'Deprecated Duplicate Seeded Clone',
        category: 'Makeup',
        subcategory: 'Gift Set',
        price: 999,
        image: 'src/assets/images/makeup_heart_giftbox_1796530069091.jpg'
      },
      {
        id: 'NZP-999',
        name: 'Custom User Product',
        category: 'Skincare',
        subcategory: 'Serum',
        price: 1199,
        userAdded: true,
        image: 'src/assets/images/skincare_centella_ampoule_1797501688242.jpg'
      }
    ])
  };

  const sandbox = {
    window: null as unknown as Record<string, unknown>,
    NayzoraLogic: Logic,
    localStorage: {
      getItem: (k: string) => (Object.prototype.hasOwnProperty.call(store, k) ? store[k] : null),
      setItem: (k: string, v: string) => { store[k] = String(v); },
      removeItem: (k: string) => { delete store[k]; }
    },
    sessionStorage: {
      getItem: () => null,
      setItem: () => {},
      removeItem: () => {}
    }
  };
  sandbox.window = sandbox;
  vm.runInNewContext(storageCode, sandbox);

  const allProducts = JSON.parse(store.nayzora_products) as Array<{ id: string; image: string; category: string; qualityGrade?: string; featured?: boolean; bestSeller?: boolean; newArrival?: boolean; userAdded?: boolean; rating?: number; reviewCount?: number; createdAt?: string; price: number }>;
  assert.ok(!allProducts.some((p) => p.id === 'NZP-602'), 'Expected deprecated seeded clone NZP-602 to be pruned');
  assert.ok(allProducts.some((p) => p.id === 'NZP-999' && p.userAdded), 'Expected userAdded product to be preserved');

  const curatedProducts = allProducts.filter((p) => !p.userAdded);
  assert.equal(curatedProducts.length, 109, 'Expected 109 curated storefront products (58 core + 51 user-provided winter products)');

  const uniqueCuratedImages = new Set(curatedProducts.map((p) => p.image));
  assert.equal(uniqueCuratedImages.size, 109, 'Expected zero duplicate product images across all 109 curated storefront items');

  // Verify zero exact cross-catalog product name duplicates between storage.js and womens-beauty-data.js
  const storeNameSet = new Set(curatedProducts.map((p) => String((p as { name?: string }).name || '').trim().toLowerCase()));
  const crossDupes = WB.PRODUCTS.filter((wp: { name: string }) => storeNameSet.has(wp.name.trim().toLowerCase()));
  assert.equal(crossDupes.length, 0, `Expected zero cross-catalog duplicate product names, found: ${crossDupes.map((d: { name: string }) => d.name).join(', ')}`);

  const wbDistinctImages = new Set(WB.PRODUCTS.map((p: { image: string }) => p.image));
  assert.ok(wbDistinctImages.size >= 50, `Expected at least 50 distinct studio images in Girls & Women catalog, got ${wbDistinctImages.size}`);

  for (const winterId of ['NZP-701', 'NZP-706', 'NZP-718', 'NZP-719', 'NZP-726', 'NZP-727', 'NZP-734', 'NZP-735', 'NZP-746', 'NZP-747', 'NZP-751']) {
    const found = curatedProducts.find((p) => p.id === winterId);
    assert.ok(found, `Expected winter product ${winterId}`);
    assert.ok(found?.image.startsWith('assets/images/winter-products/'), `Expected cropped uploaded image preserved for ${winterId}, got ${found?.image}`);
  }

  for (const newId of ['NZP-195', 'NZP-196', 'NZP-197', 'NZP-297', 'NZP-298', 'NZP-299', 'NZP-304', 'NZP-305', 'NZP-306', 'NZP-402', 'NZP-403', 'NZP-517', 'NZP-518', 'NZP-519']) {
    const found = curatedProducts.find((p) => p.id === newId);
    assert.ok(found, `Expected newly added flagship product ${newId}`);
    assert.ok(
      found?.qualityGrade === 'Grand Reserve' || found?.qualityGrade === 'Clinical Pro' || found?.qualityGrade === 'Couture Atelier' || found?.qualityGrade === 'Botanical Reserve',
      `Expected upgraded quality tier for ${newId}`
    );
  }

  const grandReserveCurated = curatedProducts.filter((p) => p.qualityGrade === 'Grand Reserve');
  assert.ok(grandReserveCurated.length >= 12, `Expected at least 12 Grand Reserve flagship items across catalog, got ${grandReserveCurated.length}`);

  const upgradedPowder = curatedProducts.find((p) => p.id === 'NZP-619');
  const upgradedPeony = curatedProducts.find((p) => p.id === 'NZP-516');
  assert.equal(upgradedPowder?.image, 'src/assets/images/makeup_loose_powder_jar_1797498848858.jpg');
  assert.equal(upgradedPeony?.image, 'src/assets/images/perfume_peony_cristal_1797498846773.jpg');

  const topFrag = Logic.filterAndSortProducts(curatedProducts, { category: 'Fragrance', sort: 'popularity' });
  const topFragImages = new Set(topFrag.map((p: { image: string }) => p.image));
  assert.equal(topFrag.length, 11);
  assert.equal(topFragImages.size, 11, 'Expected all 11 fragrance.html items to have 11 distinct images');

  assert.equal(Logic.filterAndSortProducts(curatedProducts, { category: 'Haircare' }).length, 5);
  assert.equal(Logic.filterAndSortProducts(curatedProducts, { category: 'Bath & Body' }).length, 3);
  assert.equal(Logic.filterAndSortProducts(curatedProducts, { category: 'Skincare' }).length, 44);
  assert.equal(Logic.filterAndSortProducts(curatedProducts, { category: 'Makeup' }).length, 46);

  const wbPage1 = WB.filterAndSortWomensProducts(WB.PRODUCTS, { category: 'All', subcategory: 'All', sort: 'popularity' }).slice(0, 12);
  const wbPage1Images = new Set(wbPage1.map((p: { image: string }) => p.image));
  assert.equal(wbPage1Images.size, 12, 'Expected Girls & Women Page 1 (12 items) to have 12 distinct images');
});

