const express = require("express");
const authControllers = require("./controllers/authControllers");
const jwtMiddleware=require("./middleware/jwtMiddleware")
const productsController=require("./controllers/productController");
const multerConfig = require("./middleware/multerMiddlwware");
const nutrientsController=require('./controllers/nutrientsController');
const workoutController=require("./controllers/workoutController");
const jwtAdminMiddleware = require("./middleware/jwtAdminMiddleware");
const router = new express.Router();
const sellerController=require('./controllers/sellerController')
router.post("/registerUser", authControllers.registerUser);
router.post("/loginUser", authControllers.loginUser);
router.post("/googleLoginApi", authControllers.googleLoginApi);
router.post("/addproducts",jwtMiddleware,multerConfig.array('uploadedImages'),productsController.addproducts)
router.get("/getAllProducts",jwtMiddleware,productsController.getAllProductController)
router.get("/getLimtedProducts",productsController.getLimtedProducts)
router.get('/getSingleProduct/:id',jwtMiddleware,productsController.getSingleProduct)
router.post("/nutrientsAdd",jwtAdminMiddleware, nutrientsController.nutrientsAdd);
router.get("/allnutrienst",nutrientsController.allnutrienst)
router.post("/addWorkout",jwtAdminMiddleware,multerConfig.array('uploadedImages'),workoutController.addWorkout)
router.get("/getWorkout",workoutController.getWorkout)
router.get("/getSingleWorkout/:id",workoutController.getSingleWorkout)
router.get("/getAllUsers",jwtAdminMiddleware,authControllers.getAllUsers)
router.get("/getSellerProfile",jwtMiddleware,sellerController.getSellerProfile)
module.exports = router;
