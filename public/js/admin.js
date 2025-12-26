const form = document.getElementById('add-product-form');
const productsContainer = document.getElementById('products-container');

// Load products
async function loadProducts() {
    const res = await fetch('/api/products');
    const products = await res.json();
    productsContainer.innerHTML = products.map(p => `
        <div class="product-item">
            <div class="flex items-center gap-2">
                <img src="${p.image}" alt="${p.title}">
                <div>
                    <strong>${p.title}</strong>
                    <div style="font-size: 0.9em; color: gray;">₹${p.price}</div>
                </div>
            </div>
            <button class="btn btn-secondary" onclick="deleteProduct(${p.id})" style="padding: 5px 10px; color: red; border-color: red;">Delete</button>
        </div>
    `).join('');
}

// Add Product
form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const title = document.getElementById('title').value;
    const price = document.getElementById('price').value;
    const image = document.getElementById('image').value;
    const category = document.getElementById('category').value;
    const description = document.getElementById('description').value;

    const res = await fetch('/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, price, image, category, description })
    });

    if (res.ok) {
        alert('Product Added');
        form.reset();
        loadProducts();
    } else {
        const err = await res.json();
        alert('Error adding product: ' + (err.error || 'Unknown error'));
        console.error(err);
    }
});

// Delete function (exposed to window)
window.deleteProduct = async (id) => {
    if (!confirm('Are you sure?')) return;
    const res = await fetch(`/api/products/${id}`, { method: 'DELETE' });
    if (res.ok) loadProducts();
};

loadProducts();
