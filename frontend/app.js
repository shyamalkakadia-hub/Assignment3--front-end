// Fetch products
async function loadProducts() {
    const res = await fetch(API_URL);
    const products = await res.json();
    
    const list = document.getElementById("productList");
    list.innerHTML = "";
    
    products.forEach(p => {
        const card = document.createElement("div");
        card.className = "card";
        card.innerHTML = `
        <img src="${p.image}" alt="${p.name}" />
        <h3>${p.name}</h3>
        <p>${p.description}</p>
        <p><strong>$${p.price}</strong></p>
       <button class="addBtn" onclick='addToCart(${JSON.stringify(p)})'>Add to Cart</button>`;
       list.appendChild(card);
    });
}


// Local cart
let cart = JSON.parse(localStorage.getItem("cart") || "[]");
document.getElementById("cartCount").innerText = cart.length;


function addToCart(product) {
    cart.push(product);
    localStorage.setItem("cart", JSON.stringify(cart));
    document.getElementById("cartCount").innerText = cart.length;
    alert("Added to cart!");
}


function goToCart() {
    window.location.href = "cart.html";
}


loadProducts();