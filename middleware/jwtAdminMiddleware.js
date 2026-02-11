const jwt=require("jsonwebtoken")
const jwtAdminMiddleware=async(req,res,next)=>{
try {
    let token=req.headers.authorization.split(" ")[1]
    let decode=jwt.verify(token, process.env.jwtSecretKey)

    if(decode){
if(decode.userType=="admin"){
    next()
}else{
    res.status(403).json({message:"this operation can be ony done by adim"})
}
    }else{
        res.status(400).json({message:"please login"})
    }
    
} catch (error) {
    console.log(error)
    res.status(500).json({message:"something went wrong while validate token"})
}
}
module.exports=jwtAdminMiddleware