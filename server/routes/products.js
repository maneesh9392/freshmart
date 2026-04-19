const express = require('express');
const productStore = require('../models/productStore');

const router = express.Router();

// GET /api/products — list all or filter by category/search
router.get('/', (req, res) => {
  const { category, q } = req.query;
  if (q) {
    return res.json(productStore.search(q));
  }
  res.json(productStore.getAll(category));
});

// GET /api/products/:id — get single product
router.get('/:id', (req, res) => {
  const product = productStore.getById(req.params.id);
  if (!product) return res.status(404).json({ error: 'Product not found' });
  res.json(product);
});

module.exports = router;
