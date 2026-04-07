const sunGlasses = [
  {
    id: 301,
    name: "Lenskart Air",
    image: "/Project/images/sunglass/sun1.jpg",
    description: "with Free Anti-Glare lenses",
    ratings: 3.8,
    price: 5000,
  },
  {
    id: 302,
    name: "John Jacobs",
    image: "/Project/images/sunglass/sun2.jpg",
    description: "with Free Anti-Glare lenses",
    ratings: 4.8,
    price: 4000,
  },
  {
    id: 303,
    name: "Vincent Chase",
    image: "/Project/images/sunglass/sun3.jpg",
    description: "with Free Anti-Glare lenses",
    ratings: 4.9,
    price: 2000,
  },
  {
    id: 304,
    name: "Lenskart Air",
    image: "/Project/images/sunglass/sun4.jpg",
    description: "with Free Anti-Glare lenses",
    ratings: 3.5,
    price: 2500,
  },
  {
    id: 305,
    name: "John Jacobs",
    image: "/Project/images/sunglass/sun5.jpg",
    description: "with Free Anti-Glare lenses",
    ratings: 4.0,
    price: 2000,
  },
  {
    id: 306,
    name: "Vincent Chase",
    image: "/Project/images/sunglass/sun6.jpg",
    description: "with Free Anti-Glare lenses",
    ratings: 4.5,
    price: 3000,
  },
  {
    id: 307,
    name: "John Jacobs",
    image: "/Project/images/sunglass/sun8.jpg",
    description: "with Free Anti-Glare lenses",
    ratings: 4.7,
    price: 3500,
  },
  {
    id: 308,
    name: "Lenskart Air",
    image: "/Project/images/sunglass/sun9.jpg",
    description: "with Free Anti-Glare lenses",
    ratings: 4.8,
    price: 1500,
  },
  {
    id: 309,
    name: "Lenskart Air",
    image: "/Project/images/sunglass/sun7.jpg",
    description: "with Free Anti-Glare lenses",
    ratings: 4.7,
    price: 2000,
  },
];

document.addEventListener("DOMContentLoaded", function () {
  displaySunGlasses();
  updateCartCounter();
});

function displaySunGlasses() {
  let cateorySunGlasses = document.getElementById("sun-glass");
  let htmlContent = "";

  sunGlasses.forEach((glasses) => {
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
  cateorySunGlasses.innerHTML = htmlContent; // Inject HTML dynamically
}
// displaySunGlasses();
