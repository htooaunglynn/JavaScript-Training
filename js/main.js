/**
 * * The Core Problem: Asynchronous Execution
 *  * getData(url) is Called: Your getData(url) function is executed.
 *  * XMLHttpRequest is Created: It creates a new XMLHttpRequest object.
 *  * request.open() and request.send() are Called: It configures the request and sends it off to the server at "https://jsonplaceholder.typicode.com/todos".
 *  * addEventListener is Set Up: You add a readystatechange event listener. This tells the browser, "When the state of this request changes in the future, please run this function."
 *  * getData Finishes Immediately: Right after sending the request and setting up the listener, the getData function reaches its end. Crucially, it does not wait for the request to finish. Since there is no explicit return statement in the main body of the getData function, it implicitly returns undefined.
 *  * console.log Executes: console.log() is called immediately with the return value from step 5, which is undefined.
 *  * The Request Completes Later: Sometime later (a few milliseconds or more), the server responds. The readystatechange event fires, the state becomes 4 (DONE), the status is 200 (OK), and your callback function inside the addEventListener is finally executed. However, the return request.response; inside this inner function doesn't return a value to the original getData call. It's too late; getData has already finished and returned undefined.
 *  */

let url = "https://jsonplaceholder.typicode.com/todos";

function usePromise(url) {
    return new Promise((resolve, reject) => {
        let request = new XMLHttpRequest();

        request.open('GET', url);
        request.send();

        request.addEventListener('readystatechange', () => {
            if (request.readyState === 4) {
                if (request.status === 200) {
                    resolve(request.response);
                } else {
                    reject('Error');
                }
            }
        });
    });
}

function useCallback(url, callback) {
    let request = new XMLHttpRequest();

    request.open('GET', url);
    request.send();

    request.addEventListener('readystatechange', () => {
        if (request.readyState === 4) {
            if (request.status === 200) {
                // Instead of returning, call the callback with the data
                callback(null, request.responseText); // First argument is for error
            } else {
                // Call the callback with an error message
                callback('Error fetching data', null);
            }
        }
    });
}

// Call getData and provide a callback function
useCallback(url, (error, data) => {
    if (error) {
        console.error(error);
    } else {
        // Now you have the data!
        // We need to parse it since responseText is a string.
        const jsonData = JSON.parse(data);
        console.log(jsonData);
    }
});


// Using the Promise
usePromise(url)
    .then(data => console.log(data))
    .catch(error => console.log(error));