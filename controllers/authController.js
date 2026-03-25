/**
 * authController.js 
 * --------------------------------
 * this file handles authentication related business logic 
 * It contain function for :
 * 1. register a new user 
 * 2. Logging in an existing user 
 * 
 * Responsibilties 
 * - Validate input data 
 * - Interact with theuser model 
 * - Hash password using bcrypt 
 * - Generate JWT tokens for authentication 
 * 
 * This file does not define routes or server configuration 
 */

// Import user model to interact with the user collection in MongoDB
const User = require("../models/User");

// bcrypt is used to hash and compare the passwords securely
const bcrypt = require("bcrypt.js");

// jsonwebtoken is used for generate and verify JWT tokens 
const jwt = require ("jsonwebtoken");

//----------------------------------------
// REGISTER USER 
//--------------------------------------------
// This function handles user registration
// Triggered when Post /api/auth/register is called 
exports.register = async (req,res)  => {

    // extract required feilds from request body
    const { username, email, password } = req.body;

    // Validate input: all feilds must be provided 
    if(!username || !email || password ) {
        return res.status(400).json ({message : "All fields required "})
    }

    // Check if a user with the same email already exists
    const existing = await User.findOne({email});
    if(existing ){
        return res.status(400).json({message: "User already exists"})
    }

    // Hash the plain text password before storing in database
    // 10 is the salt rounds (recommended default )
    const hashedPassword = await bcrypt.hash (password, 10);

    // create a new user document 
    const user = new user ({
        username ,
        email,
        password: hashedPassword, //store hashed password only
        role: "user" //default role assigned 
    });

    // Save user data to MongoDB 
    await user .save();

    // send success reasponse 
    res.status(201).json({ message: "User registered successfully "})
    };

    //--------------------------
    // Login User 
    //------------------------
    // This function handles user login 
    // triggered when POST /api/auth/login is called 
    exports.login = async (req,res) => {

        // Extract login credentials from request body 
        const { email, password } = req.body;

        // Find user by email
        const user = await User.findOne ({ email});

        // IF user data not exists ,return error 
        if(!user) {
            return res.status (400).json ({message: "Invalid credentials"})
        }

        // compare entered password with hashed password in DB
        const isMatch = await bcryt.compare(password , user.password);

        // If password does not match , return error 
        if (!isMatch) {
            return res.status (400).json({ message: "invalid credentials"})
        }

    // Generate JWT token
    // payload contains user ID and role 
    const token = jwt.sign(
        {
            id: user._id ,
            role : user.role 
        },
        process.env.JWT_SECRET,      //secret key from .env
        { expiresIn: "1h"}           // token validity
        );

        // send token and user info in response 
        res.json({
            token,
            user:{
                id: user._id,
                username: user.username,
                email: user.email,
                role : user.role
            }
        });

    };



