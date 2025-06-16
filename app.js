const express = require("express");
const app = express();
const mongoose = require("mongoose");
const dbUrl =
  "mongodb+srv://htooaunglynn:dbPassword@cluster0.pzvyz2k.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";

mongoose
  .connect(dbUrl)
  .then(console.log("DB connect ..."))
  .catch((error) => console.log(error));
