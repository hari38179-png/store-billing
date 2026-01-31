// Placeholder for products without images
const PLACEHOLDER_IMAGE = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200' viewBox='0 0 200 200'%3E%3Crect fill='%23e2e8f0' width='200' height='200'/%3E%3Ctext x='100' y='110' font-size='80' text-anchor='middle' fill='%2394a3b8'%3E🛒%3C/text%3E%3C/svg%3E";

// Default product database with images (Unsplash CDN)
const defaultProducts = [
    { id: 1, name: 'Rice (1kg)', price: 60, image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=200' },
    { id: 2, name: 'Wheat Flour (1kg)', price: 45, image: 'https://dhatuorganics.com/wp-content/uploads/2024/09/Stock-2-10-768x768.jpg' },
    { id: 3, name: 'Sugar (1kg)', price: 50, image: 'https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=200' },
    { id: 4, name: 'Cooking Oil (1L)', price: 150, image: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=200' },
    { id: 5, name: 'Tea Powder (250g)', price: 120, image: 'https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=200' },
    { id: 6, name: 'Coffee Powder (200g)', price: 180, image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=200' },
    { id: 7, name: 'Milk (1L)', price: 60, image: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=200' },
    { id: 8, name: 'Bread', price: 35, image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=200' },
    { id: 9, name: 'Eggs (12pcs)', price: 75, image: 'https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?w=200' },
    { id: 10, name: 'Butter (100g)', price: 55, image: 'https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=200' },
    { id: 11, name: 'Cheese (200g)', price: 120, image: 'https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=200' },
    { id: 12, name: 'Yogurt (500g)', price: 40, image: 'https://images.unsplash.com/photo-1571212515416-ffe4b2d2c60b?w=200' },
    { id: 13, name: 'Tomato (1kg)', price: 30, image: 'https://images.unsplash.com/photo-1546470427-4b1d35ce32b8?w=200' },
    { id: 14, name: 'Potato (1kg)', price: 25, image: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=200' },
    { id: 15, name: 'Onion (1kg)', price: 35, image: 'https://images.unsplash.com/photo-1615485737081-372a04b61947?w=200' },
    { id: 16, name: 'Banana (1dozen)', price: 50, image: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=200' },
    { id: 17, name: 'Apple (1kg)', price: 180, image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=200' },
    { id: 18, name: 'Orange (1kg)', price: 100, image: 'https://images.unsplash.com/photo-1547514701-42782101795e?w=200' },
    { id: 19, name: 'Chicken (1kg)', price: 220, image: 'https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=200' },
    { id: 20, name: 'Fish (1kg)', price: 300, image: 'https://images.unsplash.com/photo-1534043464124-24d4e88e42a4?w=200' },
    { id: 21, name: 'Salt (1kg)', price: 20, image: 'https://images.unsplash.com/photo-1595855759920-86582396756a?w=200' },
    { id: 22, name: 'Chili Powder (100g)', price: 45, image: 'https://images.unsplash.com/photo-1596040033229-a0b4c4b8a039?w=200' },
    { id: 23, name: 'Turmeric Powder (100g)', price: 40, image: 'https://images.unsplash.com/photo-1596040033229-a0b4c4b8a039?w=200' },
    { id: 24, name: 'Coriander Powder (100g)', price: 35, image: 'https://images.unsplash.com/photo-1596040033229-a0b4c4b8a039?w=200' },
    { id: 25, name: 'Soap (3pcs)', price: 90, image: 'https://images.unsplash.com/photo-1584305574647-0cc949dc2e4d?w=200' },
    { id: 26, name: 'Shampoo (200ml)', price: 150, image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=200' },
    { id: 27, name: 'Toothpaste', price: 60, image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=200' },
    { id: 28, name: 'Detergent (1kg)', price: 180, image: 'https://images.unsplash.com/photo-1582735689369-4fe89db7114c?w=200' },
    { id: 29, name: 'Biscuits (200g)', price: 40, image: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=200' },
    { id: 30, name: 'Chocolate', price: 50, image: 'https://images.unsplash.com/photo-1511381939415-e44015466834?w=200' }
];

// Merged products (default + custom from localStorage)
let products = [];

// Cart array to store items
let cart = [];
let invoiceNumber = 1000;

// DOM Elements
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const searchResults = document.getElementById('searchResults');
const productName = document.getElementById('productName');
const productPrice = document.getElementById('productPrice');
const productQty = document.getElementById('productQty');
const addBtn = document.getElementById('addBtn');
const cartItems = document.getElementById('cartItems');
const subtotalEl = document.getElementById('subtotal');
const taxEl = document.getElementById('tax');
const discountPercent = document.getElementById('discountPercent');
const discountAmount = document.getElementById('discountAmount');
const grandTotalEl = document.getElementById('grandTotal');
const clearBtn = document.getElementById('clearBtn');
const printBtn = document.getElementById('printBtn');
const customerName = document.getElementById('customerName');
const customerPhone = document.getElementById('customerPhone');
const currentDate = document.getElementById('currentDate');
const currentTime = document.getElementById('currentTime');
const quickProductsGrid = document.getElementById('quickProductsGrid');
const receiptModal = document.getElementById('receiptModal');
const receiptContent = document.getElementById('receiptContent');
const printReceiptBtn = document.getElementById('printReceiptBtn');
const closeModal = document.querySelector('#receiptModal .close');
const addItemModal = document.getElementById('addItemModal');
const addItemForm = document.getElementById('addItemForm');
const addNewItemBtn = document.getElementById('addNewItemBtn');

// Load and merge products (custom first so new items appear in Quick Add)
function loadProducts() {
    const savedProducts = localStorage.getItem('groceryProducts');
    const customProducts = savedProducts ? JSON.parse(savedProducts) : [];
    products = [...customProducts, ...defaultProducts];
}

// Save custom products to localStorage (only user-added ones)
function saveCustomProducts() {
    const customIds = defaultProducts.map(p => p.id);
    const customProducts = products.filter(p => !customIds.includes(p.id));
    localStorage.setItem('groceryProducts', JSON.stringify(customProducts));
}

// Get image URL for a product or cart item
function getProductImage(product) {
    return (product && product.image) ? product.image : PLACEHOLDER_IMAGE;
}

// Add new product to catalog
function addNewProduct(name, price, imageUrl) {
    const maxId = Math.max(...products.map(p => p.id), 0);
    const newProduct = {
        id: maxId + 1,
        name: name.trim(),
        price: parseFloat(price),
        image: (imageUrl && imageUrl.trim()) ? imageUrl.trim() : null
    };
    products.unshift(newProduct);
    saveCustomProducts();
    loadQuickProducts();
    if (searchInput.value.trim()) {
        searchProducts(searchInput.value);
    }
    addItemModal.style.display = 'none';
    addItemForm.reset();
    showNotification('New item added to catalog!');
}

// Initialize
function init() {
    loadProducts();
    updateDateTime();
    setInterval(updateDateTime, 1000);
    loadQuickProducts();
    renderCart();
    
    // Load cart from localStorage if exists
    const savedCart = localStorage.getItem('groceryCart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        renderCart();
    }
}

// Update date and time
function updateDateTime() {
    const now = new Date();
    const dateOptions = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    currentDate.textContent = now.toLocaleDateString('en-US', dateOptions);
    currentTime.textContent = now.toLocaleTimeString('en-US');
}

// Load quick products (first 12 products)
function loadQuickProducts() {
    quickProductsGrid.innerHTML = '';
    products.slice(0, 12).forEach(product => {
        const btn = document.createElement('button');
        btn.className = 'quick-product-btn';
        const imgSrc = getProductImage(product);
        btn.innerHTML = `
            <img src="${imgSrc}" alt="${product.name}" class="product-thumb" onerror="this.src='${PLACEHOLDER_IMAGE}'">
            <span class="product-name">${product.name}</span>
            <span class="product-price">₹${product.price}</span>
        `;
        btn.addEventListener('click', () => addToCart(product.name, product.price, 1, product.image));
        quickProductsGrid.appendChild(btn);
    });
}

// Search products
function searchProducts(query) {
    if (!query.trim()) {
        searchResults.innerHTML = '';
        return;
    }
    
    const filtered = products.filter(p => 
        p.name.toLowerCase().includes(query.toLowerCase())
    );
    
    searchResults.innerHTML = '';
    
    if (filtered.length === 0) {
        searchResults.innerHTML = '<div style="padding: 15px; text-align: center; color: #64748b;">No products found</div>';
        return;
    }
    
    filtered.forEach(product => {
        const div = document.createElement('div');
        div.className = 'search-result-item';
        const imgSrc = getProductImage(product);
        div.innerHTML = `
            <img src="${imgSrc}" alt="${product.name}" class="search-result-thumb" onerror="this.src='${PLACEHOLDER_IMAGE}'">
            <span class="item-name">${product.name}</span>
            <span class="item-price">₹${product.price}</span>
        `;
        div.addEventListener('click', () => {
            addToCart(product.name, product.price, 1, product.image);
            searchInput.value = '';
            searchResults.innerHTML = '';
        });
        searchResults.appendChild(div);
    });
}

// Add item to cart
function addToCart(name, price, quantity, image) {
    if (!name || !price || !quantity || quantity <= 0) {
        alert('Please enter valid product details');
        return;
    }
    
    // Check if item already exists in cart
    const existingItem = cart.find(item => item.name.toLowerCase() === name.toLowerCase());
    
    if (existingItem) {
        existingItem.quantity += parseInt(quantity);
    } else {
        cart.push({
            id: Date.now(),
            name: name,
            price: parseFloat(price),
            quantity: parseInt(quantity),
            image: image || null
        });
    }
    
    // Clear manual entry fields
    productName.value = '';
    productPrice.value = '';
    productQty.value = '1';
    
    saveCart();
    renderCart();
    
    // Show feedback
    showNotification('Item added to cart!');
}

// Remove item from cart
function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    saveCart();
    renderCart();
    showNotification('Item removed from cart');
}

// Update quantity
function updateQuantity(id, change) {
    const item = cart.find(item => item.id === id);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(id);
        } else {
            saveCart();
            renderCart();
        }
    }
}

// Render cart
function renderCart() {
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <div class="empty-cart-icon">🛒</div>
                <div class="empty-cart-text">Your cart is empty</div>
            </div>
        `;
    } else {
        cartItems.innerHTML = cart.map(item => {
            const imgSrc = getProductImage(item);
            return `
            <div class="cart-item">
                <div class="cart-item-info">
                    <img src="${imgSrc}" alt="${item.name}" class="cart-item-thumb" onerror="this.src='${PLACEHOLDER_IMAGE}'">
                    <div class="item-name">${item.name}</div>
                </div>
                <div>₹${item.price.toFixed(2)}</div>
                <div class="item-qty">
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                    <span class="qty-value">${item.quantity}</span>
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                </div>
                <div>₹${(item.price * item.quantity).toFixed(2)}</div>
                <button class="remove-btn" onclick="removeFromCart(${item.id})">×</button>
            </div>
        `;
        }).join('');
    }
    
    updateTotals();
}

// Update totals
function updateTotals() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = subtotal * 0.05; // 5% tax
    const discount = subtotal * (parseFloat(discountPercent.value || 0) / 100);
    const grandTotal = subtotal + tax - discount;
    
    subtotalEl.textContent = `₹${subtotal.toFixed(2)}`;
    taxEl.textContent = `₹${tax.toFixed(2)}`;
    discountAmount.textContent = `₹${discount.toFixed(2)}`;
    grandTotalEl.textContent = `₹${grandTotal.toFixed(2)}`;
}

// Save cart to localStorage
function saveCart() {
    localStorage.setItem('groceryCart', JSON.stringify(cart));
}

// Clear cart
function clearCart() {
    if (cart.length === 0) {
        alert('Cart is already empty');
        return;
    }
    
    if (confirm('Are you sure you want to clear the cart?')) {
        cart = [];
        saveCart();
        renderCart();
        customerName.value = '';
        customerPhone.value = '';
        discountPercent.value = '0';
        showNotification('Cart cleared');
    }
}

// Generate receipt
function generateReceipt() {
    if (cart.length === 0) {
        alert('Cart is empty. Add items before generating receipt.');
        return;
    }
    
    const now = new Date();
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = subtotal * 0.05;
    const discount = subtotal * (parseFloat(discountPercent.value || 0) / 100);
    const grandTotal = subtotal + tax - discount;
    
    invoiceNumber++;
    
    let receiptHTML = `
        <div class="receipt-header">
            <h2>🛒 OM MURUGAN STORES</h2>
            <p>123 Market Street, City</p>
            <p>Phone: +91 98765 43210</p>
            <p>GST No: 22AAAAA0000A1Z5</p>
        </div>
        
        <div class="receipt-info">
            <p><strong>Invoice #:</strong> INV-${invoiceNumber}</p>
            <p><strong>Date:</strong> ${now.toLocaleDateString()} ${now.toLocaleTimeString()}</p>
            ${customerName.value ? `<p><strong>Customer:</strong> ${customerName.value}</p>` : ''}
            ${customerPhone.value ? `<p><strong>Phone:</strong> ${customerPhone.value}</p>` : ''}
        </div>
        
        <div class="receipt-items">
            <div style="border-bottom: 2px solid #000; padding-bottom: 10px; margin-bottom: 10px;">
                <strong>ITEM DETAILS</strong>
            </div>
    `;
    
    cart.forEach(item => {
        receiptHTML += `
            <div class="receipt-item">
                <div>
                    <div><strong>${item.name}</strong></div>
                    <div style="font-size: 0.9em; color: #666;">
                        ${item.quantity} × ₹${item.price.toFixed(2)}
                    </div>
                </div>
                <div><strong>₹${(item.price * item.quantity).toFixed(2)}</strong></div>
            </div>
        `;
    });
    
    receiptHTML += `
        </div>
        
        <div class="receipt-totals">
            <div class="receipt-total-row">
                <span>Subtotal:</span>
                <span>₹${subtotal.toFixed(2)}</span>
            </div>
            <div class="receipt-total-row">
                <span>Tax (5%):</span>
                <span>₹${tax.toFixed(2)}</span>
            </div>
            ${discount > 0 ? `
            <div class="receipt-total-row">
                <span>Discount (${discountPercent.value}%):</span>
                <span>-₹${discount.toFixed(2)}</span>
            </div>
            ` : ''}
            <div class="receipt-total-row receipt-grand-total">
                <span>GRAND TOTAL:</span>
                <span>₹${grandTotal.toFixed(2)}</span>
            </div>
        </div>
        
        <div class="receipt-footer">
            <p><strong>Thank you for shopping with us!</strong></p>
            <p>Please visit again</p>
            <p style="margin-top: 10px; font-size: 0.85em;">
                Items once sold cannot be returned or exchanged
            </p>
        </div>
    `;
    
    receiptContent.innerHTML = receiptHTML;
    receiptModal.style.display = 'block';
}

// Print receipt
function printReceipt() {
    const printWindow = window.open('', '', 'height=600,width=800');
    printWindow.document.write('<html><head><title>Receipt</title>');
    printWindow.document.write('<style>');
    printWindow.document.write(`
        body { font-family: 'Courier New', monospace; padding: 20px; }
        .receipt { max-width: 400px; margin: 0 auto; }
        .receipt-header { text-align: center; margin-bottom: 20px; border-bottom: 2px solid #000; padding-bottom: 15px; }
        .receipt-header h2 { margin: 10px 0; }
        .receipt-header p { margin: 5px 0; }
        .receipt-info p { margin: 5px 0; }
        .receipt-items { margin: 20px 0; }
        .receipt-item { display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px dashed #999; }
        .receipt-totals { border-top: 2px solid #000; padding-top: 15px; margin-top: 15px; }
        .receipt-total-row { display: flex; justify-content: space-between; padding: 8px 0; }
        .receipt-grand-total { font-size: 1.3em; font-weight: bold; border-top: 2px double #000; padding-top: 15px; margin-top: 10px; }
        .receipt-footer { text-align: center; margin-top: 20px; padding-top: 15px; border-top: 2px solid #000; }
    `);
    printWindow.document.write('</style></head><body>');
    printWindow.document.write('<div class="receipt">');
    printWindow.document.write(receiptContent.innerHTML);
    printWindow.document.write('</div></body></html>');
    printWindow.document.close();
    printWindow.print();
    
    // Clear cart after printing
    setTimeout(() => {
        cart = [];
        saveCart();
        renderCart();
        customerName.value = '';
        customerPhone.value = '';
        discountPercent.value = '0';
        receiptModal.style.display = 'none';
        showNotification('Receipt printed! Cart cleared.');
    }, 500);
}

// Show notification
function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #10b981;
        color: white;
        padding: 15px 25px;
        border-radius: 10px;
        box-shadow: 0 4px 6px rgba(0,0,0,0.1);
        z-index: 10000;
        animation: slideInRight 0.3s ease-out;
    `;
    
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease-out';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add animation styles
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from { transform: translateX(400px); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOutRight {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(400px); opacity: 0; }
    }
`;
document.head.appendChild(style);

// Event Listeners
searchInput.addEventListener('input', (e) => searchProducts(e.target.value));
searchBtn.addEventListener('click', () => searchProducts(searchInput.value));

addBtn.addEventListener('click', () => {
    addToCart(
        productName.value.trim(),
        parseFloat(productPrice.value),
        parseInt(productQty.value),
        null
    );
});

// Allow Enter key to add item
productName.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') productPrice.focus();
});

productPrice.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') productQty.focus();
});

productQty.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addBtn.click();
});

discountPercent.addEventListener('input', updateTotals);

clearBtn.addEventListener('click', clearCart);
printBtn.addEventListener('click', generateReceipt);
printReceiptBtn.addEventListener('click', printReceipt);

closeModal.addEventListener('click', () => {
    receiptModal.style.display = 'none';
});

window.addEventListener('click', (e) => {
    if (e.target === receiptModal) {
        receiptModal.style.display = 'none';
    }
    if (e.target === addItemModal) {
        addItemModal.style.display = 'none';
    }
});

// Add New Item modal
addNewItemBtn.addEventListener('click', () => {
    addItemForm.reset();
    imagePreview.innerHTML = '';
    newItemImageFile.value = '';
    addItemModal.style.display = 'block';
});

// Image preview and file handling for Add New Product
const newItemImageInput = document.getElementById('newItemImage');
const newItemImageFile = document.getElementById('newItemImageFile');
const imagePreview = document.getElementById('imagePreview');

function updateImagePreview(src) {
    imagePreview.innerHTML = '';
    if (src) {
        const img = document.createElement('img');
        img.src = src;
        img.alt = 'Preview';
        img.className = 'new-product-preview-img';
        img.onerror = () => { imagePreview.innerHTML = '<span class="preview-error">Invalid image</span>'; };
        imagePreview.appendChild(img);
    }
}

newItemImageInput.addEventListener('input', () => {
    newItemImageFile.value = '';
    const url = newItemImageInput.value.trim();
    updateImagePreview(url || null);
});

newItemImageFile.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) {
        newItemImageInput.value = '';
        updateImagePreview(null);
        return;
    }
    newItemImageInput.value = '';
    const reader = new FileReader();
    reader.onload = (ev) => {
        updateImagePreview(ev.target.result);
    };
    reader.readAsDataURL(file);
});

document.querySelector('.add-item-close').addEventListener('click', () => {
    addItemModal.style.display = 'none';
    imagePreview.innerHTML = '';
    newItemImageFile.value = '';
});

addItemForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('newItemName').value.trim();
    const price = document.getElementById('newItemPrice').value;
    const imageUrl = newItemImageInput.value.trim();
    const file = newItemImageFile.files[0];
    if (!name) {
        alert('Please enter a product name');
        return;
    }
    if (!price || parseFloat(price) < 0) {
        alert('Please enter a valid price');
        return;
    }
    if (file) {
        const reader = new FileReader();
        reader.onload = (ev) => {
            addNewProduct(name, price, ev.target.result);
            imagePreview.innerHTML = '';
        };
        reader.readAsDataURL(file);
    } else {
        addNewProduct(name, price, imageUrl || null);
    }
});

// Initialize app
init();
