const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: {type: String, required: true},
  price: {type: Number, required: true, min: 1, max: 10000},
  image: {type: String, required: true},
});

module.exports = mongoose.model('Product', productSchema);