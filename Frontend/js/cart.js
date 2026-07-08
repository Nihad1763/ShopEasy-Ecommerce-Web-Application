const CART_URL = "http://localhost:8080/cart";

let cartItems = [];

/* ===============================
        LOAD CART
================================ */

window.onload = function () {

    loadCart();

};

async function loadCart() {

    try {

        const response = await fetch(CART_URL);

        cartItems = await response.json();

        displayCart();

    }

    catch (error) {

        console.log(error);

        document.getElementById("cartContainer").innerHTML =
        "<h2>Unable to load cart.</h2>";

    }

}

/* ===============================
        DISPLAY CART
================================ */

function displayCart() {

    let output = "";

    let grandTotal = 0;

    if(cartItems.length === 0){

        document.getElementById("cartContainer").innerHTML =

        "<h2 class='no-product'>Your Cart is Empty</h2>";

        document.getElementById("grandTotal").innerHTML = "0";

        return;

    }

    cartItems.forEach(item => {

        grandTotal += item.total;

        output += `

        <div class="cart-card">

            <div class="cart-details">

                <h2>${item.productName}</h2>

                <h3>₹ ${item.price}</h3>

                <p>

                    Quantity : ${item.quantity}

                </p>

                <h4>

                    Total : ₹ ${item.total}

                </h4>

            </div>

            <div class="cart-buttons">

                <button

                onclick="increaseQuantity(${item.id})">

                +

                </button>

                <button

                onclick="decreaseQuantity(${item.id})">

                -

                </button>

                <button

                class="delete-btn"

                onclick="deleteItem(${item.id})">

                Delete

                </button>

            </div>

        </div>

        `;

    });

    document.getElementById("cartContainer").innerHTML = output;

    document.getElementById("grandTotal").innerHTML = grandTotal;

}

/* ===============================
    INCREASE QUANTITY
================================ */

async function increaseQuantity(id){

    const item = cartItems.find(c => c.id === id);

    item.quantity++;

    item.total = item.quantity * item.price;

    await updateCart(item);

}

/* ===============================
    DECREASE QUANTITY
================================ */

async function decreaseQuantity(id){

    const item = cartItems.find(c => c.id === id);

    if(item.quantity > 1){

        item.quantity--;

        item.total = item.quantity * item.price;

        await updateCart(item);

    }

}

/* ===============================
        UPDATE CART
================================ */

async function updateCart(item){

    try{

        await fetch(CART_URL,{

            method:"PUT",

            headers:{

                "Content-Type":"application/json"

            },

            body:JSON.stringify(item)

        });

        loadCart();

    }

    catch(error){

        console.log(error);

    }

}

/* ===============================
        DELETE ITEM
================================ */

async function deleteItem(id){

    if(!confirm("Delete this item?"))

    return;

    try{

        await fetch(CART_URL + "/" + id,{

            method:"DELETE"

        });

        loadCart();

    }

    catch(error){

        console.log(error);

    }

}

/* ===============================
        PLACE ORDER
================================ */

function goToOrder(){

    if(cartItems.length===0){

        alert("Your cart is empty.");

        return;

    }

    window.location.href="orders.html";

}