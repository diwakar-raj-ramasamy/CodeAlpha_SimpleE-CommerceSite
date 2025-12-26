const express = require('express');
const router = express.Router();
const { db } = require('../database');

// Place Order
router.post('/orders', (req, res) => {
    const { userId, items, totalAmount } = req.body;
    // items: [{ productId, quantity, price }]

    if (!userId || !items || items.length === 0) {
        return res.status(400).json({ error: 'Invalid order data' });
    }

    try {
        const insertOrder = db.prepare('INSERT INTO orders (user_id, total_amount) VALUES (?, ?)');
        const orderInfo = insertOrder.run(userId, totalAmount);
        const orderId = orderInfo.lastInsertRowid;

        const insertItem = db.prepare('INSERT INTO order_items (order_id, product_id, quantity, price) VALUES (?, ?, ?, ?)');

        const insertMany = db.transaction((items) => {
            for (const item of items) {
                insertItem.run(orderId, item.productId, item.quantity, item.price);
            }
        });

        insertMany(items);

        res.status(201).json({ message: 'Order placed successfully', orderId });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Get My Orders (Simple impl, passing userId in query for now as we don't have middleware)
router.get('/orders', (req, res) => {
    const { userId } = req.query;
    if (!userId) return res.status(400).json({ error: 'User ID required' });

    try {
        const stmt = db.prepare(`
            SELECT orders.id, orders.total_amount, orders.status, orders.created_at,
                   group_concat(products.title || ' (x' || order_items.quantity || ')') as items_summary
            FROM orders
            JOIN order_items ON orders.id = order_items.order_id
            JOIN products ON order_items.product_id = products.id
            WHERE orders.user_id = ?
            GROUP BY orders.id
            ORDER BY orders.created_at DESC
        `);
        const orders = stmt.all(userId);
        res.json(orders);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
