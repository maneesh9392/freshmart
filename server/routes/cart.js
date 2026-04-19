const express = require('express');
const { authMiddleware } = require('../middleware/auth');
const cartStore = require('../models/cartStore');
const productStore = require('../models/productStore');

const router = express.Router();
router.use(authMiddleware);

// GET /api/cart — get enriched cart with product details
router.get('/', (req, res) => {
  const cart = cartStore.getCart(req.userId);
  const enriched = cart.map(item => {
    const product = productStore.getById(item.productId);
    return { ...item, product };
  }).filter(item => item.product);
  res.json(enriched);
});

// POST /api/cart — add item
router.post('/', (req, res) => {
  const { productId, quantity } = req.body;
  if (!productId) return res.status(400).json({ error: 'productId is required' });
  const product = productStore.getById(productId);
  if (!product) return res.status(404).json({ error: 'Product not found' });
  cartStore.addItem(req.userId, productId, quantity || 1);
  // Return enriched cart
  const cart = cartStore.getCart(req.userId);
  const enriched = cart.map(item => {
    const p = productStore.getById(item.productId);
    return { ...item, product: p };
  }).filter(item => item.product);
  res.json(enriched);
});

// PUT /api/cart/:productId — update quantity
router.put('/:productId', (req, res) => {
  const { quantity } = req.body;
  cartStore.updateItem(req.userId, req.params.productId, quantity);
  const cart = cartStore.getCart(req.userId);
  const enriched = cart.map(item => {
    const p = productStore.getById(item.productId);
    return { ...item, product: p };
  }).filter(item => item.product);
  res.json(enriched);
});

// DELETE /api/cart/:productId — remove item
router.delete('/:productId', (req, res) => {
  cartStore.removeItem(req.userId, req.params.productId);
  const cart = cartStore.getCart(req.userId);
  const enriched = cart.map(item => {
    const p = productStore.getById(item.productId);
    return { ...item, product: p };
  }).filter(item => item.product);
  res.json(enriched);
});

// DELETE /api/cart — clear cart
router.delete('/', (req, res) => {
  cartStore.clearCart(req.userId);
  res.json([]);
});

module.exports = router;
