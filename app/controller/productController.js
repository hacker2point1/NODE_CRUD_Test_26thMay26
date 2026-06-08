const fs = require("fs");
const ProductModel = require("../models/product");
const Product = require("../models/product");
const StatusCode = require("../utils/statusCode");

class ProductController {
  //create product
  // async createProduct(req, res) {
  //   try {
  //     const {
  //       name,
  //       description,
  //       shortDescription,
  //       brand,
  //       category,
  //       price,
  //       discountPrice,
  //       currency,
  //       variants,
  //       images,
  //       tags,
  //       status,
  //       color,
  //       size
  //     } = req.body;

  //     // Required field
  //     const requiredFields = [
  //       "name",
  //       "description",
  //       "brand",
  //       "category",
  //      "variants"
  //     ];

  //     let imagesData = [];

  //     if (req.files && req.files.length > 0) {
  //       imagesData = req.files.map((file) => ({ url: file.path }));
  //     }

  //     for (let field of requiredFields) {
  //       if (!req.body[field]) {
  //         return res.status(StatusCode.BAD_REQUEST).json({
  //           status: false,
  //           message: `${field} is required`,
  //         });
  //       }
  //     }

  //     // Price validation
  //     if (price < 0) {
  //       return res.status(StatusCode.BAD_REQUEST).json({
  //         status: false,
  //         message: "Price should not be negative",
  //       });
  //     }

  //     // Create product
  //     const product = new ProductModel({
  //       name,
  //       description,
  //       shortDescription,
  //       brand,
  //       category,
  //       price,
  //       discountPrice,
  //       currency,
  //       variants,
  //       images: imagesData.length > 0 ? imagesData : images,
  //       tags,
  //       status,
  //     });

  //     // Save product
  //     const data = await product.save();

  //     return res.status(StatusCode.CREATED).json({
  //       status: true,
  //       message: "Product created successfully",
  //       data: data,
  //     });
  //   } catch (err) {
  //     return res.status(StatusCode.SERVER_ERROR).json({
  //       status: false,
  //       message: "Something went wrong",
  //       error: err.message,
  //     });
  //   }
  // }




 async createProduct(req,res){
        try {
            const{
                name,
                description,
                shortDescription,
                brand,
                category,
                price,
                discountPrice,
                currency,
                variants,
                images,
                tags,
                status,
                isDeleted,
                ratings,
            } = req.body
            
            const product = new Product({
                name,
                description,
                shortDescription,
                brand,
                category,
                price,
                discountPrice,
                currency,
                variants,
                images,
                tags,
                status
            })



            if((!name || !description)){
                return res.status(StatusCode.BAD_REQUEST)
                            .json({
                                status:false,
                                message:"Name and Description are required"
                            })
            }



            if(req.file){
                product.productImage = req.file.path
            }
            const data = await product.save();
            return res.status(StatusCode.CREATED).json({
                status:true,
                message:"Product created successfully",
                data:data
            })
        } catch (error) {
            return res.status(StatusCode.SERVER_ERROR).json({
                status:false,
                message:"something went wrong in product creation",
                error:error.message
            })
        }
    }














  //get all product
   async getAllProduct(req, res) {
    try {
      const products = await ProductModel.find({ isDeleted: false });
      return res.status(StatusCode.SUCCESS).json({
        status: true,
        total: products.length,
        message: "Product fetched successfully",
        data: products,
      });
    } catch (error) {
      return res.status(StatusCode.SERVER_ERROR).json({
        status: false,
        message: "Something went wrong",
        error: error,
      });
    }
  }

  //get single product using the id
  async getSingleProduct(req, res) {
    try {
      const id = req.params.id;
      const edit = await ProductModel.findOne({ _id: id, isDeleted: false });

      if (!edit) {
        return res.status(StatusCode.NOT_FOUND).json({
          status: false,
          message: "Product ID didn't match or product was deleted",
        });
      }

      return res.status(StatusCode.SUCCESS).json({
        status: true,
        message: "Data fetched successfully",
        data: edit,
      });
    } catch (error) {
      return res.status(StatusCode.SERVER_ERROR).json({
        status: false,
        message: "something went wrong",
        error: error,
      });
    }
  }

