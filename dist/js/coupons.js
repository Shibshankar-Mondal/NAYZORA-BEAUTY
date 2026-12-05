/**
 * NAYZORA BEAUTY — Coupon Validation & Session Storage Manager
 */
(function (window) {
  'use strict';

  var Storage = window.NayzoraStorage;
  var Logic = window.NayzoraLogic;

  function getCoupons() {
    return Storage.getData(Storage.KEYS.COUPONS, []);
  }

  function getAppliedCoupon() {
    var code = Storage.getSessionData(Storage.KEYS.APPLIED_COUPON, null);
    if (!code) return null;
    var coupons = getCoupons();
    return coupons.find(function (c) { return c.code.toUpperCase() === String(code).toUpperCase(); }) || null;
  }

  function applyCouponCode(code, subtotal) {
    var coupons = getCoupons();
    var result = Logic.validateCoupon(code, subtotal, coupons);
    if (result.valid) {
      Storage.saveSessionData(Storage.KEYS.APPLIED_COUPON, result.coupon.code);
    }
    return result;
  }

  function clearAppliedCoupon() {
    Storage.removeSessionData(Storage.KEYS.APPLIED_COUPON);
  }

  window.NayzoraCoupons = {
    getCoupons: getCoupons,
    getAppliedCoupon: getAppliedCoupon,
    applyCouponCode: applyCouponCode,
    clearAppliedCoupon: clearAppliedCoupon
  };
})(window);
