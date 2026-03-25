/**
 * Book.js
 * ---------------------
 * This file defines the book data model.
 * 
 * Responsibilities:
 * - Define the structure of book documents 
 * - Enforce validation rules 
 * - Represent the "Books" collection in MongoDB
 * 
 * This model is used by controllers to perform 
 * CRUD operations on book data
 */

// Import mongoose to define schema and interact with MongoDB
const mongoose = require("mongoose");

/**
 * Define a schema for the book collection 
 * A schema describes the structure of documents
 * stored inside a MongoDB collection
 */
const bookSchema = new mongoose.Schema(
    {
        // Title of the book
        // Required field and must be a string
        title: {
            type: String,
            required: true,
            trim: true 
        },

        // Author name 
        // Required field and must be a string 
        author: {
            type: String,
            required: true,
            trim: true 
        },

        // Publication year of the book 
        // Optional field and must be a number
        year: {
            type: Number
        }
    },
    {
        // Automatically adds:
        // createdAt - when the document was created 
        // updatedAt - when the document was last updated 
        timestamps: true
    }
);

/**
 * Create a MongoDB model using the schema 
 * 
 * mongoose.model():
 * - first argument: Model name (singular)
 * - second argument: schema definition
 * 
 * MongoDB automatically creates a collection named 'books'
 */
const Book = mongoose.model("Book", bookSchema);

// Export the book model
module.exports = Book;