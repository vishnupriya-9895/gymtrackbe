const userModel = require("../models/userModel");

exports.getSellerProfile=async(req,res)=>{
    try {
        if (req.userType !== "seller") {
      return res.status(403).json({ message: "Only sellers allowed" });
    }

    const seller = await userModel
      .findById(req.userId)
      .select("-password");

    res.status(200).json(seller);
    } catch (error) {
         console.log(error);
    res.status(500).json({ message: "something went wrong in server" });
    }
}