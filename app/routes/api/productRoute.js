const express = require("express");
const productController = require("../../controller/productController");

const router = express.Router();

router.post("/create/product", productController.createProduct);
router.get("/get/all-products", productController.getAllProduct);
router.get("/get/single-products/:id", productController.getSingleProduct);
router.put("/update/product/:id", productController.updateProduct);
router.delete("/delete/product/:id", productController.deleteProduct);
router.get("/search/product", productController.searchProduct);

module.exports = router;
