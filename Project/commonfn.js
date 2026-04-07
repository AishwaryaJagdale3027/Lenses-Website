// function addToCart(index, proCategory) {
//   let cart = JSON.parse(localStorage.getItem("cart")) || [];
//   const product = proCategory[index];
//   const existingProductIndex = cart.findIndex((item) => item.id === product.id); // Check if product already exists in cart

//   if (existingProductIndex > -1) {
//     // Product already exists, increase quantity
//     cart[existingProductIndex].quantity += 1;
//   } else {
//     // Product does not exist, add it to the cart with quantity 1
//     const productToAdd = { ...product, quantity: 1 }; // Create a new object with quantity
//     cart.push(productToAdd);
//   }

//   Get cart from localStorage
function getCart() {
  return JSON.parse(localStorage.getItem("cart")) || [];
}

//   Save cart to localStorage
function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
}

//   Update cart counter 
function updateCartCounter() {
  let cart = getCart();

  let count = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);

  document.querySelectorAll(".cart-Counter").forEach((el) => {
    el.innerText = count;
  });
}

//   Add itrm  to cart 
function addToCart(product) {
  // ensure unique product
  if (!product.id) {
    console.error("Product must have unique ID");
    return;
  }

  let cart = getCart();

  let existing = cart.find((item) => item.id === product.id);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  saveCart(cart);
  updateCartCounter();
}

//   Remove item completely
function removeFromCart(index) {
  let cart = getCart();

  cart.splice(index, 1);

  saveCart(cart);
  updateCartCounter();
}

//   Increase quantity
function increaseQty(index) {
  let cart = getCart();

  if (cart[index]) {
    cart[index].quantity += 1;
  }

  saveCart(cart);
  updateCartCounter();
}

//   Decrease quantity
function decreaseQty(index) {
  let cart = getCart();

  if (!cart[index]) return;

  if (cart[index].quantity > 1) {
    cart[index].quantity -= 1;
  } else {
    cart.splice(index, 1);
  }

  saveCart(cart);
  updateCartCounter();
}

//   Get total price
function getTotal() {
  let cart = getCart();

  return cart.reduce((sum, item) => {
    return sum + item.price * (item.quantity || 1);
  }, 0);
}

//logout function
function logout() {
  localStorage.removeItem("isLoggedIn");
  localStorage.removeItem("currentUser");

  // clear cart
  localStorage.removeItem("cart");

  window.location.href = "Home.html";
}

function checkAuthUI() {
  const loginBtn = document.querySelector(".login");
  const logoutBtn = document.querySelector(".logout");

  if (localStorage.getItem("isLoggedIn") === "true") {
    if (loginBtn) loginBtn.style.display = "none";
    if (logoutBtn) logoutBtn.style.display = "inline-block";
  } else {
    if (loginBtn) loginBtn.style.display = "inline-block";
    if (logoutBtn) logoutBtn.style.display = "none";
  }
}

//  Auto run on every page load
document.addEventListener("DOMContentLoaded", function () {
  updateCartCounter();
  checkAuthUI();
  clearCartAfterPayment();
});

// ================= CLEAR CART AFTER PAYMENT =================
function clearCartAfterPayment() {
  if (localStorage.getItem("paymentSuccess") === "true") {
    localStorage.removeItem("cart");
    localStorage.removeItem("checkoutItems");

    localStorage.removeItem("paymentSuccess");

    updateCartCounter();
  }
}
