let url = "https://fakestoreapi.com/products";
let cardContainer = document.getElementById("cardContainer");
let dataDownload = document.getElementById("dataDownload");
let dataHide = document.getElementById("dataHide");
let h4 = document.getElementsByTagName("h4");
let search = document.getElementById("search");

codeRef();

dataDownload.addEventListener("click", codeRef);

function codeRef() {
  // Optional: Show a loading state to the user
  cardContainer.innerHTML = "<h2>Loading...</h2>";
  cardContainer.style.color = "black";

  getData(url)
    .then((response) => {
      // It's good practice to clear the container before adding new content
      cardContainer.innerHTML = "";

      response.forEach((data) => {
        cardContainer.innerHTML += cardBody(data);
      });

      search.addEventListener("keyup", () => {
        for (const key in h4) {
          let textValue = h4[key].innerText.toLowerCase();
          if (textValue.indexOf(search.value.toLowerCase()) > -1) {
            h4[key].parentElement.parentElement.style.display = "";
            console.log(h4[key].parentElement.parentElement);
          } else {
            h4[key].parentElement.parentElement.style.display = "none";
          }
        }
      });
    })
    .catch((error) => {
      cardContainer.innerHTML = "<h1>Data not found!</h1>";
      // cardContainer.style.margin = "auto";
      cardContainer.style.color = "red";
    });

  dataHide.addEventListener("click", () => {
    cardContainer.innerHTML = "";
  });
}

function cardBody(data) {
  return `
    <article id="card">
                    <div>
                        <img src="${data.image}" alt="title">
                    </div>
                    <div>
                        <h4>${data.title}</h4>
                        <h5>${data.price}</h5>
                        <h6>${data.category}</h6>
                    </div>
                </article>
  `;
}

function getData(url) {
  return new Promise((resolve, reject) => {
    let response = new XMLHttpRequest();

    response.open("GET", url);
    response.send();

    response.addEventListener("readystatechange", () => {
      if (response.readyState === 4) {
        if (response.status === 200) {
          resolve(JSON.parse(response.responseText));
        } else {
          reject("Nothing!");
        }
      }
    });
  });
}
