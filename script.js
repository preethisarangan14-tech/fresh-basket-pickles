
const products = [
    // FRUITS - 7 PRODUCTS
    {
    id: 1,
    name: "Fresh Papaya",
    category: "Fruits",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQmnFwRM21zsB61PKi4GYvLBSrBuoDZ0Y1cMV0hv-nsQw&s=10",
    prices: { "500g": 80, "1kg": 150 }

    },
    {
        id: 2, name: "Red Apple", category: "Fruits",
        image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=500",
        prices: { "500g": 100, "1kg": 190 }
    },
    {
        id: 3, name: "Orange", category: "Fruits",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRspcUwlDh20Ra5oF5XCkh1CiSbQQy9f0ilf6vEznHgPQ&s=10",
        prices: { "500g": 60, "1kg": 110 }
    },
    {
        id: 4, name: "Green Grapes", category: "Fruits",
        image: "https://images.unsplash.com/photo-1537640538966-79f369143f8f?w=500",
        prices: { "500g": 70, "1kg": 130 }
    },
    {
        id: 5, name: "Banana", category: "Fruits",
        image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=500",
        prices: { "500g": 40, "1kg": 75 }
    },
    {
        id: 6, name: "Pineapple", category: "Fruits",
        image: "https://healthiersteps.com/wp-content/uploads/2021/02/ripe-pineapple.jpg",
        prices: { "500g": 55, "1kg": 100 }
    },
    {
        id: 7, name: "Watermelon", category: "Fruits",
        image: "https://images.unsplash.com/photo-1563114773-84221bd62daa?w=500",
        prices: { "500g": 25, "1kg": 45 }
    },

    // VEGETABLES - 7 PRODUCTS
    {
        id: 8, name: "Carrot", category: "Vegetables",
        image: "https://images.unsplash.com/photo-1445282768818-728615cc910a?w=500",
        prices: { "500g": 35, "1kg": 65 }
    },
    {
        id: 9, name: "Tomato", category: "Vegetables",
        image: "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=500",
        prices: { "500g": 30, "1kg": 55 }
    },
    {
        id: 10, name: "Broccoli", category: "Vegetables",
        image: "https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=500",
        prices: { "500g": 70, "1kg": 130 }
    },
    {
        id: 11, name: "Potato", category: "Vegetables",
        image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=500",
        prices: { "500g": 25, "1kg": 45 }
    },
    {
        id: 12, name: "Red Onion", category: "Vegetables",
        image: "https://images.unsplash.com/photo-1508747703725-719777637510?w=500",
        prices: { "500g": 30, "1kg": 55 }
    },
    {
        id: 13, name: "Cucumber", category: "Vegetables",
        image: "https://images.unsplash.com/photo-1604977042946-1eecc30f269e?w=500",
        prices: { "500g": 25, "1kg": 45 }
    },
    {
        id: 14, name: "Beetroot", category: "Vegetables",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRHUqcaRjiTZOoA9uZoge_0-rDVujhzQiuRHOGiUsHzTA&s=10",
        prices: { "500g": 35, "1kg": 65 }
    },

    // PICKLES - 6 PRODUCTS
    {
        id: 15, name: "Mango Pickle", category: "Pickles",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTBtak6FgtDSc8PnIZ_dqLarLTaLOYNKR7uyReY_DNF4w&s=10",
        prices: { "100g": 149, "250g": 299, "500g": 549 }
    },
    {
        id: 16, name: "Lemon Pickle", category: "Pickles",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRhi1tzmTjL5FpZhD3VRaZ8tkjTz5jg0kkgeFRujWwLfA&s=10",
        prices: { "100g": 99, "250g": 199, "500g": 349 }
    },
    {
        id: 17, name: "Tomato Pickle", category: "Pickles",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQaQB9s_lu0pigB7m4HeTT2vkVnkr2wTIj4JZiD1te3Jw&s",
        prices: { "100g": 119, "250g": 229, "500g": 399 }
    },
    {
        id: 18, name: "Garlic Pickle", category: "Pickles",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQy9yTpPYOef61nIqBrwpYOxjkAVRHS_1nMJfx_R_mwg&s=10",
        prices: { "100g": 129, "250g": 249, "500g": 449 }
    },
    {
        id: 19, name: "Mixed Vegetable Pickle", category: "Pickles",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTMLGxkwIWRDbWcLdJfDq3004nQaK-PWdecWlSWXWPHIQ&s=10",
        prices: { "100g": 139, "250g": 269, "500g": 499 }
    },
    {
        id: 20, name: "Green Chilli Pickle", category: "Pickles",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTtZKdXbRyj-mxJZuCWz-u0I7RUvmmqe9JFECwB3s8lKw&s=10",
        prices: { "100g": 109, "250g": 209, "500g": 379 }
    }
];

let cart = [];

// SAVE AND LOAD ORDERS
let orders = JSON.parse(localStorage.getItem("freshBasketOrders")) || [];

// PAGE NAVIGATION

function showPage(pageId) {

    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    document.getElementById(pageId).classList.add("active");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    if (pageId === "cart") {
        updateCart();
    }

    if (pageId === "myOrders") {
        displayMyOrders();
    }
}

