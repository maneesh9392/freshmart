const express = require('express');
const { authMiddleware } = require('../middleware/auth');
const orderStore = require('../models/orderStore');
const cartStore = require('../models/cartStore');
const productStore = require('../models/productStore');

const router = express.Router();
router.use(authMiddleware);

// POST /api/orders — place order from cart
router.post('/', (req, res) => {
  const { customer, payment } = req.body;
  if (!customer || !customer.name || !customer.address) {
    return res.status(400).json({ error: 'Customer name and address are required' });
  }
  if (!payment || !payment.last4) {
    return res.status(400).json({ error: 'Payment information is required' });
  }
  const cart = cartStore.getCart(req.userId);
  if (cart.length === 0) {
    return res.status(400).json({ error: 'Cart is empty' });
  }
  const items = cart.map(item => {
    const product = productStore.getById(item.productId);
    return {
      productId: item.productId,
      name: product.name,
      emoji: product.emoji,
      quantity: item.quantity,
      price: product.price
    };
  });
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const order = orderStore.create(req.userId, items, Math.round(total * 100) / 100, customer, payment);
  cartStore.clearCart(req.userId);
  res.status(201).json(order);
});

// GET /api/orders — list user's orders
router.get('/', (req, res) => {
  res.json(orderStore.getByUser(req.userId));
});

// GET /api/orders/:id — get single order
router.get('/:id', (req, res) => {
  const order = orderStore.getById(req.userId, req.params.id);
  if (!order) return res.status(404).json({ error: 'Order not found' });
  res.json(order);
});

module.exports = router;
