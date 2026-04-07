const eyeGlasses = [
  {
    id: 101,
    name: "Lenskart Air",
    image: "/Project/images/eyeglass/eyeglass1.jpg",
    description: "with Free Anti-Glare lenses",
    ratings: 3.8,
    price: 800,
  },
  {
    id: 102,
    name: "John Jacobs",
    image: "/Project/images/eyeglass/eyeglass2.jpg",
    description: "with Free Anti-Glare lenses",
    ratings: 4.0,
    price: 1000,
  },
  {
    id: 103,
    name: "Vincent Chase",
    image: "/Project/images/eyeglass/eyeglass3.jpg",
    description: "with Free Anti-Glare lenses",
    ratings: 4.2,
    price: 2000,
  },
  {
    id: 104,
    name: "Lenskart Air",
    image: "/Project/images/eyeglass/eyeglass4.jpg",
    description: "with Free Anti-Glare lenses",
    ratings: 4.3,
    price: 2500,
  },
  {
    id: 105,
    name: "John Jacobs",
    image: "/Project/images/eyeglass/eyeglass5.jpg",
    description: "with Free Anti-Glare lenses",
    ratings: 4.1,
    price: 2000,
  },
  {
    id: 106,
    name: "Vincent Chase",
    image: "/Project/images/eyeglass/eyeglass6.jpg",
    description: "with Free Anti-Glare lenses",
    ratings: 4.4,
    price: 3000,
  },
  {
    id: 107,
    name: "John Jacobs",
    image: "/Project/images/eyeglass/eyeglass7.jpg",
    description: "with Free Anti-Glare lenses",
    ratings: 4.5,
    price: 3500,
  },
  {
    id: 108,
    name: "Lenskart Air",
    image: "/Project/images/eyeglass/eyeglass8.jpg",
    description: "with Free Anti-Glare lenses",
    ratings: 3.9,
    price: 1500,
  },
  {
    id: 109,
    name: "Lenskart Air",
    image: "/Project/images/eyeglass/eyeglass9.jpg",
    description: "with Free Anti-Glare lenses",
    ratings: 4.2,
    price: 2000,
  },
];

document.addEventListener("DOMContentLoaded", function () {
  displayEyeGlasses();
  // refreshCartIndicator();
  updateCartCounter();
});

function displayEyeGlasses() {
  let categoryEyeGlasses = document.getElementById("eye-glass");
  let htmlContent = "";

  eyeGlasses.forEach((glasses) => {
    htmlContent += `
      <div class="eyeglass-images">
        <img src="${glasses.image}" class="eyeglass-img">
        <div class="img-prop">
          <h3 class="img-name">${glasses.name}</h3>
          <p class="img-description">${glasses.description}</p>
          <div class="star-container">⭐ ${glasses.ratings}</div>
          <div><i class="fa-solid fa-indian-rupee-sign"></i> ${glasses.price}.00</div>
          <button class="btn-add" onclick='addToCart(${JSON.stringify(glasses)})'>Add To Cart</button>
        </div>
      </div>
    `;
  });

  categoryEyeGlasses.innerHTML = htmlContent;
}

// displayEyeGlasses();
