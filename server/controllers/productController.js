import asyncHandler from "express-async-handler"
import Product from "../models/productModel.js"


export const getProducts = asyncHandler (async(req , res) => {
    const pagSize = 10;
    const page = Number(req.query.pageNumber) || 1;
    const keyword = req.query.keyword ?  {name : { $regex : req.query.keyword, $options : 'i'}} : {};
    const count = await Product.countDocuments({...keyword});
    const products = await Product.find({ ...keyword }).limit(pageSize).skip(pageSize * (page - 1));
    res.json({ products, page , pages : Math.ceil(count/pageSize)});

});


export const getProductById = asyncHandler (async (req, res) => {
    const product = await Product.findById(req.params.id);
    if(product){
        res.json(product);
    }
    else {
        res.status(404);
        throw new Error ('Product not found');
    }
})

export const updateProduct = asyncHandler (async (req,res)=> {
    const product = await Product.findById(req.params.id);
    if(product){
        Object.assign(product, req.body);
        const updated = await product.save();
        res.json(updated);
    }
    else {
        res.status(404);
        throw new Error ('Product not found');
    }
})


export const deleteProduct = asyncHandler (async (req,res) => {
    const product = await Product.findById(req.params.id);
    if(product){
        await product.remove();
        res.json ({ message : 'Product removed'});
    }
    else {
        res.status(404);
        throw new Error ('Product not found');
    }
})

