const Cart = require("../models/cart");
const Product = require("../models/product");

const getCart = async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.user._id })
      .populate("products.product");
    
    if (!cart) {
      return res.status(200).json({ message: "Cart is empty", cart: [] });
    }
    
    res.status(200).json(cart);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const addToCart = async (req, res) => {
  try {
    const { productId, quantity = 1 } = req.body;
    
    if (!productId) {
      return res.status(400).json({ error: "Product ID is required" });
    }
    
    if (quantity <= 0) {
      return res.status(400).json({ error: "Quantity must be positive" });
    }

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ error: "Product not found" });
    }

    let cart = await Cart.findOne({ user: req.user._id });

    if (!cart) {
      cart = await Cart.create({ 
        user: req.user._id, 
        products: [{ product: productId, quantity }] 
      });
      await cart.populate("products.product");
      return res.status(201).json({ message: "Cart created", cart });
    }

    const existingProduct = cart.products.find(p => p.product.toString() === productId);
    
    if (existingProduct) {
      existingProduct.quantity += quantity;
    } else {
      cart.products.push({ product: productId, quantity });
    }

    await cart.save();
    await cart.populate("products.product");
    res.status(200).json({ message: "Product added to cart", cart });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { getCart, addToCart };