  //update the product
  async updateProduct(req, res) {
    try {
      const id = req.params.id;
      const updateData = { ...req.body };

      if (req.files && req.files.length > 0) {
        updateData.images = req.files.map((file) => ({ url: file.path }));
      }

      const updateProduct = await ProductModel.findOneAndUpdate(
        { _id: id, isDeleted: false },
        updateData,
        {
          new: true,
          runValidators: true,
          context: "query",
        }
      );
      if (!updateProduct) {
        return res.status(StatusCode.BAD_REQUEST).json({
          status: false,
          message: "Product not found or it has been deleted",
        });
      }
      return res.status(StatusCode.SUCCESS).json({
        status: true,
        message: "Product updated successfully",
        data: updateProduct,
      });
    } catch (err) {
      return res.status(StatusCode.SERVER_ERROR).json({
        status: false,
        message: "Something went wrong",
        error: err.message,
      });
    }
  }
//soft delete product
  async softDeleteProduct(req, res) {
    try {
      const id = req.params.id;
      const deletedProduct = await ProductModel.findByIdAndUpdate(
        id,
        {
          isDeleted: true,
          deletedAt: new Date(),
        },
        {
          new: true,
          runValidators: true,
          context: "query",
        }
      );

      if (!deletedProduct) {
        return res.status(StatusCode.NOT_FOUND).json({
          status: false,
          message: "Product not found",
        });
      }

      return res.status(StatusCode.SUCCESS).json({
        status: true,
        message: "Product soft-deleted successfully",
        data: deletedProduct,
      });
    } catch (error) {
      return res.status(StatusCode.SERVER_ERROR).json({
        status: false,
        message: "Something went wrong",
        error: error.message,
      });
    }
  }
  //delete the rpoduct
  async deleteProduct(req, res) {
    try {
      const id = req.params.id;
      const deleteProduct = await ProductModel.findByIdAndDelete(id);

      if (!deleteProduct) {
        return res.status(StatusCode.BAD_REQUEST).json({
          status: false,
          message: "Product not found",
        });
      }
      return res.status(200).json({
        status: true,
        message: "Product deleted succeessfully",
        data: deleteProduct,
      });
    } catch (error) {
      res.status(StatusCode.SERVER_ERROR).json({
        status: false,
        message: "something went wrong",
        error: error,
      });
    }
  }

  //search product, filter product
  async searchProduct(req, res) {
    try {
      // Accept both camelCase and lowercase parameters
      const {
        keyword,
        category,
        brand,
        // minPrice = req.query.minprice,
        // maxPrice = req.query.maxprice,
        rating,
        sort,
        size,
        color
      } = req.query;

     

      let filter = { isDeleted: false };

      //search uisng keyword

      if (keyword) {
        filter.$or = [
          {
            name: {
              $regex: keyword,
              $options: "i",
            },
          },

          {
            description: {
              $regex: keyword,
              $options: "i",
            },
          },

          {
            brand: {
              $regex: keyword,
              $options: "i",
            },
          },

          {
            category: {
              $regex: keyword,
              $options: "i",
            },
          },
          {
            color:{
              $regex:keyword,
              $options:"i"
            }
          },
          {
            size:{
              $regex:keyword,
              $options:"i"
            }
          }
        ];
      }

      // filter according to the category

      if (category) {
        filter.category = {
          $regex: category,
          $options: "i",
        };
      }

      // filter according to the brand name

      if (brand) {
        filter.brand = {
          $regex: brand,
          $options: "i",
        };
      }
      if(size){
        filter.size = {
          $regex: size,
          $options: "i",
        }
      }
      if(color){
        filter.color = {
          $regex: color,
          $options: "i",
        }
      }

      // filter for the price range

      // if (minPrice || maxPrice) {
      //   filter.price = {};

      //   if (minPrice) {
      //     filter.price.$gte = Number(minPrice);
      //   }

      //   if (maxPrice) {
      //     filter.price.$lte = Number(maxPrice);
      //   }
      // }

      // filter for the rating

      if (rating) {
        filter["ratings.average"] = {
          $gte: Number(rating),
        };
      }

      // sorting logic

      let sortOption = {};

      // price low to high
      if (sort === "price_asc") {
        sortOption.price = 1;
      }

      // price high to low
      else if (sort === "price_desc") {
        sortOption.price = -1;
      }

      // newest products
      else if (sort === "newest") {
        sortOption.createdAt = -1;
      }

      const products = await ProductModel.find(filter).sort(sortOption);

      return res.status(StatusCode.SUCCESS).json({
        status: true,

        total: products.length,

        message: "Products fetched successfully",

        data: products,
      });
    } catch (error) {
      return res.status(StatusCode.SERVER_ERROR).json({
        status: false,

        message: "Failed to search products",

        error: error.message,
      });
    }
  }
}

module.exports = new ProductController();
