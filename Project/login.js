// Validation of login

var btn = document.getElementById("login-btn");

btn.addEventListener("click", function (event) {
  event.preventDefault();

  const username = document
    .querySelector("input[name='username']")
    .value.trim();

  const password = document
    .querySelector("input[name='password']")
    .value.trim();

  if (username === "" || password === "") {
    alert("Username and password cannot be empty!");
    return;
  }

  let userdata = JSON.parse(localStorage.getItem("userdata")) || [];

  let userFound = userdata.find(
    (u) => u.name === username && u.pass === password,
  );

  if (userFound) {
    alert("Login successful!");

    // LOGIN STATE SET
    localStorage.setItem("isLoggedIn", "true");

    // OPTIONAL (store user)
    localStorage.setItem("currentUser", username);

    // check if user came from another page
    let redirectPage = localStorage.getItem("redirectAfterLogin");

    if (redirectPage) {
      localStorage.removeItem("redirectAfterLogin");
      window.location.href = redirectPage; // go back to cart
    } else {
      window.location.href = "./FrontPage.html"; // default page
    }
  } else {
    alert("Invalid username or password!");
  }
});
