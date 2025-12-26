const express = require('express');
const router = express.Router();
const { db } = require('../database');

// Get All Products
router.get('/products', (req, res) => {
    try {
        let stmt;
        if (req.query.search) {
            const searchTerm = `%${req.query.search}%`;
            stmt = db.prepare('SELECT * FROM products WHERE title LIKE ? OR description LIKE ? OR category LIKE ?');
            const products = stmt.all(searchTerm, searchTerm, searchTerm);
            res.json(products);
        } else {
            stmt = db.prepare('SELECT * FROM products');
            const products = stmt.all();
            res.json(products);
        }
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Get Single Product
router.get('/products/:id', (req, res) => {
    try {
        const stmt = db.prepare('SELECT * FROM products WHERE id = ?');
        const product = stmt.get(req.params.id);
        if (!product) {
            return res.status(404).json({ error: 'Product not found' });
        }
        res.json(product);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Add Product (Admin)
router.post('/products', (req, res) => {
    const { title, description, price, image, category } = req.body;

    // Simple validation
    if (!title || !price) {
        return res.status(400).json({ error: 'Title and Price are required' });
    }

    try {
        // Prepare rich data defaults
        const originalPrice = parseFloat(price) * 1.2; // Mock original price
        const discount = '20% off';
        const images = JSON.stringify([image]); // Use the single image as the first gallery item
        const offers = JSON.stringify(['Bank Offer 5% Unlimited Cashback on Flipkart Axis Bank Credit Card', 'Special PriceGet extra 15% off (price inclusive of cashback/coupon)']);
        const highlights = JSON.stringify(['Brand new', 'Genuine product']);
        const specifications = JSON.stringify({ General: { 'Sales Package': title } });
        const seller_name = 'Flipkart Seller';
        const seller_rating = 4.5;

        const stmt = db.prepare(`
            INSERT INTO products (
                title, description, price, original_price, discount, image, images, category, 
                rating, rating_count, review_count, offers, highlights, specifications, seller_name, seller_rating
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `);

        const info = stmt.run(
            title, description, price, originalPrice, discount, image, images, category,
            4.5, 0, 0, offers, highlights, specifications, seller_name, seller_rating
        );

        res.status(201).json({ message: 'Product added', id: info.lastInsertRowid });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Delete Product
router.delete('/products/:id', (req, res) => {
    try {
        const stmt = db.prepare('DELETE FROM products WHERE id = ?');
        const info = stmt.run(req.params.id);
        if (info.changes === 0) return res.status(404).json({ error: 'Product not found' });
        res.json({ message: 'Product deleted' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
