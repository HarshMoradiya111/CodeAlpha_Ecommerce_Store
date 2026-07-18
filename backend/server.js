const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();

const Product = require('./models/Product');
const authRoutes = require('./routes/auth');
const productRoutes = require('./routes/products');
const orderRoutes = require('./routes/orders');

const app = express();
const port = process.env.PORT || 5000;
const mongoUri = process.env.MONGO_URI;
const clientUrl = process.env.CLIENT_URL || 'http://localhost:5173';

app.use(cors({ origin: clientUrl }));
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'CodeAlpha Ecommerce Store API' });
});

app.get('/', (req, res) => {
  res.send('CodeAlpha Ecommerce Store backend is running.');
});

async function startServer() {
  try {
    if (mongoUri) {
      await mongoose.connect(mongoUri);
      console.log('MongoDB connected');

      const productCount = await Product.countDocuments();

      if (productCount === 0) {
        await Product.insertMany([
          {
            name: 'Aurora Headphones',
            price: 89.99,
            description: 'Wireless over-ear headphones with rich sound and all-day comfort.',
            image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80',
            stock: 25,
            category: 'Electronics',
          },
          {
            name: 'Canvas Weekender Bag',
            price: 54.0,
            description: 'Durable travel bag with a clean silhouette and roomy interior.',
            image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80',
            stock: 18,
            category: 'Travel',
          },
          {
            name: 'Minimal Desk Lamp',
            price: 32.5,
            description: 'Warm LED desk lamp designed for workspaces that need soft focus lighting.',
            image: 'https://images.unsplash.com/photo-1517705008128-361805f42e86?auto=format&fit=crop&w=900&q=80',
            stock: 12,
            category: 'Home',
          },
          {
            name: 'Everyday Sneakers',
            price: 74.95,
            description: 'Comfort-first sneakers built for long days and light movement.',
            image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80',
            stock: 20,
            category: 'Fashion',
          },
        ]);

        console.log('Seeded demo products');
      }
    } else {
      console.log('MONGO_URI not set. Starting without database connection.');
    }

    app.listen(port, () => {
      console.log(`Server running on port ${port}`);
    });
  } catch (error) {
    console.error('Server startup failed:', error);
    process.exit(1);
  }
}

startServer();
