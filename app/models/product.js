const mongoose = require("mongoose");

const schema = mongoose.Schema;

const ProductSchema = new schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      required: true,
    },

    shortDescription: {
      type: String,
    },

    brand: {
      type: String,
      required: true,
    },

    category: {
      type: String,
      required: true,
    },

    price: {
      type: Number,
      required: true,
    },

    discountPrice: {
      type: Number,
      default: 0,
    },

    currency: {
      type: String,
      default: "INR",
    },

    variants: [
      {
        size: {
          type: String,
        },

        color: {
          type: String,
        },

        stock: {
          type: Number,
          default: 0,
        },

        price: {
          type: Number,
        },
      },
    ],

    images: [
      {
        url: {
          type: String,
        },
      },
    ],

    tags: [
      {
        type: String,
      },
    ],

    status: {
      type: String,
      enum: ["draft", "active", "archived"],
      default: "draft",
    },

    isDeleted: {
      type: Boolean,
      default: false,
    },

    deletedAt: {
      type: Date,
    },

    ratings: {
      average: {
        type: Number,
        default: 0,
      },

      count: {
        type: Number,
        default: 0,
      },
    },
  },
  {
    timestamps: true,
  },
);
ProductSchema.index({
  name: "text",
  description: "text",
  brand: "text",
  category: "text",
});

const ProductModel = mongoose.model("ProductCRUD", ProductSchema);

module.exports = ProductModel;
