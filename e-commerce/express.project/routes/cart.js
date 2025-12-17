const express = require('express');
const router = express.Router();
const { getCart, addToCart } = require('../controller/cartController');
const { authenticateToken } = require('../middleware/auth');

router.get('/', authenticateToken, getCart);
router.post('/', authenticateToken, addToCart);

module.exports = router;