const nutrientsModel = require("../models/nutrients");

// admin can add nutrients
exports.nutrientsAdd = async (req, res) => {
  try {
    console.log(req.body)
    const { title, description, imageUrl, Premium } = req.body;

    if (!title || !description || !imageUrl) {
      return res.status(400).json({
        message: "Please fill all required fields",
      });
    }

    const nutrient = new nutrientsModel({
      title,
      description,
      imageUrl,
      Premium: Premium === "true",
    });

    await nutrient.save();

    res.status(201).json({
      message: "Nutrient created successfully",
      nutrient,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Something went wrong",
    });
  }
};
// all nutrition available
exports.allnutrienst=async(req,res)=>{
    try {
        
        let nutrientData=await nutrientsModel.find()
        res.status(200).json({message:"data fetched succesfully",nutrientData})
    } catch (error) {
        console.log(error)
        res.status(500).json({message:"something went wrong in server"})
    }
}

