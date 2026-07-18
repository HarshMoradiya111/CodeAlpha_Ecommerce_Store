const express = require('express');
const Order = require('../models/Order');
const Product = require('../models/Product');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.post('/', protect, async (req, res) => {
  try {
    const { items, address } = req.body;

    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ message: 'Order items are required.' });
    }

    if (!address) {
      return res.status(400).json({ message: 'Shipping address is required.' });
    }

    const normalizedItems = [];
    let total = 0;

    for (const item of items) {
      const product = await Product.findById(item.productId);

      if (!product) {
        return res.status(404).json({ message: `Product not found: ${item.productId}` });
      }

      const quantity = Number(item.quantity || 1);

      if (product.stock < quantity) {
        return res.status(400).json({ message: `Insufficient stock for ${product.name}.` });
      }

      normalizedItems.push({
        product: product._id,
        name: product.name,
        price: product.price,
        quantity,
      });

      total += product.price * quantity;
      product.stock -= quantity;
      await product.save();
    }

    const order = await Order.create({
      user: req.user._id,
      items: normalizedItems,
      total,
      address,
    });

    return res.status(201).json(order);
  } catch (error) {
    return res.status(500).json({ message: 'Failed to create order.', error: error.message });
  }
});

router.get('/:userId', protect, async (req, res) => {
  try {
    const isOwner = req.user._id.toString() === req.params.userId;
    const isAdmin = req.user.role === 'admin';

    if (!isOwner && !isAdmin) {
      return res.status(403).json({ message: 'Not allowed to view these orders.' });
    }

    const orders = await Order.find({ user: req.params.userId })
      .populate('items.product')
      .sort({ createdAt: -1 });

    return res.json(orders);
  } catch (error) {
    return res.status(500).json({ message: 'Failed to fetch orders.', error: error.message });
  }
});

module.exports = router;