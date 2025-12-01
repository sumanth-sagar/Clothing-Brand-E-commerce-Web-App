import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Product name is required"],
    },
    description: {
      type: String,
      required: [true, "Product description is required"],
    },
    price: {
      type: Number,
      required: [true, "Price is required"],
      min: [0, "Price must be a positive number"],
    },
    image: {
      type: String, // image URL
      required: [true, "Product image is required"],
    },
    category: {
      type: String,
      required: [true, "Category is required"],
    },
    size: {
      type: [String], // array of strings: ["S", "M", "L"]
      default: [],
    },
    stock: {
      type: Number,
      required: [true, "Stock count is required"],
      min: [0, "Stock cannot be negative"],
    },
  },
  { timestamps: true }
);

export default mongoose.model("Product", productSchema);