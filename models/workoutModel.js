const mongoose  = require("mongoose");

const workoutSchema=mongoose.Schema({
 workoutName: {
    type: String,
    required: true
  },
    category: {
    type: String,
    required: true
  },
    difficulty: {
    type: String,
    required: true
  },
   duration: {
    type: Number,
    required: true
  },
   workoutType: {
    type: String,
    enum: ["Gym", "Home"],
    required: true
  },
  description: {
    type: String
  },
   imageUrl: {
    type: String
  },
  uploadedImages:{
 type:Array,
    required:true,
},
equipment:{
    type: String,
    required: true
},
set:{
     type: Number,
    required: true
},
rep:{
     type: Number,
    required: true
},
rest:
{
     type: Number,
    required: true
}

})
module.exports = mongoose.model("workouts", workoutSchema)