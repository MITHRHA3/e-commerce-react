const fs = require('fs');
const path = require('path');

const getProducts = (req, res) => {
    try {
        const productsFile = path.join(__dirname, '../data/products.json');
        const data = fs.readFileSync(productsFile, 'utf8');
        const products = JSON.parse(data);
        res.status(200).json(products);
    } catch (err) {
        res.status(500).json({error: 'Could not read products'});
    }
}

const createProduct = (req, res) => {
    try {
        const { name, price, image } = req.body;
        if (!name || !price || !image) {
            return res.status(400).json({ error: "All fields (name, price, image) are required" });
        }
        
        const productsFile = path.join(__dirname, '../data/products.json');
        const data = fs.readFileSync(productsFile, 'utf8');
        const products = JSON.parse(data);
        
        const newProduct = {
            id: Math.max(...products.map(p => p.id), 0) + 1,
            name,
            price: parseInt(price),
            image
        };
        
        products.push(newProduct);
        fs.writeFileSync(productsFile, JSON.stringify(products, null, 2));
        
        res.status(201).json(newProduct);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
}

module.exports = { getProducts, createProduct }