# Batch Price Lab | قیمت‌سنج دسته‌ای

A small, dependency-free Persian RTL calculator for costing a batch of products. All example values are fictional. Nothing is stored or sent by the app.

Open `index.html` in a browser. Enter unit cost, fixed batch cost, quantity, sales fee, and target margin. Use the sample button to restore the fictional example.

- Allocated unit cost = unit cost + fixed batch cost / quantity
- Break-even price = ceil(allocated cost / (1 − fee))
- Target price = ceil(allocated cost / (1 − fee − margin))
- Percentages are measured against the selling price. Taxes and other missing costs are not estimated.

## Tests

Run `node --test calculator.test.js` with Node.js 18 or newer. No packages to install.