// DISPLAY PRODUCTS

function displayProducts(category = "All") {

    const productList = document.getElementById("productList");
    productList.innerHTML = "";

    const filtered = category === "All"
        ? products
        : products.filter(p => p.category === category);

    filtered.forEach(product => {

        const card = document.createElement("div");
        card.className = "product-card";

        const img = document.createElement("img");
        img.src = product.image;
        img.alt = product.name;

        const title = document.createElement("h3");
        title.textContent = product.name;

        const categoryText = document.createElement("p");
        categoryText.textContent = product.category;

        const select = document.createElement("select");

        Object.entries(product.prices).forEach(([size, price]) => {
            const option = document.createElement("option");
            option.value = size;
            option.textContent = size + " - ₹" + price;
            select.appendChild(option);
        });

        const addButton = document.createElement("button");
        addButton.className = "add-btn";
        addButton.textContent = "Add to Cart";

        addButton.onclick = () => {
            addToCart(product.id, select.value);
        };

        const buyButton = document.createElement("button");
        buyButton.className = "buy-btn";
        buyButton.textContent = "Buy Now";

        buyButton.onclick = () => {
            buyNow(product.id, select.value);
        };

        card.append(
            img,
            title,
            categoryText,
            select,
            addButton,
            buyButton
        );

        productList.appendChild(card);
    });
}

// FILTER

function filterProducts(category) {
    displayProducts(category);
}

// ADD TO CART

function addToCart(id, size) {

    const product = products.find(p => p.id === id);

    const existing = cart.find(item =>
        item.id === id && item.size === size
    );

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({
            id: id,
            name: product.name,
            image: product.image,
            size: size,
            price: product.prices[size],
            quantity: 1
        });
    }

    updateCart();
    alert(product.name + " added to cart!");
}

// BUY NOW

function buyNow(id, size) {

    const product = products.find(p => p.id === id);

    cart = [{
        id: id,
        name: product.name,
        image: product.image,
        size: size,
        price: product.prices[size],
        quantity: 1
    }];

    updateCart();
    openCheckout();
}

// UPDATE CART

function updateCart() {

    const cartItems = document.getElementById("cartItems");
    cartItems.innerHTML = "";

    let total = 0;
    let count = 0;

    cart.forEach((item, index) => {

        const itemTotal = item.price * item.quantity;

        total += itemTotal;
        count += item.quantity;

        const div = document.createElement("div");
        div.className = "cart-item";

        const details = document.createElement("span");
        details.textContent =
            `${item.name} (${item.size}) × ${item.quantity} = ₹${itemTotal}`;

        const remove = document.createElement("button");
        remove.textContent = "Remove";

        remove.onclick = () => {
            cart.splice(index, 1);
            updateCart();
        };

        div.append(details, remove);
        cartItems.appendChild(div);
    });

    document.getElementById("cartCount").textContent = count;

    document.getElementById("cartTotal").textContent =
        "Total: ₹" + total;
}

// CHECKOUT

function openCheckout() {

    if (cart.length === 0) {
        alert("Please add products to your cart!");
        return;
    }

    const total = cart.reduce((sum, item) =>
        sum + item.price * item.quantity, 0
    );

    document.getElementById("checkoutTotal").textContent =
        "Total Amount: ₹" + total;

    document.getElementById("checkoutModal").style.display = "flex";
}

function closeCheckout() {
    document.getElementById("checkoutModal").style.display = "none";
}


// PLACE ORDER AND SAVE ORDER

document.getElementById("checkoutForm").addEventListener("submit", function(e) {

    e.preventDefault();

    const name = document.getElementById("customerName").value;
    const phone = document.getElementById("customerPhone").value;
    const email = document.getElementById("customerEmail").value;
    const address = document.getElementById("customerAddress").value;
    const payment = document.getElementById("paymentMethod").value;
    const message = document.getElementById("orderMessage").value;

    const total = cart.reduce((sum, item) =>
        sum + item.price * item.quantity, 0
    );

    // Generate Order ID
    const orderId = "FB" + Date.now();

    // Create New Order
    const newOrder = {
        orderId: orderId,
        customerName: name,
        phone: phone,
        email: email,
        address: address,
        paymentMethod: payment,
        message: message,
        items: cart.map(item => ({ ...item })),
        total: total,
        date: new Date().toLocaleString(),
        status: "Order Placed"
    };

    // Save Order
    orders.push(newOrder);

    localStorage.setItem(
        "freshBasketOrders",
        JSON.stringify(orders)
    );

    // Show Success Message
    document.getElementById("successMessage").textContent =
        "Thank you " + name +
        "! Your order ID is " + orderId +
        ". Your total amount is ₹" + total +
        ". Your order has been received.";

    // Close Checkout
    closeCheckout();

    // Open Success Modal
    document.getElementById("successModal").style.display = "flex";

    // Clear Cart
    cart = [];
    updateCart();

    // Reset Form
    document.getElementById("checkoutForm").reset();

});


// DISPLAY MY ORDERS

