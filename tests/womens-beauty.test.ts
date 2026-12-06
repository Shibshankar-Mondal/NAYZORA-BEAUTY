import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const WB = require('../js/womens-beauty-data.js');

test('women beauty catalog provides exactly 100 original unique products across all 10 requested categories', () => {
  assert.equal(WB.PRODUCTS.length, 100);
  assert.equal(WB.CATEGORIES.length, 10);

  const ids = new Set(WB.PRODUCTS.map((p: { id: string }) => p.id));
  const names = new Set(WB.PRODUCTS.map((p: { name: string }) => p.name));
  assert.equal(ids.size, 100);
  assert.equal(names.size, 100);

  for (const cat of WB.CATEGORIES) {
    const inCat = WB.PRODUCTS.filter((p: { wbCategory: string }) => p.wbCategory === cat);
    assert.ok(inCat.length >= 8, `Expected at least 8 products in ${cat}, got ${inCat.length}`);
  }
});

test('all 100 products have valid pricing, discounts, studio images on disk, ratings, descriptions, and reviews', () => {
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
  assert.ok(distinctImages.size >= 20, `Expected at least 20 distinct studio images across catalog, got ${distinctImages.size}`);

  const skincareProducts = WB.PRODUCTS.filter((p: { wbCategory: string }) => p.wbCategory === 'Skincare');
  const skincareDistinct = new Set(skincareProducts.map((p: { image: string }) => p.image));
  assert.ok(skincareDistinct.size >= 5, `Expected at least 5 distinct Skincare studio images (cleanser, serum, moisturizer, sunscreen, toner), got ${skincareDistinct.size}`);

  const makeupCats = new Set(['Face & Makeup', 'Eye & Brow Makeup', 'Lip Products']);
  const makeupProducts = WB.PRODUCTS.filter((p: { wbCategory: string }) => makeupCats.has(p.wbCategory));
  const makeupDistinct = new Set(makeupProducts.map((p: { image: string }) => p.image));
  assert.ok(makeupDistinct.size >= 8, `Expected at least 8 distinct Makeup studio images across Face/Eye/Lip, got ${makeupDistinct.size}`);
});

test('category filtering, search, and all sort orders work accurately', () => {
  const nailOnly = WB.filterAndSortWomensProducts(WB.PRODUCTS, { category: 'Nail Care' });
  assert.equal(nailOnly.length, 8);
  assert.ok(nailOnly.every((p: { wbCategory: string }) => p.wbCategory === 'Nail Care'));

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
    const matches = text.match(/src\/assets\/images\/[a-zA-Z0-9_.-]+\.(?:jpg|jpeg|png|webp|svg)/g) || [];
    for (const rel of matches) {
      if (!fs.existsSync(path.join(rootDir, rel))) {
        missingFiles.push(`${path.relative(rootDir, filePath)} -> ${rel}`);
      }
    }
  }

  assert.deepEqual(badLeadingSlash, [], `Found root-relative /src/assets/images/ paths in: ${badLeadingSlash.join(', ')}`);
  assert.deepEqual(missingFiles, [], `Found missing studio image files: ${missingFiles.join(', ')}`);
});
