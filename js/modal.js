// HTML theke element gulo dhora
const modal = document.getElementById("modalID");
const emailBox = modal.querySelector("input[type='email']");
const passBox = modal.querySelector("input[type='password']");
const loginButton = modal.querySelector(".btn-success");

// error dekhanor jonno ekta line banano
const errorLine = document.createElement("p");
modal.querySelector("form").appendChild(errorLine);

loginButton.addEventListener("click", function () {

  // ---- STEP 1: value pora ----
  const email = emailBox.value.trim();
  const password = passBox.value;

  errorLine.style.color = "red";
  errorLine.textContent = "";

  // ---- STEP 2: khali ghor check ----
  if (email === "") {
    errorLine.textContent = "Email is required";
    return;
  }
  if (password === "") {
    errorLine.textContent = "Password is required";
    return;
  }

  // ---- STEP 3: email check ----
  if (!email.includes("@") || !email.includes(".")) {
    errorLine.textContent = "Enter a valid email, like name@mail.com";
    return;
  }

  // ---- STEP 4: password check ----
  if (password.length < 6) {
    errorLine.textContent = "Password must be at least 6 characters";
    return;
  }

  // ---- sob thik ----
  errorLine.style.color = "green";
  errorLine.textContent = "Login successful! (demo)";
});