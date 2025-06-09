let url = "../data/todo.json";
let heading = document.getElementsByTagName("h1")[0];

fetch(url)
  .then((response) => {
    if (response.status === 404) {
      throw new Error("Wrong URL");
    }
    return response.json();
  })
  .then((response) => {
    heading.innerText = "Success";
    heading.style.color = "green";
    console.log(response);
  })
  .catch((error) => {
    heading.innerText = error.message;
    heading.style.color = "red";
  });
