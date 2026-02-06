//  a file to config database and node js
const mongoose = require("mongoose");

mongoose
  .connect(process.env.connectionString)
  .then((res) => {
    console.log("connected to monogodb");
  })
  .catch((err) => {
    console.log(err);
  });
