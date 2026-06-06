const express = require("express");
const productController = require("../../controller/productController");
const ProductImage = require("../../utils/fileUpload");

const router = express.Router();

//create the product
router.post("/create/product",ProductImage.array("images",5), productController.createProduct);
//get all products
router.get("/get/all-products", productController.getAllProduct);
//get single products
router.get("/get/single-products/:id", productController.getSingleProduct);
//update the product
router.patch("/update/product/:id", ProductImage.array("images", 5), productController.updateProduct);
//parmanent delete product
router.delete("/delete/product/:id", productController.deleteProduct);

//search & filter api
router.get("/search/product", productController.searchProduct);


//soft delete product
router.post("/deleteSoft/product/:id", productController.softDeleteProduct)

module.exports = router;
