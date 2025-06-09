let url = "../data/store.json";
let heading = document.getElementsByTagName('h1')[0];

function getData(url) {
    return new Promise((resolve, reject) => {
        let response = new XMLHttpRequest();

        response.open("GET", url);
        response.send();

        response.addEventListener("readystatechange", () => {
            if (response.readyState === 4) {
                if (response.status === 200) {
                    resolve(response.responseText);
                } else {
                    reject("Something Error Occur");
                }
            }
        });
    });
}

getData(url)
    .then((response) => {
        console.log(response);
        heading.innerHTML = 'Success';
        heading.style.color = 'green';
    })
    .catch((error) => {
        console.log(error);
        heading.innerHTML = 'Wrong';
        heading.style.color = 'red';
    });
