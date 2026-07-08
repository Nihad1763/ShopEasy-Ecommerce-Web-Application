const PAYMENT_URL = "http://localhost:8080/payments";

let editingPaymentId = null;

/* ==============================
        PAGE LOAD
============================== */

window.onload = function () {

    loadPayments();

};

/* ==============================
        LOAD PAYMENTS
============================== */

async function loadPayments() {

    try {

        const response = await fetch(PAYMENT_URL);

        const payments = await response.json();

        displayPayments(payments);

    }

    catch (error) {

        console.log(error);

    }

}

/* ==============================
        SAVE / UPDATE PAYMENT
============================== */

async function makePayment() {

    const paymentType =
        document.getElementById("paymentType").value;

    const amount =
        document.getElementById("amount").value;

    const paymentStatus =
        document.getElementById("paymentStatus").value;

    if (paymentType === "" || amount === "") {

        alert("Please fill all fields.");

        return;

    }

    const payment = {

        paymentType,

        amount: parseFloat(amount),

        paymentStatus

    };

    let method = "POST";

    if (editingPaymentId != null) {

        payment.id = editingPaymentId;

        method = "PUT";

    }

    try {

        const response = await fetch(PAYMENT_URL, {

            method: method,

            headers: {

                "Content-Type": "application/json"

            },

            body: JSON.stringify(payment)

        });

        const message = await response.text();

        alert(message);

        clearForm();

        loadPayments();

    }

    catch (error) {

        console.log(error);

    }

}

/* ==============================
        DISPLAY PAYMENTS
============================== */

function displayPayments(payments) {

    let output = "";

    if (payments.length === 0) {

        output =
        "<h2 class='no-product'>No Payments Found</h2>";

    }

    else {

        payments.forEach(payment => {

            output += `

            <div class="payment-card">

                <h2>${payment.paymentType}</h2>

                <p>

                <strong>Amount :</strong>

                ₹${payment.amount}

                </p>

                <p>

                <strong>Status :</strong>

                ${payment.paymentStatus}

                </p>

                <div class="payment-buttons">

                    <button

                    onclick="editPayment(${payment.id})">

                    Edit

                    </button>

                    <button

                    class="delete-btn"

                    onclick="deletePayment(${payment.id})">

                    Delete

                    </button>

                </div>

            </div>

            `;

        });

    }

    document.getElementById("paymentContainer").innerHTML = output;

}

/* ==============================
        EDIT PAYMENT
============================== */

async function editPayment(id) {

    try {

        const response =
        await fetch(PAYMENT_URL + "/" + id);

        const payment =
        await response.json();

        editingPaymentId = payment.id;

        document.getElementById("paymentType").value =
        payment.paymentType;

        document.getElementById("amount").value =
        payment.amount;

        document.getElementById("paymentStatus").value =
        payment.paymentStatus;

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    }

    catch (error) {

        console.log(error);

    }

}

/* ==============================
        DELETE PAYMENT
============================== */

async function deletePayment(id) {

    if (!confirm("Delete this payment?"))

        return;

    try {

        await fetch(PAYMENT_URL + "/" + id, {

            method: "DELETE"

        });

        loadPayments();

    }

    catch (error) {

        console.log(error);

    }

}

/* ==============================
        CLEAR FORM
============================== */

function clearForm() {

    editingPaymentId = null;

    document.getElementById("paymentType").value = "";

    document.getElementById("amount").value = "";

    document.getElementById("paymentStatus").value = "Success";

}