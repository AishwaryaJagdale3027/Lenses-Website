// Signup Validation
let userdata = JSON.parse(localStorage.getItem("userdata")) || [
  { name: "admin", pass: "admin1234", email: "admin@gmail.com" },
  { name: "aishwarya", pass: "12345", email: "aishu@gmail.com" },
];

let form = document.getElementById("signupform");
form.addEventListener("submit", function (event) {
  event.preventDefault(); // Prevent form submission it check validation first
  // trim remove space before and after
  let username = document.getElementById("fullname").value.trim();
  let useremail = document.getElementById("email").value.trim();
  let userpass = document.getElementById("password").value.trim();
  let userconfirmpass = document
    .getElementById("confirm-password")
    .value.trim();

  if (
    username === "" ||
    userpass === "" ||
    useremail === "" ||
    userconfirmpass === ""
  ) {
    alert("Username and password and email cannot be empty!");
    return;
  }

  let userExists = userdata.some(
    (user) => user.name === username || user.email === useremail,
  );

  if (userExists) {
    alert("Username or Email already exists! Try a different one.");
    return;
  }

  userdata.push({ name: username, email: useremail, pass: userpass });
  localStorage.setItem("userdata", JSON.stringify(userdata));
  alert("Sign Up  successfully!");
  window.location.href = "./Login.html";
});
