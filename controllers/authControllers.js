const userModel = require("../models/userModel");
const jwt = require("jsonwebtoken");
// sign up
exports.registerUser = async (req, res) => {
  try {
    let userName = req.body.userName;
    let password = req.body.password;
    let email = req.body.email;
 let userType = req.body.userType;
    if (userName && password && email) {
      let existingUser = await userModel.findOne({ email: email });
      if (existingUser) {
        res
          .status(409)
          .json({ message: "user with this email id already registered" });
      } else {
        let newUser = new userModel({ userName, email, password , userType});
        await newUser.save();
        res.status(201).json({ message: "succesfully resgisterd", userType: newUser.userType });
      }
    } else {
      res.status(400).json({ message: "please fill the field" });
    }
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "something went wrong" });
  }
};
// login
exports.loginUser = async (req, res) => {
  try {
    let { email } = req.body;
    let { password } = req.body;
    let existingUser = await userModel.findOne({ email: email });
    if (existingUser) {
      if (existingUser.password == password) {
        let payload = {
          userName: existingUser.userName,
          email: existingUser.email,
          userType: existingUser.userType,
        };
        let token = jwt.sign(payload, process.env.jwtSecretKey);
        res.status(200).json({ message: "login successfully", token, userType: existingUser.userType, });
      } else {
        res.status(400).json({ message: "invalid password" });
      }
    } else {
      res
        .status(400)
        .json({ message: "user with this email id does not exists" });
    }
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "something went wrong in server" });
  }
};
// googlelogin
exports.googleLoginApi = async (req, res) => {
  try {
    let { email, userName, propPic, userType } = req.body;
    let existingUser = await userModel.findOne({ email: email });

    if (existingUser) {
      let payload = {
        userName: existingUser.userName,
        email: existingUser.email,
        userType: existingUser.userType,
      };

      let token = jwt.sign(payload, process.env.jwtSecretKey);

      res.status(200).json({
        message: "login successfully",
        token,
        userType: existingUser.userType, 

      });
    } else {
      let newUser = new userModel({
        userName,
        email,
        password: "112",
        propPic,
        userType,
      });

      await newUser.save();

      let payload = {
        userName: newUser.userName,
        email: newUser.email,
        userType: newUser.userType,
      };

      let token = jwt.sign(payload, process.env.jwtSecretKey);

      res.status(201).json({
        message: "login successfully",
        token,
        userType: newUser.userType, 
      });
    }
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "something went wrong in server" });
  }
};

exports.getAllUsers = async (req, res) => {
  try {
    const users = await userModel.find().select("-password");
    res.status(200).json({ users });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "something went wrong" });
  }
};
