const test = require('node:test');
const assert = require('node:assert/strict');
const cartCore = require('../cart-core');

test('adds a product with quantity one without mutating the original cart', () => {
  const original = [];
  const updated = cartCore.addItem(original, { id: 1, name: 'Dog food', price: 100 });
  assert.deepEqual(updated, [{ id: 1, name: 'Dog food', price: 100, qty: 1 }]);
  assert.deepEqual(original, []);
});

test('adding an existing product increments its quantity', () => {
  const cart = [{ id: 1, name: 'Dog food', price: 100, qty: 1 }];
  assert.equal(cartCore.addItem(cart, { id: 1, name: 'Dog food', price: 100 })[0].qty, 2);
});

test('decreasing quantity to zero removes the item', () => {
  const cart = [{ id: 1, price: 100, qty: 1 }];
  assert.deepEqual(cartCore.changeQuantity(cart, 1, -1), []);
});

test('cart count sums item quantities', () => {
  assert.equal(cartCore.itemCount([{ qty: 2 }, { qty: 3 }]), 5);
});

test('subtotal and delivery totals are calculated consistently', () => {
  const cart = [{ price: 100, qty: 2 }, { price: 50, qty: 1 }];
  assert.equal(cartCore.subtotal(cart), 250);
  assert.deepEqual(cartCore.totals(cart), { subtotal: 250, delivery: 40, total: 290 });
});

test('empty cart has zero delivery fee', () => {
  assert.deepEqual(cartCore.totals([]), { subtotal: 0, delivery: 0, total: 0 });
});

test('clearing the cart returns an empty cart after order placement', () => {
  const cart = [{ id: 1, name: 'Dog food', price: 100, qty: 2 }];
  assert.deepEqual(cartCore.clearCart(cart), []);
});
