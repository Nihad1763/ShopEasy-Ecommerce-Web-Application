const ORDER_URL = "http://localhost:8080/orders";
const CART_URL = "http://localhost:8080/cart";

/*=====================================
        PAGE LOAD
=====================================*/

window.onload = function () {

    loadTotalAmount();

    loadOrders();

};

/*=====================================
    LOAD TOTAL FROM CART
=====================================*/

async function loadTotalAmount() {

    try {

        const response = await fetch(CART_URL);

        const cart = await response.json();

        let total = 0;

        cart.forEach(item => {

            total += item.total;

        });

        document.getElementById("totalAmount").value = total;

    }

    catch (error) {

        console.log(error);

    }

}

/*=====================================
        PLACE ORDER
=====================================*/

async function placeOrder() {

    const customerName =
        document.getElementById("customerName").value;

    const address =
        document.getElementById("address").value;

    const mobile =
        document.getElementById("mobile").value;

    const totalAmount =
        parseFloat(document.getElementById("totalAmount").value);

    const status =
        document.getElementById("status").value;

    if (customerName == "" ||
        address == "" ||
        mobile == "") {

        alert("Please fill all fields.");

        return;

    }

    const order = {

        customerName,

        address,

        mobile,

        totalAmount,

        status

    };

    try {

        const response = await fetch(ORDER_URL, {

            method: "POST",

            headers: {

                "Content-Type": "application/json"

            },

            body: JSON.stringify(order)

        });

        const message = await response.text();

        alert(message);

        clearForm();

        loadOrders();

    }

    catch (error) {

        console.log(error);

        alert("Unable to place order.");

    }

}

/*=====================================
        LOAD ORDERS
=====================================*/

async function loadOrders() {

    try {

        const response = await fetch(ORDER_URL);

        const orders = await response.json();

        displayOrders(orders);

    }

    catch (error) {

        console.log(error);

    }

}

/*=====================================
        DISPLAY ORDERS
=====================================*/

function displayOrders(orders) {

    let output = "";

    if (orders.length == 0) {

        output =
        "<h2 class='no-product'>No Orders Available</h2>";

    }

    else {

        orders.forEach(order => {

            output += `

            <div class="order-card">

                <h2>${order.customerName}</h2>

                <p>

                <strong>Address :</strong>

                ${order.address}

                </p>

                <p>

                <strong>Mobile :</strong>

                ${order.mobile}

                </p>

                <p>

                <strong>Total :</strong>

                ₹${order.totalAmount}

                </p>

                <p>

                <strong>Status :</strong>

                ${order.status}

                </p>

                <div class="order-buttons">

                    <button
                    onclick="editOrder(${order.id})">

                    Edit

                    </button>

                    <button
                    class="delete-btn"
                    onclick="deleteOrder(${order.id})">

                    Delete

                    </button>

                </div>

            </div>

            `;

        });

    }

    document.getElementById("orderContainer").innerHTML = output;

}

/*=====================================
        EDIT ORDER
=====================================*/

async function editOrder(id) {

    const response =
    await fetch(ORDER_URL + "/" + id);

    const order =
    await response.json();

    document.getElementById("customerName").value =
    order.customerName;

    document.getElementById("address").value =
    order.address;

    document.getElementById("mobile").value =
    order.mobile;

    document.getElementById("totalAmount").value =
    order.totalAmount;

    document.getElementById("status").value =
    order.status;

    deleteOrder(id);

}

/*=====================================
        DELETE ORDER
=====================================*/

async function deleteOrder(id) {

    if (!confirm("Delete this order?"))

        return;

    try {

        await fetch(ORDER_URL + "/" + id, {

            method: "DELETE"

        });

        loadOrders();

    }

    catch (error) {

        console.log(error);

    }

}

/*=====================================
        CLEAR FORM
=====================================*/

function clearForm() {

    document.getElementById("customerName").value = "";

    document.getElementById("address").value = "";

    document.getElementById("mobile").value = "";

}