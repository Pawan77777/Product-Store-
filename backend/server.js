import express from "express";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";
import Product from "./models/product.model.js";
import mongoose from "mongoose";
import productRouter from "./routes/product.route.js";
import path from "path";

dotenv.config();

const app=express();
app.use(express.json()); // allows us to accept json data in request body
app.use("/api/products",productRouter);
const PORT=process.env.PORT || 3000;

const __dirname=path.resolve();

if(process.env.NODE_ENV==="production"){
    app.use(express.static(path.join(__dirname,"./frontend/dist")));

 app.use((req, res) => {
    res.sendFile(path.resolve(__dirname, 'frontend', 'dist', 'index.html'));
  });


}


// console.log(process.env.MONGO_URI);
app.listen(PORT,()=>{
    connectDB();
    console.log(`Server started at http://localhost:${PORT}`);
});
