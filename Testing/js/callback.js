/**
 * ! the fundamental difference between responseText and response lies in the data type of the returned value.
 * 
 * @responseText
 * The responseText property returns the entire response from the server as a string of text. 
 * This is always the case, regardless of the actual data format the server sends (e.g., JSON, XML, HTML). 
 * In your provided code, request.responseText will contain the JSON data from the URL as a single, unparsed string.
 * To use this data as a JavaScript object, you would need to manually parse it using JSON.parse()
 * 
 * @response
 * The response property, on the other hand, 
 * provides the response body in a format determined 
 * by the responseType property you set on the XMLHttpRequest object. 
 * This can be more convenient as it can automatically handle parsing for you.
 * 
 * * Key Difference
 * ! responseText 
 * % This property always returns the response from the server as a string. 
 * % If the server sends JSON, you get a JSON string. 
 * % If it sends HTML, you get an HTML string. 
 * % You are responsible for parsing this string into a more usable format if needed (e.g., using JSON.parse()).
 * 
 * ! response
 * % This property's data type is dynamic.
 * % It depends on the value you set for the XMLHttpRequest object's responseType property. 
 * % This can save you the step of manual parsing.
 */

let url = "../data/todo.json";
let heading = document.getElementsByTagName("h1")[0];

function getData(url, callback) {
    let request = new XMLHttpRequest();

    request.open('GET', url);
    request.send();

    request.addEventListener('readystatechange', () => {
        if (request.readyState === 4) {
            if (request.status === 200) {
                callback(request.response, undefined);
            } else {
                callback(undefined, 'Something Wrong');
            }
        }
    });
}

getData(url, (response, error) => {
    if (response !== undefined) {
        console.log(JSON.parse(response));
        heading.innerHTML = 'Success';
        heading.style.color = 'green';

    } else {
        console.log(error);
        heading.innerHTML = 'Something Wrong!';
        heading.style.color = 'red';
    }
});