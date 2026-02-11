const userModel = require("../models/userModel");
const jwt = require("jsonwebtoken");

// REGISTER user
exports.registerUser = async (req, res) => {
  try {
    const { userName, password, email, userType } = req.body;

    const existingUser = await userModel.findOne({ email });

    if (existingUser) {
      return res.status(409).json({ message: "User already exists" });
    }

    const newUser = new userModel({
      userName,
      email,
      password,
      userType,
    });

    await newUser.save();

    res.status(201).json({
      message: "Successfully registered",
      userType: newUser.userType,
    });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// login
exports.loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const existingUser = await userModel.findOne({ email });

    if (!existingUser) {
      return res.status(400).json({ message: "User not found" });
    }

    if (existingUser.password !== password) {
      return res.status(400).json({ message: "Invalid password" });
    }

   
    const payload = {
      userId: existingUser._id,
      email: existingUser.email,
      userType: existingUser.userType,
    };

    const token = jwt.sign(payload, process.env.jwtSecretKey);

    res.status(200).json({
      message: "Login successfully",
      token,
      userType: existingUser.userType,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

//  GOOGLE LOGIN
exports.googleLoginApi = async (req, res) => {
  try {
    const { email, userName, propPic, userType } = req.body;

    let user = await userModel.findOne({ email });

    if (!user) {
      user = new userModel({
        userName,
        email,
        password: "123",
        propPic,
        userType,
      });

      await user.save();
    }

    const payload = {
      userId: user._id,
      email: user.email,
      userType: user.userType,
    };

    const token = jwt.sign(payload, process.env.jwtSecretKey);

    res.status(200).json({
      message: "Login successfully",
      token,
      userType: user.userType,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// get all
exports.getAllUsers = async (req, res) => {
  const users = await userModel
    .find({ userType: { $ne: "admin" } })
    .select("-password");

  res.status(200).json({ users });
};
