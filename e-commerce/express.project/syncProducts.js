const mongoose = require('mongoose');
const Product = require('./models/product');
const productsData = require('./data/products.json');

const syncProducts = async () => {
  try {
    await mongoose.connect('mongodb://127.0.0.1:27017/products');
    
    await Product.deleteMany({});
    
    const products = productsData.map(p => ({
      name: p.name,
      price: p.price,
      image: p.image
    }));
    
    await Product.insertMany(products);
    console.log(`${products.length} products synced to MongoDB`);
    
    process.exit(0);
  } catch (err) {
    console.error('Sync failed:', err);
    process.exit(1);
  }
};

syncProducts();