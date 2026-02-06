const productModel = require("../models/productModel");
// product add cheyan
exports.addproducts = async (req, res) => {
  console.log(req.user);
  try {
    let {
      ProductName,
      Price,
      discountPrice,
      Category,
      StockQuantity,
      productDesc,
      imgUrl,
      // uploadedImages,:filr that ar
    } = req.body;
    let imageArray = [];
    req.files.forEach((eachfile) => imageArray.push(eachfile.filename));

    let userMail = req.user;
    if (
      !ProductName ||
      !Price ||
      !Category ||
      !StockQuantity ||
      !productDesc ||
      !imgUrl ||
      imageArray.length == 0 ||
      !userMail
    ) {
      return res.status(400).json({ message: "please fill the form" });
    } else {
      const newProduct = new productModel({
        ProductName,
        Price,
        discountPrice,
        Category,
        StockQuantity,
        productDesc,
        imgUrl,
        uploadedImages: imageArray,
        userMail,
      });
      await newProduct.save();
      res.status(201).json({
        message: "Product added successfully",
        newProduct,
      });
    }
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "something went wrong in server" });
  }
};
// alla product um kittan
exports.getAllProductController = async (req, res) => {
  try {
    let productData = await productModel.find();
    res.status(200).json({ message: "data fetched succesfully", productData });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "something went wrong in server" });
  }
};
// without login show 5 products
exports.getLimtedProducts = async (req, res) => {
  try {
    let limitedData = await productModel.find().limit(4);
    res.status(200).json({ message: "data fetched succesfully", limitedData });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "something went wrong in server" });
  }
};
// unique ayitu find cheyan
exports.getSingleProduct = async (req, res) => {
  try {
    let id = req.params.id;
    let singleProdcutData = await productModel.findById({_id:id});
    res.status(200).json(singleProdcutData);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "something went wrong in server" });
  }
};
