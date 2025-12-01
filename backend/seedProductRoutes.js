import mongoose from "mongoose";
import dotenv from "dotenv";
import Product from "./models/Product.js";
import connectDB from "./config/db.js";
import products from "./seed/FeedProducts.js";

dotenv.config();

await connectDB();
await Product.deleteMany();
await Product.insertMany(products);
console.log("Products seeded!");
process.exit();