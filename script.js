const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const email = document.getElementById("email").value.trim();

    const password = document.getElementById("password").value;

    if (email === "" || password === "") {

        alert("Please enter email and password.");

    } else {

        alert("Login page is working successfully!");

        console.log("Email:", email);

    }

});