require("dotenv").config();
const express = require("express");
const ejs = require("ejs");
const ConnectDB = require("./app/config/db");
const path = require("path")
const cors = require("cors")

const app = express();
ConnectDB();
//ejs
app.set("view engine", "ejs");
app.set("views", "views");

app.use(express.static("public"));

//raw form theke data tolar jonno age amra .json kore tultam akon amra below line ta use kore tulbo
app.use(express.urlencoded({ extended: false }));

//image upload path
app.use('uploads',express.static(path.join(__dirname,'/uploads')))
app.use('/uploads',express.static('uploads'))

//middleware
app.use(express.json());

app.use(cors())

const productRoute = require("./app/routes/api/productRoute");
app.use("/api/v1", productRoute);

const PORT = process.env.PORT;

app.listen(PORT, (error) => {
  if (error) {
    console.log(error);
  } else {
    console.log("server is running on port ", `http://localhost:${PORT}`);
  }
});
