// Signup

const signupForm = document.getElementById("signupForm");

if (signupForm) {
  signupForm.addEventListener("submit", (e) => {
    e.preventDefault();

    let user = {
      name: document.getElementById("name").value,
      email: document.getElementById("email").value,
      password: document.getElementById("password").value,
    };

    localStorage.setItem("user", JSON.stringify(user));
    alert("Account created successfully");
    window.location = "index.html";

  });
}

// Login
const loginForm = document.getElementById("loginForm");
if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
        e.preventDefault();
        let email = document.getElementById("loginEmail").value;
        let password = document.getElementById("loginPassword").value;
        let user = JSON.parse(localStorage.getItem("user"));

        if (
            user &&
            user.email === email &&
            user.password === password
        ) {
            // ADD STEP 1 HERE
            localStorage.setItem("token", "abc123");
            window.location.href = "index.html";
        } else {
            alert("Invalid Credentials");
        }
    });
}

// Dashboard

if (document.getElementById("username")) {
  let user = JSON.parse(localStorage.getItem("user"));
  document.getElementById("username").innerHTML = user.name;
}

function logout() {
  localStorage.clear();
  window.location = "index.html";
}

// Show/Hide Password

const togglePassword = document.getElementById("togglePassword");

if (togglePassword) {

    togglePassword.addEventListener("click", () => {

        const passwordInput =
            document.getElementById("loginPassword");

        if (passwordInput.type === "password") {

            passwordInput.type = "text";

            togglePassword.classList.remove("fa-eye");
            togglePassword.classList.add("fa-eye-slash");

        } else {

            passwordInput.type = "password";

            togglePassword.classList.remove("fa-eye-slash");
            togglePassword.classList.add("fa-eye");

        }

    });

}

const authBtn = document.getElementById("authBtn");

if (authBtn) {

    if (localStorage.getItem("token")) {
        authBtn.innerText = "Logout";
    } else {
        authBtn.innerText = "Login";
    }

    authBtn.addEventListener("click", () => {

        if (localStorage.getItem("token")) {

            localStorage.removeItem("token");
            authBtn.innerText = "Login";

            window.location.href = "login.html";

        } else {

            window.location.href = "login.html";

        }

    });

}
function logout() {
    localStorage.removeItem("token");
    window.location.href = "login.html";
}