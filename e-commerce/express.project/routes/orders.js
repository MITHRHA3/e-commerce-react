const express = require('express');
const router = express.Router();
const {getOrders, createOrder} = require('../controller/orderController');

router.get('/', getOrders);
router.post('/', createOrder);

module.exports = router;