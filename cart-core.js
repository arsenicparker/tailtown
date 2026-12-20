/* Pure shopping-cart operations shared by the browser app and Node tests. */
(function exposeCartCore(root, factory) {
  const api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  if (root) root.TailTownCartCore = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function createCartCore() {
  'use strict';

  function addItem(cart, product) {
    if (!Array.isArray(cart)) throw new TypeError('cart must be an array');
    if (!product || !Number.isInteger(Number(product.id))) throw new TypeError('product.id must be an integer');
    const existing = cart.find((item) => item.id === product.id);
    if (existing) return cart.map((item) => item.id === product.id ? { ...item, qty: item.qty + 1 } : item);
    return [...cart, { ...product, qty: 1 }];
  }

  function changeQuantity(cart, id, delta) {
    if (!Array.isArray(cart)) throw new TypeError('cart must be an array');
    if (!Number.isInteger(delta) || delta === 0) throw new TypeError('delta must be a non-zero integer');
    return cart
      .map((item) => item.id === id ? { ...item, qty: item.qty + delta } : item)
      .filter((item) => item.qty > 0);
  }

  function clearCart(cart) {
    if (!Array.isArray(cart)) throw new TypeError('cart must be an array');
    return [];
  }

  function itemCount(cart) {
    return cart.reduce((total, item) => total + item.qty, 0);
  }

  function subtotal(cart) {
    return cart.reduce((total, item) => total + Number(item.price) * item.qty, 0);
  }

  function totals(cart, deliveryFee = 40) {
    const amount = subtotal(cart);
    const delivery = amount > 0 ? deliveryFee : 0;
    return { subtotal: amount, delivery, total: amount + delivery };
  }

  return { addItem, changeQuantity, clearCart, itemCount, subtotal, totals };
});
