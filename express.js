const parag =
  "Lorem ipsum dolor sit amet consectetur adipisicing elit. Blanditiis aperiam eaque voluptate aliquam ullam nesciunt beatae, nemo enim sunt voluptatum illo. Magni itaque hic aperiam minus amet officiis, eos nemo.";
const express = require("express");
const app = express();

// Default Path
app.set("views", "./views");

// Default Engine
app.set("view engine", "ejs");

app.get("/", (response, request) => {
  request.render("index", { heading: "Home Page", body: parag });
});

app.get("/about", (response, request) => {
  request.render("about");
});

app.get("/contact", (response, request) => {
  request.render("contact");
});

app.get((response, request) => {
  request.render("404");
});

app.listen("3000", () => {
  console.log("server is running in 3000 ...");
});
