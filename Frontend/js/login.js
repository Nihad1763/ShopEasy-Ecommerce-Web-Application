const USER_URL = "http://localhost:8080/users";

/*=================================
            LOGIN
=================================*/

async function loginUser() {

    const email = document
        .getElementById("email")
        .value
        .trim();

    const password = document
        .getElementById("password")
        .value
        .trim();

    if (email === "" || password === "") {

        alert("Please enter Email and Password.");

        return;

    }

    try {

        const response = await fetch(USER_URL);

        const users = await response.json();

        const user = users.find(u =>

            u.email === email &&

            u.password === password

        );

        if (user) {

            alert("Login Successful!");

            // Store logged-in user
            localStorage.setItem("loggedInUser", JSON.stringify(user));

            // Go to Home Page
            window.location.href = "index.html";

        }

        else {

            alert("Invalid Email or Password.");

        }

    }

    catch (error) {

        console.log(error);

        alert("Unable to connect to server.");

    }

}

/*=================================
        CHECK LOGIN
=================================*/

function getLoggedInUser() {

    return JSON.parse(localStorage.getItem("loggedInUser"));

}

/*=================================
            LOGOUT
=================================*/

function logoutUser() {

    localStorage.removeItem("loggedInUser");

    alert("Logged Out Successfully");

    window.location.href = "login.html";

}