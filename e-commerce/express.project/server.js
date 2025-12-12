const express = require('express');
const fs = require('fs');
const path = require('path');
const cors = require('cors');
const app = express();
const port = 3001;

app.use(express.json());
app.use(cors());

const productsFile = path.join(__dirname, 'data', 'products.json');
const cartFile = path.join(__dirname, 'data', 'cart.json');
const ordersFile = path.join(__dirname, 'data', 'orders.json');

const readProducts = () => {
  try {
    const data = fs.readFileSync(productsFile, 'utf8');
    return data ? JSON.parse(data) : [];
  } catch {
    return [{id:1,name:'Royal Canin',price:2949,image:'royalcanin'},{id:2,name:'Whiskas',price:1899,image:'whiskas'},{id:3,name:'Pedigree',price:1599,image:'pedigree'},{id:4,name:'Meow Mix',price:1299,image:'meowmix'},{id:5,name:'Milk Bone',price:450,image:'milkbone'},{id:6,name:'Dog Chew Toy',price:299,image:'dogchewtoy'},{id:7,name:'Cat Thread',price:199,image:'catthread'},{id:8,name:'Fresh Pet',price:2200,image:'freshpet'},{id:9,name:'Just For Dogs',price:1800,image:'justfordogs'},{id:10,name:'Zippy Treats',price:350,image:'zippy'}];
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
  const products = readProducts();
  const newProduct = {
    id: Math.max(...products.map(p => p.id), 0) + 1,
    name: req.body.name,
    price: parseInt(req.body.price),
    image: req.body.image || 'default'
  };
  products.push(newProduct);
  writeProducts(products);
  res.status(201).json(newProduct);
});

app.get('/cart', (req, res) => {
  res.json(readCart());
});

app.post('/cart', (req, res) => {
  const cart = readCart();
  const { productId, quantity = 1 } = req.body;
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

app.get('/orders', (req, res) => {
  res.json(readOrders());
});

app.post('/orders', (req, res) => {
  const orders = readOrders();
  const cart = readCart();
  
  if (cart.length === 0) {
    return res.status(400).json({error: 'Cart is empty'});
  }
  
  const newOrder = {
    id: orders.length + 1,
    items: cart,
    total: cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    date: new Date().toISOString(),
    status: 'Confirmed'
  };
  
  orders.push(newOrder);
  writeOrders(orders);
  writeCart([]);
  
  res.status(201).json(newOrder);
});

app.get('/', (req, res) => {
  res.send('Pet Store API - Use /products for products');
});

if (!fs.existsSync(productsFile)) writeProducts(readProducts());
if (!fs.existsSync(cartFile)) writeCart([]);
if (!fs.existsSync(ordersFile)) writeOrders([]);

app.listen(port, () => {
  console.log("Server running at http://localhost:3001");
});