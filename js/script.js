
const form = document.getElementById("auth-form");

const nameGroup = document.getElementById("name-group");
const nameInput = document.getElementById("name");

const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");

const submitBtn = document.getElementById("submit-btn");
const formTitle = document.getElementById("form-title");
const formSubtitle = document.getElementById("form-subtitle");

const switchMode = document.getElementById("switch-mode");
const switchLabel = document.getElementById("switch-label");

const togglePassword = document.getElementById("toggle-password");

let isSignup = false;

// Show and Hide Password

togglePassword.addEventListener("click", function () {

    if (passwordInput.type === "password") {
        passwordInput.type = "text";
        togglePassword.innerText = "Hide";
    }
    else {
        passwordInput.type = "password";
        togglePassword.innerText = "Show";
    }

});

// Switch Login and Signup

switchMode.addEventListener("click", function (e) {

    e.preventDefault();

    isSignup = !isSignup;

    if (isSignup) {

        formTitle.innerText = "Create Account";
        formSubtitle.innerText = "Join TravelGo today.";

        nameGroup.style.display = "block";

        submitBtn.innerText = "Sign Up";

        switchLabel.innerText = "Already have an account?";
        switchMode.innerText = "Login";

    }
    else {

        formTitle.innerText = "Welcome Back!";
        formSubtitle.innerText = "Login to continue your journey.";

        nameGroup.style.display = "none";

        submitBtn.innerText = "Login";

        switchLabel.innerText = "Don't have an account?";
        switchMode.innerText = "Sign Up";

    }

});

// Login and Signup Functionality

form.addEventListener("submit", function (e) {

    e.preventDefault();

    const email = emailInput.value.trim();
    const password = passwordInput.value;
    const name = nameInput.value.trim();

    // Get saved users

    let users = JSON.parse(
        localStorage.getItem("travelUsers")
    ) || [];

    if (isSignup) {

        if (!name) {
            alert("Please enter your name.");
            return;
        }

        const exists = users.find(user =>
            user.email === email
        );

        if (exists) {
            alert("Account already exists. Please Login.");
            return;
        }

        users.push({
            name: name,
            email: email,
            password: password
        });

        localStorage.setItem(
            "travelUsers",
            JSON.stringify(users)
        );

        alert("Account created successfully!");

        isSignup = false;
        form.reset();

        switchMode.click();

    }

    else {

        const user = users.find(user =>
            user.email === email &&
            user.password === password
        );

        if (user) {

            localStorage.setItem(
                "loggedInUser",
                JSON.stringify({
                    name: user.name,
                    email: user.email
                })
            );

            alert("Login Successful! Welcome " + user.name);

            window.location.href = "home.html";

        }
        else {

            alert("Invalid Email or Password!");

        }

    }

});
