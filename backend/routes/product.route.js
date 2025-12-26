import express from "express";
import mongoose from "mongoose";
import { createProduct, deleteProduct, getProductById, getProducts, updateProduct } from "../controllers/product.controller.js";

const router=express.Router();

router.post("/",createProduct);

router.delete("/:id",deleteProduct);

router.get("/",getProducts);

router.get("/:id",getProductById);

router.put("/:id",updateProduct);

export default router;