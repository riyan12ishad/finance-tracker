const form = document.querySelector("#loginForm");

form.addEventListener("submit", (e) => {

    e.preventDefault();

    const email = document.querySelector("#email").value.trim();
    const password = document.querySelector("#password").value;

    // Get all registered users
    const users = JSON.parse(localStorage.getItem("users")) || [];

    // Find matching user
    const currentUser = users.find((user) => {
        return user.email === email && user.password === password;
    });

    if (!currentUser) {
        alert("Invalid email or password.");
        return;
    }

    // Save login state
    localStorage.setItem("isLoggedIn", "true");
    localStorage.setItem("currentUser", JSON.stringify(currentUser));

    alert(`Welcome ${currentUser.name}!`);

    // Redirect to dashboard
    window.location.href = "dashboard.html";

});