const express = require('express');
const fs = require('fs');
const path = require('path');
const cors = require('cors');
const app = express();
const port = 3001;

app.use(express.json());
app.use(cors());

app.use('/auth', require('./routes/auth'));
app.use('/orders', require('./routes/orders'));

const productsFile = path.join(__dirname, 'data', 'products.json');
const cartFile = path.join(__dirname, 'data', 'cart.json');
const ordersFile = path.join(__dirname, 'data', 'orders.json');

const readProducts = () => {
  try {
    const data = fs.readFileSync(productsFile, 'utf8');
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
};

const writeProducts = (products) => {
  fs.writeFileSync(productsFile, JSON.stringify(products, null, 2));
};

const readCart = () => {
  try {
    const data = fs.readFileSync(cartFile, 'utf8');
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
};

const writeCart = (cart) => {
  fs.writeFileSync(cartFile, JSON.stringify(cart, null, 2));
};

const readOrders = () => {
  try {
    const data = fs.readFileSync(ordersFile, 'utf8');
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
};

const writeOrders = (orders) => {
  fs.writeFileSync(ordersFile, JSON.stringify(orders, null, 2));
};

app.get('/products', (req, res) => {
  res.json(readProducts());
});

app.post('/products', (req, res) => {
  const { name, price, image } = req.body;
  if (!name || !price || !image) {
    return res.status(400).json({ error: "All fields required" });
  }
  
  const products = readProducts();
  const newProduct = {
    id: Math.max(...products.map(p => p.id), 0) + 1,
    name,
    price: parseInt(price),
    image
  };
  
  products.push(newProduct);
  writeProducts(products);
  res.status(201).json(newProduct);
});

app.get('/cart', (req, res) => {
  res.json(readCart());
});

app.post('/cart', (req, res) => {
  const { productId, quantity = 1 } = req.body;
  const cart = readCart();
  const products = readProducts();
  const product = products.find(p => p.id === productId);
  
  if (!product) return res.status(404).json({error: 'Product not found'});
  
  const existingItem = cart.find(item => item.id === productId);
  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    cart.push({...product, quantity});
  }
  
  writeCart(cart);
  res.json(cart);
});

app.put('/cart/:id', (req, res) => {
  const cart = readCart();
  const item = cart.find(item => item.id === parseInt(req.params.id));
  if (!item) return res.status(404).json({error: 'Item not found'});
  
  item.quantity = req.body.quantity;
  if (item.quantity <= 0) {
    const index = cart.indexOf(item);
    cart.splice(index, 1);
  }
  
  writeCart(cart);
  res.json(cart);
});





app.get('/', (req, res) => {
  res.send('Pet Store API - Use /products for products');
});

if (!fs.existsSync(productsFile)) writeProducts([]);
if (!fs.existsSync(cartFile)) writeCart([]);
if (!fs.existsSync(ordersFile)) writeOrders([]);

if (process.env.NODE_ENV !== 'production') {
  app.listen(port, () => {
    console.log("Server running at http://localhost:3001");
  });
}

module.exports = app;