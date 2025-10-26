const express = require('express');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(bodyParser.json());
app.use(express.static('public'));

// Load products
let products = JSON.parse(fs.readFileSync('products.json'));

// Admin credentials
const admin = { username: 'admin', password: 'admin123' };

// Get all products
app.get('/api/products', (req, res) => {
    res.json(products);
});

// Add new product (admin)
app.post('/api/products', (req, res) => {
    const newProduct = req.body;
    products.push(newProduct);
    fs.writeFileSync('products.json', JSON.stringify(products, null, 2));
    res.json({ message: 'Product added successfully' });
});

// Delete product (admin)
app.delete('/api/products/:id', (req, res) => {
    const id = req.params.id;
    products = products.filter(p => p.id != id);
    fs.writeFileSync('products.json', JSON.stringify(products, null, 2));
    res.json({ message: 'Product deleted successfully' });
});

// Admin login
app.post('/api/admin/login', (req, res) => {
    const { username, password } = req.body;
    if(username === admin.username && password === admin.password){
        res.json({ success: true });
    } else {
        res.json({ success: false });
    }
});

app.listen(PORT, () => {
    console.log(`Netsify Store server running on http://localhost:${PORT}`);
});
