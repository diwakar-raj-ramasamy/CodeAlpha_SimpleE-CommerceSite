# SmartCart (E-commerce Application)

A full-stack e-commerce web application inspired by Flipkart, built with Node.js, Express, and SQLite. SmartCart offers a clean, mobile-responsive user interface for browsing products, managing a shopping cart, and simulating the checkout process.

## 🚀 Features

*   **Responsive UI/UX**: optimized for both desktop and mobile devices with a clean, app-like feel.
*   **Product Browsing**:
    *   Dynamic product grid with rich details (rating, price, discount).
    *   **Search Functionality**: Full-text search for products.
    *   **Categories**: Filter products by category (Mock).
*   **Product Details Page**:
    *   Image gallery with thumbnail selection.
    *   Detailed pricing, offers, highlights, and seller information.
    *   "Add to Cart" and "Buy Now" functionality.
*   **Shopping Cart**:
    *   Add/Remove items.
    *   Adjust quantities.
    *   Real-time price calculation (Price, Discount, Total).
*   **User Authentication** (Simulation):
    *   Login/Register pages.
    *   Session management mock-up using LocalStorage.
*   **Admin Dashboard**:
    *   Add new products with details (Title, Price, Image, Description).
    *   View product list.
*   **Seller Registration**:
    *   "Become a Seller" registration form.
*   **Global Loading Animation**: Smooth loading overlays for better UX.

## 🛠️ Tech Stack

*   **Frontend**: HTML5, CSS3 (Custom responsive design), JavaScript (ES6+).
*   **Backend**: Node.js, Express.js.
*   **Database**: SQLite (via `better-sqlite3`).
*   **Design**: Custom CSS inspired by modern e-commerce platforms (SmartCart Blue theme: `#2874f0`).

## 📦 Installation

1.  **Clone the repository** (or download the source code):
    ```bash
    git clone <repository-url>
    cd SmartCart
    ```

2.  **Install Dependencies**:
    ```bash
    npm install
    ```

3.  **Initialize Database**:
    The database (`database.sqlite`) is automatically initialized on the first run, seeded with sample data.

## 🏃 Usage

1.  **Start the Server**:
    ```bash
    npm start
    ```
    The server will start on `http://localhost:3000` (or the next available port if 3000 is busy).

2.  **Open in Browser**:
    Visit `http://localhost:3000` to view the application.

3.  **Admin Access**:
    Visit `http://localhost:3000/admin.html` to add products.

## 📂 Project Structure

```
SmartCart/
├── public/                 # Static content
│   ├── css/               # Stylesheets (style.css, product.css, utils.css)
│   ├── js/                # Frontend Scripts (app.js, cart.js, admin.js)
│   ├── index.html         # Home Page
│   ├── product.html       # Product Details
│   ├── cart.html          # Shopping Cart
│   ├── login.html         # Login/Auth
│   ├── admin.html         # Admin Dashboard
│   └── seller.html        # Seller Registration
├── database.js            # SQLite Database setup & schema
├── server.js              # Express Server entry point, API routes
├── routes/                # API Routes definition
│   └── productRoutes.js   # Product related APIs
├── package.json           # Project dependencies
└── README.md              # Project Documentation
```

## 📱 Mobile Responsiveness

The application is fully responsive:
*   **Navbar**: Adapts to a compact 2-row layout on mobile.
*   **Product Page**: Stacks elements vertically, with a fixed bottom bar for purchase actions.
*   **Grid**: Two-column layout on mobile for optimal product visibility.

---
© 2025 SmartCart. All rights reserved.
