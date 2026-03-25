/**
 * authMiddleware.js
 * --------------------------
 * This file contains JWT-based authentication middleware
 * 
 * Responsibilties:
 * - read the authorization header from incoming requests
 * - validate the JWT token 
 * - attach decoded user information to the request 
 * - block access to protected routrs if authentication fails 
 * 
 * This middleware apply to routes that require authentication 
 * Such as CREATE, DELETE , UPDATE operation 
 */

//Import jsonwebtoken package 
// This library is used to verify JWT tokens 
const jwt = require("jsonwebtoken");

//----------------------------------
//AUTHENTICATION MIDDLEWARRE
//-----------------------------------
// This middleware protect the routes using jwt authentication 
//
// Expected request header format 
// Authentication: Bearer <JWT_TOKEN>
//
// Flow:
//1. Read authorization header 
//2. Validate header format 
//3. verify JWT token 
//4. Attach user data to request 
//5. Allow request to processed 
//-------------------------------------
module.exports = (req, res, next) =>{

    // Read the authorization header form the incoming request 
    const authHeader = req.headers.authorization ;

    // Debug log (useful during development )
    // Can be recovered  or disabled in production
    console.log("AUTH HEADER:", authHeader);

    // If authorization  heading is missing 
    // The client is not authenticated 
    if(!authHeader){
        return res.status(401).json({
            message: "NO_AUTH_HEADER"
        });
    }

    // Split the header value in two parts 
    // example : "Bearer eyJhGcioiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
    const[schema , token ] = authHeader.split(" ");

    //Validate header format 
    //Must be exactly: "bearer <token>"
    if(schema !== "Bearer" || !token){
        return res.status(401).json({
            message: "MALFORMED_AUTH_HEADER"
        });
    }

    try{
        // Verify the JWT token using the secret key 
        // If token is valid , jwt , verify return decoded payload
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // Debug log to inspect decoded token payload
        console.log("DECODED TOKEN:", decoded);

        // attach decoded user information to request object
        // This allow  controler to acess req.user
        req.user = decoded;

        // Allow request to produced to the next middleware or controller
        next();
    }   catch (err){
            // Toekn validation failed 
            // Possible reasons 
            // Token expired
            // Token tampered 
            // INvalid signature
            return res.status(401).json({
                message: "TOKEN_INVALID_OR_EXPIRED"
            });
        }
    };

    