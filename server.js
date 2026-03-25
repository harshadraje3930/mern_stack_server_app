/***
 * server.js
 * *-------------------------
 * This file is the ENTERY POINT of the backend application.
 * 
 * Responsibilites:
 * -- Create the EXPREES SERVER 
 * --Load enviornmrnts variables 
 * --- Configure global middleware
 * -- Register all  API routers 
 * -- Connect to mongoDB
 * -- Start the HTTP server 
 * 
 * Without this file the backend cannot run.
 */

// Import the Express framework to create a backend web server
const express = require("express");

// Import Mongoose to connect and interact with mongoDB
const mongoose = require("mongoose");

// Import dotenv to load enviornment variables from the .env file 
const dotenv = require("dotenv");

// Import CORS to allow  frontend application (react) to access backend APIs 
const cors = require("cors");

// Load all elements variaables  defined in the .env file into process .env
dotenv.config();

// Create an Express appklication instance 
// Tis app object handles all HTTP requests and response 
const app = express();

//----------------------------------
// GLOBAL MIDLEWARE 
//----------------------------------------------------

// Enable CORS so frontend application can communicate with backend
// In production, restrict "origin" to specific domains 
app.use (
    cors({
        origin: "*",  //ALlow all origins (development only)
        methods: ["GET ","POST", "PUT","DELETE"],
        allowedHeaders: ["Content-Type", "Authorization"]
    })
);

// enable JASON body parsing 
// Required to read data sent in POST / PUT requests 
app.use(express.json());

//----------------------------------------------
// Route Registration 
//----------------------------------------------

// Import authentication related routes 
// Handle user register and login 
const authRoutes= require ("./routes/authRoutes");

// Import book related route 
// handles CRUD operation 
const bookRoutes = require ("./routes/bookRoutes ");

// Register authentication routes 
// Base path: /api/auth 
// Examples:
// POST /api/auth/register 
// POST /api/auth/login 
// GET /api/auth/me
app.use("/api/auth",authRoutes);

//Register book router 
// Base path: /api/books 
// Examples:
// POST /api/books  
// PUT /api/books/:id
// GET /api/books 
// DELETE/api/books/:id
app.use("/api/book",bookRoutes);

//-------------------------------------
// DATABASE CONNECTION
//-------------------------

//conect to mongoDB using the connection string from .env
mongoose  
   .connect(process.env.MONGODB_URL)
   .then(() => {
    console.log ("connected to mongoDB ");
   })
   .catch((err) => {
    console.error("MongoDB connection error:",err);
   });

   //---------------------------
   // SERVSER STARTUP
   //---------------------------


   //Read port number from enviornment variables 
   // Fall Back to 8800 if port is not defined 
   const PORT = process.env.PORT || 8800;

   // Start the exprress server 
   // The backend is now ready to accept HTTP requests
   app.listen(PORT, () => {
    console.log('Server running on port ${PORT}');
   });













const express = require('express');
require('dotenv').config();
const  mongoose = require('mongoose');

const app = express();
 
app.use(express.json());

app.get('/', (req, res) => {
    res.send('Server is running');
});
mongoose.connect(process.env.MONGODB_URL)
    .then(() => {
        console.log('MongoDB Connection is successful');
    })
    .catch((err) => {
        console.error('MongoDB connection errors :',err );
    });
app.listen(8800, () => {
    console.log('Server started on port 8800');
});