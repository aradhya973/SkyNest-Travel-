document.addEventListener("DOMContentLoaded", function () {

    // Login page var already login asel tar home la pathav
    if (
        localStorage.getItem("login") === "true" &&
        window.location.pathname.includes("login.html")
    ) {
        window.location.href = "index.html";
    }

    const loginForm = document.getElementById("loginForm");

    if (loginForm) {

        loginForm.addEventListener("submit", function (e) {

            e.preventDefault();

            const username = document.getElementById("username").value.trim();
            const email = document.getElementById("email").value.trim();
            const password = document.getElementById("password").value.trim();

            if (username === "" || email === "" || password === "") {
                alert("Please fill all fields.");
                return;
            }

            // Save Login Details
            localStorage.setItem("username", username);
            localStorage.setItem("email", email);
            localStorage.setItem("login", "true");

            alert("Login Successful!");

            window.location.href = "index.html";

        });

    }

});


// Logout Function
function logout() {

    if (confirm("Are you sure you want to logout?")) {

        localStorage.removeItem("username");
        localStorage.removeItem("email");
        localStorage.removeItem("login");

        alert("Logged Out Successfully!");

        window.location.href = "login.html";
    }

}