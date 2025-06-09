// Constants
const API_URL = "https://fakestoreapi.com/products";
const cardContainer = document.getElementById("cardContainer");
const dataDownload = document.getElementById("dataDownload");
const dataHide = document.getElementById("dataHide");
const search = document.getElementById("search");

// Initialize the application
initializeApp();

// Event Listeners
dataDownload.addEventListener("click", fetchAndDisplayProducts);
dataHide.addEventListener("click", () => {
  cardContainer.innerHTML = "";
});

/**
 * Initializes the application by fetching and displaying products
 */
async function initializeApp() {
  await fetchAndDisplayProducts();
}

/**
 * Fetches products from the API and displays them in the container
 */
async function fetchAndDisplayProducts() {
  try {
    showLoadingState();
    const products = await fetchProducts();
    displayProducts(products);
    setupSearchFunctionality();
  } catch (error) {
    showErrorState(error);
  }
}

/**
 * Shows a loading state in the container
 */
function showLoadingState() {
  cardContainer.innerHTML = "<h2>Loading...</h2>";
  cardContainer.style.color = "black";
}

/**
 * Shows an error state in the container
 * @param {Error} error - The error that occurred
 */
function showErrorState(error) {
  cardContainer.innerHTML = "<h1>Error loading products!</h1>";
  cardContainer.style.color = "red";
  console.error("Error fetching products:", error);
}

/**
 * Fetches products from the API
 * @returns {Promise<Array>} Array of product objects
 */
async function fetchProducts() {
  const response = await fetch(API_URL);
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  return response.json();
}

/**
 * Displays products in the container
 * @param {Array} products - Array of product objects
 */
function displayProducts(products) {
  cardContainer.innerHTML = "";
  products.forEach((product) => {
    cardContainer.innerHTML += createProductCard(product);
  });
}

/**
 * Creates a product card HTML string
 * @param {Object} product - Product object
 * @returns {string} HTML string for the product card
 */
function createProductCard(product) {
  return `
    <article class="product-card">
      <div class="product-image">
        <img src="${product.image}" alt="${product.title}">
      </div>
      <div class="product-details">
        <h4>${product.title}</h4>
        <h5>$${product.price}</h5>
        <h6>${product.category}</h6>
      </div>
    </article>
  `;
}

/**
 * Sets up the search functionality
 */
function setupSearchFunctionality() {
  const productCards = document.querySelectorAll(".product-card");

  search.addEventListener("keyup", () => {
    const searchTerm = search.value.toLowerCase();

    productCards.forEach((card) => {
      const title = card.querySelector("h4").innerText.toLowerCase();
      card.style.display = title.includes(searchTerm) ? "" : "none";
    });
  });
}
