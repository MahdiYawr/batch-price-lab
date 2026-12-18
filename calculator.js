(function (root) {
  'use strict';
  function parse(value) {
    const s = String(value).trim().replace(/[۰-۹٠-٩]/g, c => String(c.charCodeAt(0) & 15)).replace(/٫/g, '.');
    if (!/^(?:\d+|\d{1,3}(?:[٬,]\d{3})+)(?:\.\d+)?$/.test(s)) return NaN;
    return Number(s.replace(/[٬,]/g, ''));
  }
  function calculate({unitCost, fixedCost, quantity, fee, margin}) {
    if (![unitCost,fixedCost,quantity,fee,margin].every(Number.isFinite) ||
        unitCost < 0 || fixedCost < 0 || !Number.isSafeInteger(quantity) || quantity < 1 ||
        fee < 0 || margin < 0 || fee + margin >= 100) throw new RangeError('invalid inputs');
    const cost = unitCost + fixedCost / quantity;
    if (cost <= 0) throw new RangeError('empty cost');
    const breakEven = Math.ceil(cost * 100 / (100 - fee));
    const price = Math.ceil(cost * 100 / (100 - fee - margin));
    const total = price * quantity;
    if (![breakEven, price, total].every(Number.isSafeInteger)) throw new RangeError('overflow');
    const profit = total * (1 - fee / 100) - (unitCost * quantity + fixedCost);
    return {cost, breakEven, price, total, profit};
  }
  if (typeof module !== 'undefined') module.exports = {parse, calculate};
  else root.BatchPrice = {parse, calculate};
})(globalThis);
