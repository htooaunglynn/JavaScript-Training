let url = "../data/store.json";

async function getData(url) {
  let response = await fetch(url);

  if (response.status === 404) {
    throw new Error("Error");
  }

  return response.json();
}

getData(url)
  .then((response) => {
    console.log(response);
  })
  .catch((error) => {
    console.log(error.message);
  });
