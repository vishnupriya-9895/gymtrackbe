const mongoose=require('mongoose')
const userSchema=mongoose.Schema({
    userName:{
        type:String,
        required:true
    },
    password:{
          type:String,
        required:true
    },email:{
          type:String,
        required:true,
        unique:true
    },
    propPic:{ 
    type: String,
    default: "",
    },
    userType: {
    type: String,
    enum: ["user", "seller","admin"],
    default: "user",
  },
    bio:{
          type:String,
         default: "",
    }

     
}) 
const userModel=mongoose.model('users',userSchema)
module.exports=userModel