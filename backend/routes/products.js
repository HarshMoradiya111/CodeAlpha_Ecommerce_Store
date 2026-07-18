const express = require('express');
const Product = require('../models/Product');
const { protect, requireAdmin } = require('../middleware/auth');

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    return res.json(products);
  } catch (error) {
    return res.status(500).json({ message: 'Failed to fetch products.', error: error.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: 'Product not found.' });
    }

    return res.json(product);
  } catch (error) {
    return res.status(500).json({ message: 'Failed to fetch product.', error: error.message });
  }
});

router.post('/', protect, requireAdmin, async (req, res) => {
  try {
    const { name, price, description, image, stock, category } = req.body;

    if (!name || price === undefined || !description || !image || stock === undefined || !category) {
      return res.status(400).json({ message: 'All product fields are required.' });
    }

    const product = await Product.create({
      name,
      price,
      description,
      image,
      stock,
      category,
    });

    return res.status(201).json(product);
  } catch (error) {
    return res.status(500).json({ message: 'Failed to create product.', error: error.message });
  }
});

module.exports = router;