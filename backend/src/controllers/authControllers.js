import userModel from "../models/Users.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

async function register(req,res) {
    const {name, email, password} = req.body;
    if (!name || !email || !password){
        return res
        .status(400)
        .send({success:false, message:"Required fields are missing"});
    }
    const userData = await userModel.findOne({email:email});
    if (userData) {
        return res
        .status(400)
        .send({success:false, message:"User already exists"});
    }

    //  Hash user password before saving to the database

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new userModel({
        name: name,
        email: email,
        password: hashedPassword,
        role: "client",
    });
    const newUserData = await newUser.save();
    return res.send({
        success:true, 
        message:"User registered successfully", 
        data:newUserData});
        // name, email, password

};
async function login(req,res) {
    const {email, password} = req.body;
    const userData = await userModel.findOne({email:email});

    // Check if user exists
    if (!userData) {
        return res
        .status(400)
        .send({success:false, message:"Email or password is incorrect"});
    }
    const dbUserPassword = userData.password;
    const isPasswordMatch = await bcrypt.compare(password, dbUserPassword);
    if (!isPasswordMatch) {
        return res
        .status(400)
        .send({success:false, message:"Email or password is incorrect"});
    }

    // Check password match
    const jwtPayload = {
        UserId: userData._id,
        role: userData.role,
    };
    const token = jwt.sign(jwtPayload, process.env.JWT_SECRET, {
        expiresIn: process.env.JWT_EXPIRES_IN,
    });
    
    // Send response in cookie
    // my-complete project

    const isProduction = process.env.NODE_ENV === "production";
    res.cookie("token", token, {
        httpOnly: true, // Prevents client-side JavaScript from accessing the cookie
        maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
        secure: isProduction, // Set to true if using HTTPS
        sameSite: isProduction ? "none" : "lax", // Adjust based on your requirements
    });
    // Send response to the client
    return res.send({
        success: true,
        message: "Login successfully"});

}
async function logout(req,res) {
    res.clearCookie("token");
    return res.send({
        success: true,
        message: "User logged out successfully",
    });
}
async function getMe(req,res) { 
    return res.send({
        success:true, message: "Success",data: req.user });
}


export { register, login, logout, getMe };