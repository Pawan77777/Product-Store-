import Product from "../models/product.model.js";
import mongoose from "mongoose";

export const getProducts=async (req,res)=>{
    try{
        const product=await Product.find({});
        res.status(200).json({success:true,data:product});
    }
    catch(error){
        console.log("Error in Fetching Products :"+error.message);
        res.status(500).json({success:false,message:"Server Error "});
    }
};

export const deleteProduct=async (req,res)=>{
    const productId=req.params.id;
    console.log("Delete request for the id is :"+productId);
    if(mongoose.isValidObjectId(productId)==false){
        return res.status(400).json({success:false,message:"Invalid Product ID"});
    }
    try{
        await Product.findByIdAndDelete(productId);
        res.status(200).json({success:true,message:"Product Deleted Successfully"});
    }
    catch(error){
        console.log("Error in Delete Product :"+error.message);
        res.status(500).json({success:false,message:"Server Error "});
    }
};

export const createProduct=async (req,res)=>{
    const product=req.body; // user will send this data

    if(!product.name||!product.price||!product.image){
        return res.status(400).json({success:false,message:"Please provide all fields"});
    }

    const newProduct=new Product(product);

    try{
        await newProduct.save();
        res.status(201).json({success:true,data:newProduct});
    }
    catch(error)
    {
        console.log("Error in Create Product :"+error.message);
        res.status(500).json({success:false,message:"Server Error "});
    }

};

export const getProductById=async (req,res)=>{
    const productId=req.params.id;
    try{
        const product=await Product.findById(productId);
        if(!product){
            return res.status(404).json({success:false,message:"Product Not Found"});
        }
        return res.status(200).json({success:true,data:product});
    }
    catch(error){
        console.log("Error in Fetching Product By ID :"+error.message);
        res.status(500).json({success:false,message:"Server Error "});
    }
};

export const updateProduct=async (req,res)=>{
    const productId=req.params.id;
    const updatedData=req.body;

    if(mongoose.isValidObjectId(productId)==false){
        return res.status(400).json({success:false,message:"Invalid Product ID"});
    }

    try{
        const product=await Product.findByIdAndUpdate(productId,updatedData,{new:true});
        if(!product){
            return res.status(404).json({success:false,message:"Product Not Found"});
        }
        return res.status(200).json({success:true,data: product});//updated product
    }
    catch(error){
        console.log("Error in Updating Product By ID :"+error.message);
        res.status(500).json({success:false,message:"Server Error "});
    }
};