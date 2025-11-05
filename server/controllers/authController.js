import asyncHandler from "express-async-handler"
import User from "../models/userModel.js"
import jwt from "jsonwebtoken"


const generateToken =  (id) => {
    return jwt.sign ({id}, process.env.JWT_SECRET, { expiresIn : process.env.JWT_EXPIRES_IN || "7d"});

};

export const registeruser = asyncHandler (async (req , res) => {
    const { name , email, password } = req.body;
    const userExists = await User.findOne ({ email });
    if (userExists) {
        res.status(400);
        throw new Error ('User already exists');
    }

    const user = await User.create({ name , email, password});
    res.status(201).json ({ _id : user._id, name : user.name, email : user.email, token : generateToken(user._id)});

})


export const authUser = asyncHandler (async (req,res) =>{
    const { email, password } = req.body;
    const user = await User.findOne ({ email });
    if (user && (await User.findOne ({ email}))){
        res.json ({ _id : user._id,name : user.name, email: user.email, token : generateToken(user._id)});

    }
    else {
        res.status(401);
        throw new Error ('Invalid email or  password');
    }
})


