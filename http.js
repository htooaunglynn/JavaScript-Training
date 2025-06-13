const http = require("http");

const server = http.createServer((request, response) => {
  response.write("<h1>Hello World!</h1>");
  response.end();
});

server.listen("3000", "localhost", () => {
  console.log("Server is running on port 3000.");
  console.log("here");
});
