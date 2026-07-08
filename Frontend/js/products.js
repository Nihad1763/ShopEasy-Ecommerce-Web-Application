const API_URL = "http://localhost:8080/products";
const CART_URL = "http://localhost:8080/cart";

let allProducts = [];

/* ================================
      LOAD PRODUCTS
================================ */

window.onload = function () {

    loadProducts();

};

async function loadProducts() {

    try {

        const response = await fetch(API_URL);

        allProducts = await response.json();

        displayProducts(allProducts);

    }

    catch (error) {

        console.log(error);

        document.getElementById("productContainer").innerHTML =
            "<h2>Unable to load products.</h2>";

    }

}

/* ================================
      DISPLAY PRODUCTS
================================ */

function displayProducts(products) {

    let output = "";

    products.forEach(product => {

        output += `

        <div class="product-card">

            <img src="${product.image}" alt="${product.name}">

            <div class="product-details">

                <h2>${product.name}</h2>

                <h4>${product.category}</h4>

                <p>${product.description}</p>

                <h3>₹${product.price}</h3>

                <p>

                    Available :

                    ${product.quantity}

                </p>

                <div class="product-buttons">

                    <button

                    onclick="addToCart(${product.id},
                    '${product.name}',
                    ${product.price})">

                    Add To Cart

                    </button>

                </div>

            </div>

        </div>

        `;

    });

    document.getElementById("productContainer").innerHTML = output;

}

/* ================================
      SEARCH PRODUCT
================================ */

function searchProduct() {

    const value = document
        .getElementById("search")
        .value
        .toLowerCase();

    const filtered = allProducts.filter(product =>

        product.name.toLowerCase().includes(value) ||

        product.category.toLowerCase().includes(value)

    );

    displayProducts(filtered);

}

/* ================================
      ADD TO CART
================================ */

async function addToCart(id, name, price) {

    const cartItem = {

        productId: id,

        productName: name,

        price: price,

        quantity: 1,

        total: price

    };

    try {

        const response = await fetch(CART_URL, {

            method: "POST",

            headers: {

                "Content-Type": "application/json"

            },

            body: JSON.stringify(cartItem)

        });

        const message = await response.text();

        alert(message);

    }

    catch (error) {

        console.log(error);

        alert("Unable to Add Product");

    }

}