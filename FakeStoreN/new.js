const url = "https://fakestoreapi.com/products";
const cardContainer = document.getElementById("cardContainer");
const dataDownload = document.getElementById("dataDownload");
const dataHide = document.getElementById("dataHide");

// Function to show loading state
function showLoading() {
  cardContainer.innerHTML = "<h2>Loading...</h2>";
  cardContainer.style.color = "black";
}

// Function to display data
function displayData(response) {
  cardContainer.innerHTML = "";
  response.forEach((data) => {
    cardContainer.innerHTML += cardBody(data);
  });
}

// Function to handle data fetching
function fetchData() {
  showLoading();
  getData(url)
    .then(displayData)
    .catch((error) => {
      cardContainer.innerHTML = "<h1>Data not found!</h1>";
      cardContainer.style.color = "red";
      console.error(error); // Log the error for debugging
    });
}

// Initial data fetch
fetchData();

// Event listeners
dataHide.addEventListener("click", () => {
  cardContainer.innerHTML = "";
});

dataDownload.addEventListener("click", fetchData);

// Function to create card body
function cardBody(data) {
  return `
    <article id="card">
      <div>
        <img src="${data.image}" alt="${data.title}">
      </div>
      <div>
        <h4>${data.title}</h4>
        <h5>${data.price}</h5>
        <h6>${data.category}</h6>
      </div>
    </article>
  `;
}

// Function to get data from the API
function getData(url) {
  return new Promise((resolve, reject) => {
    const response = new XMLHttpRequest();
    response.open("GET", url);
    response.send();

    response.addEventListener("readystatechange", () => {
      if (response.readyState === 4) {
        if (response.status === 200) {
          resolve(JSON.parse(response.responseText));
        } else {
          reject("Error fetching data: " + response.status);
        }
      }
    });
  });
}
