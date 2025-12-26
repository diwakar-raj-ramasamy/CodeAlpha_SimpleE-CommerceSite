// api.js placeholder if needed, merging for simplicity
async function fetchProducts(query = '') {
    try {
        let url = '/api/products';
        if (query) {
            url += `?search=${encodeURIComponent(query)}`;
        }
        const res = await fetch(url);
        const products = await res.json();
        renderProducts(products);
    } catch (err) {
        console.error('Failed to fetch products', err);
    }
}

function renderProducts(products) {
    const grid = document.getElementById('product-grid');
    if (!grid) return;

    grid.innerHTML = products.map(p => {
        // Fallback or picking first image from JSON array if p.image is actually a stringified array (unlikely in this seed, but good practice)
        let imgUrl = p.image;
        if (!imgUrl && p.images) {
            try {
                const imgs = JSON.parse(p.images);
                imgUrl = imgs[0];
            } catch (e) { }
        }

        return `
        <a href="/product.html?id=${p.id}" class="product-card" style="text-decoration: none; color: inherit;">
            <div class="product-img">
                <img src="${imgUrl}" alt="${p.title}" onerror="this.onerror=null;this.src='https://placehold.co/200x200?text=No+Image';">
            </div>
            <div class="product-title" title="${p.title}">${p.title}</div>
            <div style="font-size: 14px; color: #878787; margin-bottom: 5px;">${p.category || 'General'}</div>
            <div class="product-price">
                ₹${p.price.toLocaleString('en-IN')} 
                ${p.discount ? `<span style="font-size: 12px; color: #388e3c; margin-left: 5px;">${p.discount}</span>` : ''}
            </div>
        </a>
        `;
    }).join('');
}

// Initial Load
// Initial Load
document.addEventListener('DOMContentLoaded', () => {
    fetchProducts();

    // Search Logic
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                fetchProducts(e.target.value);
            }
        });

        const searchBtn = document.getElementById('search-btn');
        if (searchBtn) {
            searchBtn.addEventListener('click', () => {
                fetchProducts(searchInput.value);
            });
        }
    }

    // Banner Auto Slide
    const banner = document.querySelector('.offers-banner');
    if (banner) {
        let scrollAmount = 0;
        setInterval(() => {
            if (banner.scrollWidth - banner.clientWidth <= banner.scrollLeft + 1) {
                banner.scrollTo({
                    top: 0,
                    left: 0,
                    behavior: 'smooth'
                });
            } else {
                banner.scrollBy({
                    top: 0,
                    left: banner.clientWidth,
                    behavior: 'smooth'
                });
            }
        }, 3000);
    }
});
