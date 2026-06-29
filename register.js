const form = document.querySelector("#registerForm");

form.addEventListener("submit", (e) => {

    e.preventDefault();

    const name = document.querySelector("#name").value.trim();
    const email = document.querySelector("#email").value.trim();
    const password = document.querySelector("#password").value;
    const confirmPassword = document.querySelector("#confirmPassword").value;

    // Validation
    if (name === "" || email === "" || password === "" || confirmPassword === "") {
        alert("Please fill all fields.");
        return;
    }

    if (password !== confirmPassword) {
        alert("Passwords do not match.");
        return;
    }

    // Get all users
    let users = JSON.parse(localStorage.getItem("users")) || [];

    // Check if email already exists
    const userExists = users.some((user) => user.email === email);

    if (userExists) {
        alert("This email is already registered.");
        return;
    }

    // Create new user
    const newUser = {
        name,
        email,
        password
    };

    // Add user
    users.push(newUser);

    // Save users
    localStorage.setItem("users", JSON.stringify(users));

    alert("Registration Successful!");

    // Clear form
    form.reset();

    // Go to login page
    window.location.href = "index.html";

});