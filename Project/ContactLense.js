const contactLense = [
  {
    id: 201,
    name: "Lenskart Air",
    image: "/Project/images/contactlense/contact1.jpg",
    description: "with Free Anti-Glare lenses",
    ratings: 4.8,
    price: 5000,
  },
  {
    id: 202,
    name: "John Jacobs",
    image: "/Project/images/contactlense/contact2.jpg",
    description: "with Free Anti-Glare lenses",
    ratings: 4.6,
    price: 4000,
  },
  {
    id: 203,
    name: "Vincent Chase",
    image: "/Project/images/contactlense/contact3.jpg",
    description: "with Free Anti-Glare lenses",
    ratings: 4.5,
    price: 2000,
  },
  {
    id: 204,
    name: "Lenskart Air",
    image: "/Project/images/contactlense/contact4.jpg",
    description: "with Free Anti-Glare lenses",
    ratings: 4.5,
    price: 2500,
  },
  {
    id: 205,
    name: "John Jacobs",
    image: "/Project/images/contactlense/contact5.jpg",
    description: "with Free Anti-Glare lenses",
    ratings: 4.6,
    price: 2000,
  },
  {
    id: 206,
    name: "Vincent Chase",
    image: "/Project/images/contactlense/contact6.jpg",
    description: "with Free Anti-Glare lenses",
    ratings: 4.4,
    price: 3000,
  },
  {
    id: 207,
    name: "John Jacobs",
    image: "/Project/images/contactlense/contact7.jpg",
    description: "with Free Anti-Glare lenses",
    ratings: 4.0,
    price: 3500,
  },
  {
    id: 208,
    name: "Lenskart Air",
    image: "/Project/images/contactlense/contat8.jpg",
    description: "with Free Anti-Glare lenses",
    ratings: 4.6,
    price: 1500,
  },
  {
    id: 209,
    name: "Lenskart Air",
    image: "/Project/images/contactlense/contact9.jpg",
    description: "with Free Anti-Glare lenses",
    ratings: 4.8,
    price: 2000,
  },
];

document.addEventListener("DOMContentLoaded", function () {
  displayContactLense();
  // refreshCartIndicator();
  updateCartCounter();
});

function displayContactLense() {
  let cateoryContactLense = document.getElementById("contact-lense");
  let htmlContent = "";

  contactLense.forEach((glasses) => {
    htmlContent += `
        <div class="eyeglass-images">
            <img src ="${glasses.image}" class="eyeglass-img">
            <div class="img-prop">
                <p class="img-name">${glasses.name}</p>
                <p class="img-description">${glasses.description}</p>
                <div class="star-container">⭐${glasses.ratings}</div>
                <div><i class="fa-solid fa-indian-rupee-sign"></i> ${glasses.price}.00</div>
                <button class="btn-add" onclick='addToCart(${JSON.stringify(glasses)})'>Add To Cart</button>
            </div>
        </div>
        `;
  });
  cateoryContactLense.innerHTML = htmlContent; // Inject HTML dynamically
}
// displayContactLense();
