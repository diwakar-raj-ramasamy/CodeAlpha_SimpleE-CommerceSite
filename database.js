const Database = require('better-sqlite3');
const path = require('path');

const dbPath = path.join(__dirname, 'shop.db');
const db = new Database(dbPath, { verbose: console.log });

// Initialize Database Schema
// Initialize Database Schema
function initDb() {
    const createUsers = `
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT,
            email TEXT UNIQUE,
            password TEXT,
            role TEXT DEFAULT 'user', -- 'admin' or 'user'
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        );
    `;

    // Dropping products table to ensure new schema is applied for this demo
    // In production, we would use ALTER TABLE or migrations
    db.exec(`DROP TABLE IF EXISTS products`);

    const createProducts = `
        CREATE TABLE IF NOT EXISTS products (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title TEXT,
            description TEXT,
            price REAL,
            original_price REAL,
            discount TEXT,
            image TEXT,
            images TEXT, -- JSON Array of image URLs
            category TEXT,
            rating REAL,
            rating_count INTEGER,
            review_count INTEGER,
            offers TEXT, -- JSON Array
            highlights TEXT, -- JSON Array
            specifications TEXT, -- JSON Object
            seller_name TEXT,
            seller_rating REAL,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        );
    `;

    const createOrders = `
        CREATE TABLE IF NOT EXISTS orders (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER,
            total_amount REAL,
            status TEXT DEFAULT 'Pending',
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY(user_id) REFERENCES users(id)
        );
    `;

    const createOrderItems = `
        CREATE TABLE IF NOT EXISTS order_items (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            order_id INTEGER,
            product_id INTEGER,
            quantity INTEGER,
            price REAL,
            FOREIGN KEY(order_id) REFERENCES orders(id),
            FOREIGN KEY(product_id) REFERENCES products(id)
        );
    `;

    db.exec(createUsers);
    db.exec(createProducts);
    db.exec(createOrders);
    db.exec(createOrderItems);

    // Seed Data if empty
    const stmt = db.prepare('SELECT count(*) as count FROM products');
    const { count } = stmt.get();

    if (count === 0) {
        const insert = db.prepare(`
            INSERT INTO products (
                title, description, price, original_price, discount, image, images, category, 
                rating, rating_count, review_count, offers, highlights, specifications, seller_name, seller_rating
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `);

        // HRX Suitcase Data
        insert.run(
            'HRX by Hrithik Roshan Hard Body Set of 2 Luggage 8 Wheels - Madrid 2 (Small 58cm | Medium 66cm) - Silver',
            'Built to Last. Backed for 5 Years. Your HRX trolley is designed to keep up with your pace-from weekend getaways to global adventures. We stand by its durability with a 5-Year Warranty.',
            3399,
            19999,
            '83% off',
            'https://rukminim2.flixcart.com/image/300/300/xif0q/suitcase/i/4/d/-original-imahckzggaumke8g.jpeg?q=90',
            JSON.stringify([
                'https://rukminim2.flixcart.com/image/300/300/xif0q/suitcase/i/4/d/-original-imahckzggaumke8g.jpeg?q=90',
                'https://rukminim2.flixcart.com/image/832/832/xif0q/suitcase/i/b/6/-original-imahckzggp9g6q3f.jpeg?q=70'
            ]),
            'Suitcases',
            4.3,
            21220,
            1150,
            JSON.stringify([
                'Bank Offer 5% cashback on Axis Bank SmartCart Debit Card up to ₹750',
                'Special Price Get extra 10% off (price inclusive of cashback/coupon)',
                'Partner Offer Sign up for SmartCart Pay Later and get SmartCart Gift Card worth up to ₹500*'
            ]),
            JSON.stringify([
                'Body Type: Hard Body, Polycarbonate',
                'Capacity: 56 L (Small), 66 L (Medium)',
                'Color: Silver',
                'Wheels: 8 Wheels, 360 Degree Rotation',
                'Warranty: 5 Years'
            ]),
            JSON.stringify({
                'General': {
                    'Sales Package': '2 Suitcases',
                    'Model Name': 'Madrid 2',
                    'Brand Color': 'Silver'
                },
                'Dimensions': {
                    'Small': '58cm x 36cm x 24cm',
                    'Medium': '66cm x 42cm x 26cm'
                }
            }),
            'HSAtlastradeFashion',
            4.2
        );

        console.log("Seeded HRX product.");
    }

    console.log("Database initialized successfully.");
}

module.exports = { db, initDb };
