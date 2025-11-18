async function loadCart() { 
    
    const container = document.getElementById("cart-container");
    
    try {
        const response = await fetch(CART_API);
        const cart = await response.json();
        
        if (!cart.items || cart.items.length === 0) {
            container.innerHTML = `<h2>Your cart is empty</h2>`;
            return;
        }
        
        container.innerHTML = `<div class="cart-items">
        ${cart.items.map((item) => `
            <div class="cart-item">
            <h3>${item.productName}</h3>
            <p>Price: $${item.price}</p>
            <p>Quantity: ${item.quantity}</p>
            <button class="remove-btn" onclick="removeItem(${item.productId})">Remove</button>
            </div>
            `
        ).join("")}
        
        </div>
        <div class="cart-total">
        <h2>Total: $${cart.total}</h2>
        <button class="checkout-btn">Checkout</button>
        </div>
        `;
    } 
    
    catch (error) {
        container.innerHTML = `<p>Error loading cart</p>`;
        console.error(error);
    }
}

async function removeItem(productId) { 
    await fetch($,{CART_API}/remove/$,{productId}, { method: "DELETE", });

    loadCart();
}
loadCart();