function displayMyOrders() {

    const orderList = document.getElementById("myOrdersList");

    orderList.innerHTML = "";

    if (orders.length === 0) {

        orderList.innerHTML =
            "<h2>No orders yet!</h2><p>Your purchased products will appear here.</p>";

        return;
    }

    [...orders].reverse().forEach(order => {

        const card = document.createElement("div");
        card.className = "order-card";

        const heading = document.createElement("h2");
        heading.textContent = "Order ID: " + order.orderId;

        const customer = document.createElement("p");
        customer.textContent = "Customer: " + order.customerName;

        const date = document.createElement("p");
        date.textContent = "Order Date: " + order.date;

        const status = document.createElement("p");
        status.textContent = "Status: " + order.status;
        status.className = "order-status";

        const productHeading = document.createElement("h3");
        productHeading.textContent = "Purchased Products:";

        card.append(heading, customer, date, status, productHeading);

        order.items.forEach(item => {

            const productDiv = document.createElement("div");
            productDiv.className = "ordered-product";

            const img = document.createElement("img");

            const productData = products.find(p => p.id === item.id);

            img.src = item.image || (productData ? productData.image : "");
            img.alt = item.name;
            img.className = "ordered-product-img";

            const details = document.createElement("div");
            details.className = "ordered-product-details";

            const name = document.createElement("h3");
            name.textContent = item.name;

            const size = document.createElement("p");
            size.textContent = "Size: " + item.size;

            const quantity = document.createElement("p");
            quantity.textContent = "Quantity: " + item.quantity;

            const price = document.createElement("p");
            price.textContent =
                "Price: ₹" + (item.price * item.quantity);

            details.append(name, size, quantity, price);

            productDiv.append(img, details);

            card.appendChild(productDiv);
        });

        const total = document.createElement("h3");
        total.textContent = "Total Amount: ₹" + order.total;

        card.appendChild(total);

        orderList.appendChild(card);
    });
}

// CONTACT FORM

document.getElementById("contactForm").addEventListener("submit", function(e) {

    e.preventDefault();

    alert("Thank you! Your message has been submitted.");

    this.reset();
});

// FINISH ORDER

function finishOrder() {

    document.getElementById("successModal").style.display = "none";

    showPage("myOrders");
}
// UPI PAYMENT QR CODE

document.getElementById("paymentMethod").addEventListener("change", function() {

    const upiSection = document.getElementById("upiSection");

    if (this.value === "UPI") {
        upiSection.style.display = "block";
    } else {
        upiSection.style.display = "none";
    }

});


// SEASONAL OFFER PRODUCTS

const seasonalOfferProducts = {

    Winter: {
        Fruits: ["Orange", "Green Grapes"],
        Vegetables: ["Carrot", "Broccoli", "Beetroot"],
        Pickles: ["Lemon Pickle", "Mixed Vegetable Pickle"]
    },

    Summer: {
        Fruits: ["Watermelon", "Pineapple"],
        Vegetables: ["Cucumber"],
        Pickles: ["Mango Pickle"]
    },

    Monsoon: {
        Fruits: ["Fresh Papaya", "Pineapple"],
        Vegetables: ["Tomato", "Beetroot"],
        Pickles: ["Tomato Pickle", "Green Chilli Pickle"]
    }

};


// GET CURRENT SEASON

function getCurrentSeason() {

    const month = new Date().getMonth();

    if ([10, 11, 0, 1].includes(month)) {
        return "Winter";
    }

    if ([2, 3, 4, 5].includes(month)) {
        return "Summer";
    }

    return "Monsoon";
}


// DISPLAY CATEGORY OFFERS

function showOfferProducts(category) {

    const offerProducts = document.getElementById("offerProducts");
    offerProducts.innerHTML = "";

    let discount = 0;

    if (category === "Fruits") {
    discount = 10;
}
else if (category === "Vegetables") {
    discount = 15;
}
else if (category === "Pickles") {
    discount = 12;
}

    // GET CURRENT SEASON PRODUCTS

    const currentSeason = getCurrentSeason();

    const seasonalNames =
        seasonalOfferProducts[currentSeason][category];

    const filteredProducts = products.filter(product =>
        product.category === category &&
        seasonalNames.includes(product.name)
    );

    // NO SEASONAL PRODUCTS

    if (filteredProducts.length === 0) {

        offerProducts.innerHTML =
            "<h2>No seasonal products available currently!</h2>";

        return;
    }

    // DISPLAY SEASONAL PRODUCTS

    filteredProducts.forEach(product => {

        const card = document.createElement("div");
        card.className = "product-card";

        const img = document.createElement("img");
        img.src = product.image;
        img.alt = product.name;

        const name = document.createElement("h3");
        name.textContent = product.name;

        const offer = document.createElement("h3");
        offer.textContent = discount + "% OFF";

        card.append(img, name, offer);

        Object.entries(product.prices).forEach(([size, price]) => {

            const newPrice = Math.round(
                price - (price * discount / 100)
            );

            const priceText = document.createElement("p");

            priceText.textContent =
                size + " - ₹" + newPrice +
                " (Original: ₹" + price + ")";

            card.appendChild(priceText);
        });

        offerProducts.appendChild(card);
    });

    offerProducts.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

}
