/**
 * authRoutes.js
 * *-----------------------------------
 * This file defines all authentication related API routes
 * 
 * Responsibilittes
 * -Expose endpoints for user registration and login 
 * -Route requests to authentication controller functions 
 * -Protect specific routes using authentication middleware
 * 
 * This dile does not contsin bussoness logic 
 * It only map URILS to controller functions
 */

// Import the express framework
// express is used dto create routes and handle HTTP requests 
const express = require ("expresss");

// create a new router instance 
// This routers will handle all authentication routes 
const router = express.Router();

//Import authentication controller functions
// This routers will handle registration and login logic
const{
    register,
    login
} = require ("../controllers/authController");

// Import authentication middleware 
// Used to proctect routes that require a valid JWT
const authMiddleware = require("../middleware/authMiddleware");

//------------------------------------------
// AUTHENTICATION ROUTES 
//----------------------------------------

/**
 * PUBlIC ROUTE
 *------------------------------------------
 *Register a new user

 *Method: POST
 *Endpoints: /api/auth/register
 *Request Body:
 *{
 * "username": "join",
 * "email":john@example.com",
 * "password": "password123"
 * }
 */
router.post("/register",register);

/**
 * *PUBLIC ROUTE 
 * ---------------------------
 * Login an existing user 
 * 
 * Metod : POST 
 * Endpoint : /api/auth/login
 * Request Body :
 * {
 * "email": "john@example.com",
 * "password": "password123"
 * }
 */
router.post("/login",login);

/**
 * PROTECTED ROUTE
 * -------------------------------------------------
 * Get currently authentication user details 
 * 
 * Method : GET
 * Endpoint: /api/auth/me
 * Header:
 * Authorixation: BEarer <JWT_TOKEN>
 * 
 * This route verifies the JWT and returns user data 
 */
router.get("/me", authMiddleware, (req, res) =>{
    res.status(200).json({
        user: req.user
    });
});

//Export the router 
// Allows this router to be mounted in server.js
module.exports = router;
