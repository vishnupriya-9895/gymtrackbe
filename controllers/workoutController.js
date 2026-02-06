const workoutModel = require("../models/workoutModel");

exports.addWorkout = async (req, res) => {
  try {
    const {
      workoutName,
      category,
      difficulty,
      duration,
      workoutType,
      description,
      imageUrl,
      equipment,
      set,
      rep,
      rest,
    } = req.body;

    let imageArray = [];

    if (req.files && req.files.length > 0) {
      req.files.forEach((file) => imageArray.push(file.filename));
    } else if (req.file) {
      imageArray.push(req.file.filename);
    }

    if (
      !workoutName ||
      !category ||
      !difficulty ||
      !duration ||
      !workoutType ||
      !description ||
      !imageUrl ||
      !equipment ||
     imageArray.length === 0 ||
      !set ||
      !rep ||
      !rest
    ) {
      return res.status(400).json({
        message: "Please fill all required fields",
      });
    }

    const newWorkout = new workoutModel({
      workoutName,
      category,
      difficulty,
      duration,
      workoutType,
      description,
      imageUrl,
      uploadedImages: imageArray,
      equipment,
      set,
      rep,
      rest,
    });

    await newWorkout.save();

    res.status(201).json({
      message: "Workout added successfully",
      newWorkout,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Something went wrong",
    });
  }
};


exports.getWorkout=async(req,res)=>{
  try {
    let workout=await workoutModel.find()
res.status(200).json({message:"data fetched succesfully",workout})
    
  } catch (error) {
    console.log(error)
    res.status(500).json({message:"something went wrong in server"})
  }
}
exports.getSingleWorkout=async(req,res)=>{
try {
  let id=req.params.id
  let singleWorkout=await workoutModel.findById({_id:id})
  res.status(200).json(singleWorkout)
} catch (error) {
  console.log(error)
  res.status(500).json({message:"something went wrong in sever"})
}
}