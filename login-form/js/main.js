var form = document.querySelector("form");
var logoutBtn = document.querySelector(".btn");
var welcomeTxt = document.querySelector(".welcome-txt h1");
var message = document.querySelector(".message");
 
 
function showMessage(text, color) {
  if (message) {
    message.textContent = text;
    message.style.color = color;
  }
}

if (form && document.querySelector('input[placeholder="Enter your name"]')) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    var name = document.querySelector('input[placeholder="Enter your name"]').value;
    var email = document.querySelector('input[placeholder="Enter your email"]').value;
    var password = document.querySelector('input[placeholder="Enter your password"]').value;

    var nameRegex = /^[A-Za-z\s]{3,}$/;
    var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    var passRegex = /^.{6,}$/;

    if (name === "" || email === "" || password === "") {
      showMessage("complete your information", "red");
      return;
    }

    if (!nameRegex.test(name)) {
      showMessage("Write in name at least 3 chraecter", "red");
      return;
    }

    if (!emailRegex.test(email)) {
      showMessage("Email not valid", "red");
      return;
    }

    if (!passRegex.test(password)) {
      showMessage("Password must be at least 6 charcter", "red");
      return;
    }

    var users = JSON.parse(localStorage.getItem("users")) || [];
    var emailFound = users.some(function (u) { return u.email === email });

    if (emailFound) {
      showMessage("This email is signed befor", "red");
      return;
    }

    var newUser = { name: name, email: email, password: password };
    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));

    showMessage("You have been signup successfully", "green");

    setTimeout(function () {
      window.location.href = "login.html";
    }, 1500);
  });
}



if (form && !document.querySelector('input[placeholder="Enter your name"]')) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    var email = document.querySelector('input[placeholder="Enter your email"]').value.trim();
    var password = document.querySelector('input[placeholder="Enter your password"]').value.trim();

    var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    var passRegex = /^.{6,}$/;

    if (email === "" || password === "") {
      showMessage("Complete your information", "red");
      return;
    }

    if (!emailRegex.test(email)) {
      showMessage("This email is not valid", "red");
      return;
    }

    if (!passRegex.test(password)) {
      showMessage("password must be at least 6 charcter", "red");
      return;
    }

    var users = JSON.parse(localStorage.getItem("users")) || [];
    var userFound = users.find(function (u) {
      return u.email === email && u.password === password;
    });

    if (!userFound) {
      showMessage("email or password is not valid", "red");
    } else {
      showMessage("You have been login successfully", "green");
      localStorage.setItem("currentUser", JSON.stringify(userFound));

      setTimeout(function () {
        window.location.href = "home.html";
      }, 1000);
    }
  });
  var signupLink = document.querySelector("a.text");
  if (signupLink) {
    signupLink.addEventListener("click", function () {
      window.location.href = "signup.html";
    });
  }
}




if (welcomeTxt) {
  var currentUser = JSON.parse(localStorage.getItem("currentUser"));

  if (!currentUser) {
    window.location.href = "login.html";
  } else {
    welcomeTxt.textContent = "Welcome " + currentUser.name;
  }

  logoutBtn.addEventListener("click", function () {
    localStorage.removeItem("currentUser");
    window.location.href = "login.html";
  });
}