const USER_API = "http://localhost:8080/users";

/*=====================================
        REGISTER USER
=====================================*/

async function registerUser() {

    const name =
        document.getElementById("name").value.trim();

    const email =
        document.getElementById("email").value.trim();

    const password =
        document.getElementById("password").value.trim();

    /*------------ Validation ------------*/

    if (name === "" || email === "" || password === "") {

        alert("Please fill all the fields.");

        return;

    }

    if (password.length < 6) {

        alert("Password must contain at least 6 characters.");

        return;

    }

    try {

        /*------------ Check Existing Users ------------*/

        const response = await fetch(USER_API);

        const users = await response.json();

        const emailExists = users.find(user =>
            user.email.toLowerCase() === email.toLowerCase()
        );

        if (emailExists) {

            alert("This email is already registered.");

            return;

        }

        /*------------ Create User Object ------------*/

        const user = {

            name: name,

            email: email,

            password: password

        };

        /*------------ Save User ------------*/

        const saveResponse = await fetch(USER_API, {

            method: "POST",

            headers: {

                "Content-Type": "application/json"

            },

            body: JSON.stringify(user)

        });

        const message = await saveResponse.text();

        alert(message);

        clearForm();

        alert("Registration Successful!");

        window.location.href = "login.html";

    }

    catch (error) {

        console.error(error);

        alert("Unable to connect to the server.");

    }

}

/*=====================================
        CLEAR FORM
=====================================*/

function clearForm() {

    document.getElementById("name").value = "";

    document.getElementById("email").value = "";

    document.getElementById("password").value = "";

}