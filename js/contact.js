// ===== 1. Language ar Currency dropdown =====

document.querySelectorAll(".top-bar .dropdown").forEach(function (dropdown) {
  let button = dropdown.querySelector("button");

  dropdown.querySelectorAll(".dropdown-item").forEach(function (item) {
    item.addEventListener("click", function (event) {
      event.preventDefault();                 // page jeno upore na jay
      button.textContent = item.textContent;  // button-er lekha bodlano
    });
  });
});


// ===== 2. Login form =====
const loginForm = document.getElementById("loginForm");
const loginError = document.getElementById("loginError");
loginForm.noValidate = true;   // browser-er nijer warning bondho

loginForm.addEventListener("submit", function (event) {

  // ---- STEP 1: page reload bondho, value pora ----
  event.preventDefault();

  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value;

  loginError.style.color = "red";
  loginError.textContent = "";          // ager message muche fela

  // ---- STEP 2: khali ghor check ----
  if (username === "") {
    loginError.textContent = "Username or email is required";
    return;                             // ekhanei theme jao
  }
  if (password === "") {
    loginError.textContent = "Password is required";
    return;
  }

  // ---- STEP 3: password check ----
  if (password.length < 6) {
    loginError.textContent = "Password must be at least 6 characters";
    return;
  }

  // ---- sob thik ----
  loginError.style.color = "green";
  loginError.textContent = "Welcome, " + username + "! Form is valid.";
});

// Chokh button: password dekhano / lukano
document.getElementById("eyeButton").addEventListener("click", function () {
  const passwordInput = document.getElementById("password");

  if (passwordInput.type === "password") {
    passwordInput.type = "text";
    document.getElementById("eyeLine").style.display = "none";
  } else {
    passwordInput.type = "password";
    document.getElementById("eyeLine").style.display = "";
  }
});


// ===== 3. Contact form =====
const contactForm = document.getElementById("contactForm");
const contactError = document.getElementById("contactError");
contactForm.noValidate = true;

contactForm.addEventListener("submit", function (event) {

  // ---- STEP 1: page reload bondho, value pora ----
  event.preventDefault();

  const name = document.getElementById("cName").value.trim();
  const email = document.getElementById("cEmail").value.trim();

  contactError.style.color = "red";
  contactError.textContent = "";

  // ---- STEP 2: khali ghor check ----
  if (name === "") {
    contactError.textContent = "Name is required";
    return;
  }
  if (email === "") {
    contactError.textContent = "Email is required";
    return;
  }

  // ---- STEP 3: email check ----
  if (!email.includes("@") || !email.includes(".")) {
    contactError.textContent = "Enter a valid email, like name@mail.com";
    return;
  }

  // ---- sob thik ----
  contactError.style.color = "green";
  contactError.textContent = "Thank you, " + name + "! Form is valid.";
  contactForm.reset();
});