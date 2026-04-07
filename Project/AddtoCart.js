// Run when page loads
document.addEventListener("DOMContentLoaded", function () {
  displayCartItems();

  const buyBtn = document.getElementById("buy-now");

  if (buyBtn) {
    buyBtn.addEventListener("click", function () {
      let isLoggedIn = localStorage.getItem("isLoggedIn");

      if (isLoggedIn === "true") {
        let cart = getCart();
        localStorage.setItem("checkoutItems", JSON.stringify(cart));

        window.location.href = "payment.html";
      } else {
        alert("Please login first!");

        //  REDIRECT BACK TO CART AFTER LOGIN
        localStorage.setItem("redirectAfterLogin", "AddToCart.html");

        window.location.href = "Login.html";
      }
    });
  }
});

// display cart items
function displayCartItems() {
  const container = document.getElementById("cart-container");
  if (!container) return;

  const cart = getCart();
  let htmlContent = "";

  if (cart.length === 0) {
    container.innerHTML =
      "<h2 style='color:#30364f; text-align:center;'>Oops !! Your Cart is Empty!</h2>";

    const total = document.getElementById("total-bill");
    if (total) total.innerText = "₹0.00";

    return;
  }

  cart.forEach((item, index) => {
    const price = Number(item.price) || 0;
    const quantity = Number(item.quantity) || 0;

    htmlContent += `
      <div class="imges">
        <i class="fa-solid fa-xmark cut-icon"
           onclick="removeProduct(${index})"></i>

        <img src="${item.image || ""}" alt="${item.name}">

        <div class="imgprop">
          <p class="img-description">${item.description || ""}</p>

          <div>
            <i class="fa-solid fa-indian-rupee-sign"></i> 
            ${price * quantity}.00
          </div>

          <div>
            Quantity: 
            <span>${quantity}</span>
          </div>

          <button class="btn-add" onclick="increaseQty(${index})">+</button>
          <button class="btn-add" onclick="decreaseQty(${index})">-</button>
        </div>
      </div>
    `;
  });

  container.innerHTML = htmlContent;
  updateTotalBill();
}

// update total bill
function updateTotalBill() {
  const totalElement = document.getElementById("total-bill");
  if (!totalElement) return;

  const total = getTotal();
  totalElement.innerText = `₹${total}.00`;
}

// increase quantity
function increaseQty(index) {
  let cart = getCart();
  if (cart[index]) {
    cart[index].quantity = (Number(cart[index].quantity) || 0) + 1;
    saveCart(cart);
    updateCartCounter();
    displayCartItems();
  }
}

// decrease quantity
function decreaseQty(index) {
  let cart = getCart();
  if (!cart[index]) return;

  if (cart[index].quantity > 1) {
    cart[index].quantity = Number(cart[index].quantity) - 1;
  } else {
    cart.splice(index, 1);
  }

  saveCart(cart);
  updateCartCounter();
  displayCartItems();
}

// remove product
function removeProduct(index) {
  let cart = getCart();
  cart.splice(index, 1);
  saveCart(cart);
  updateCartCounter();
  displayCartItems();
}
