const fs = require('fs');
const path = require('path');

const ordersFile = path.join(__dirname, '../data/orders.json');
const cartFile = path.join(__dirname, '../data/cart.json');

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

const getOrders = (req, res) => {
  res.json(readOrders());
};

const createOrder = (req, res) => {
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
};

module.exports = {getOrders, createOrder};