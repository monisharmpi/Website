// ===== 1. Language ar Currency dropdown =====
// Upore-r bar-er sob dropdown khuje ber kora
document.querySelectorAll(".top-bar .dropdown").forEach(function (dropdown) {
  let button = dropdown.querySelector("button");

  dropdown.querySelectorAll(".dropdown-item").forEach(function (item) {
    item.addEventListener("click", function (event) {
      event.preventDefault();                 // page jeno upore na jay
      button.textContent = item.textContent;  // button-er lekha bodlano
    });
  });
});


// ===== 2. Login button =====
let loginButton = document.querySelector("#modalID .btn-success");
let emailInput = document.querySelector("#modalID input[type='email']");
let passwordInput = document.querySelector("#modalID input[type='password']");

loginButton.addEventListener("click", function () {
  if (emailInput.value === "" || passwordInput.value === "") {
    alert("Email ar password duitai likhun");
  } else if (!emailInput.checkValidity()) {
    alert("Sothik email likhun");
  } else if (passwordInput.value.length < 6) {
    alert("Password kompokkhe 6 okkhorer hote hobe");
  } else {
    alert("Login form thik ache! (demo)");
  }
});


// ===== 3. Contact form =====
let contactForm = document.querySelector(".col-lg-7 form");

contactForm.addEventListener("submit", function (event) {
  event.preventDefault();  // page reload bondho kora

  let name = contactForm.querySelector("input[type='text']").value;
  alert("Dhonnobad " + name + "! Form-ti thik vabe puron hoyeche. (demo)");

  contactForm.reset();     // form khali kora
});


// ===== 4. Subscribe form =====
let subscribeForm = document.querySelector(".bg-light-subtle form");

subscribeForm.addEventListener("submit", function (event) {
  event.preventDefault();

  let email = subscribeForm.querySelector("input").value;

  if (email === "") {
    alert("Age apnar email likhun");
  } else {
    alert("Subscribe demo thik ache: " + email);
    subscribeForm.reset();
  }
});