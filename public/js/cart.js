function loadCart() {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const container = document.getElementById('cart-list');

    if (cart.length === 0) {
        container.innerHTML = '<div style="padding: 24px;">Your cart is empty!</div>';
        updatePrice(0, 0);
        return;
    }

    let totalPrice = 0;
    cart.forEach(item => totalPrice += item.price * item.quantity);

    container.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="item-img">
                <img src="${item.image}" alt="">
            </div>
            <div class="item-desc">
                <div class="product-title">${item.title}</div>
                <div style="margin-top: 8px; color: #878787;">Category: ${item.category}</div>
                <div style="margin-top: 10px; font-weight: 500; font-size: 18px;">₹${item.price.toLocaleString('en-IN')}</div>
                <div class="quantity-controls">
                    <button class="qty-btn" onclick="updateQty(${item.id}, -1)">-</button>
                    <input type="text" value="${item.quantity}" style="width: 40px; text-align: center; border: 1px solid #c2c2c2; height: 28px;">
                    <button class="qty-btn" onclick="updateQty(${item.id}, 1)">+</button> 
                    <div class="remove-btn" onclick="removeItem(${item.id})">REMOVE</div>
                </div>
            </div>
        </div>
    `).join('');

    updatePrice(cart.length, totalPrice);
}

function updatePrice(count, total) {
    document.getElementById('total-items').textContent = count;
    document.getElementById('total-price').textContent = '₹' + total.toLocaleString('en-IN');
    document.getElementById('grand-total').textContent = '₹' + total.toLocaleString('en-IN');
}

window.updateQty = (id, change) => {
    let cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const idx = cart.findIndex(c => c.id == id);
    if (idx !== -1) {
        cart[idx].quantity += change;
        if (cart[idx].quantity <= 0) cart.splice(idx, 1);
        localStorage.setItem('cart', JSON.stringify(cart));
        loadCart();
    }
}

window.removeItem = (id) => {
    let cart = JSON.parse(localStorage.getItem('cart') || '[]');
    cart = cart.filter(c => c.id != id);
    localStorage.setItem('cart', JSON.stringify(cart));
    loadCart();
}

document.getElementById('place-order-btn').addEventListener('click', async () => {
    const user = JSON.parse(localStorage.getItem('user'));
    if (!user) {
        alert('Please login to place order');
        window.location.href = '/login.html';
        return;
    }

    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    if (cart.length === 0) return alert('Cart is empty');

    let totalAmount = 0;
    const items = cart.map(c => {
        totalAmount += c.price * c.quantity;
        return { productId: c.id, quantity: c.quantity, price: c.price };
    });

    try {
        const res = await fetch('/api/orders', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ userId: user.id, items, totalAmount })
        });

        if (res.ok) {
            alert('Order Placed Successfully!');
            localStorage.removeItem('cart');
            window.location.href = '/';
        } else {
            alert('Failed to place order');
        }
    } catch (err) {
        console.error(err);
        alert('Error placing order');
    }
});

loadCart();
