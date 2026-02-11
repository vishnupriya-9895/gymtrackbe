require("dotenv").config();   

require('./dbConfig')
 const express = require('express');
 const cors=require('cors');
const router = require('./routes');
 const stripeRoute = require("./striperoutes");

// middleware ro pare json,provided by express
const server = express();
server.use(cors())
server.use(express.json());

server.use("/api", stripeRoute);
server.use(router)

server.get("/getDetails", (req, res) => {
  res.status(200).json({messsage:"GymTrack Backend Running"});
});



 const port=3000
 server.listen(port,()=>{
    console.log('server is listenting to',port)
 })