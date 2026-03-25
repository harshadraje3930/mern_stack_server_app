/**
 * User.js
 * -----------------------
 * This file defines the user data model 
 * 
 * Responsibilities:
 * - Define the structure of user documents 
 * - Enforce validation rules 
 * - Represent the "users" collection in MongoDB
 * 
 * This model is used for:
 * - User registration 
 * - User authentication
 * - JWT-based authorization
 */

// Import mongoose library
const mongoose = require("mongoose");

/**
 * Define the schema for user collection
 */
const userSchema = new mongoose.Schema(
    {
        // Username of the user
        username: {
            type: String,
            required: true,
            unique: true,   // ✅ fixed
            trim: true
        },

        // Email address
        email: {
            type: String,
            required: true,
            unique: true,   // ✅ fixed
            lowercase: true,
            trim: true
        },

        // Password (hashed)
        password: {
            type: String,
            required: true
        },

        // Role for authorization
        role: {
            type: String,
            enum: ["user", "admin"],
            default: "user"
        }
    },
    {
        // Automatically adds:
        // createdAt & updatedAt
        timestamps: true
    }
);

// Export the model
module.exports = mongoose.model("User", userSchema);  // ✅ fixed