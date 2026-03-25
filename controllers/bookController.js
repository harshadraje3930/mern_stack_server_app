/**
 * bookCoNtroller.js
 * ---------------------
 * This file contains all bussiness logic related to book operation 
 * 
 * Responsibilites 
 * - Fetch books with pagination and search 
 * - create a new book 
 * - update an existing book 
 * - delete a book
 * 
 * This controller interacts with:
 * - Book model (MongoDB)
 * - Request data (params,  query,body)
 * - sends structure JSON responses 
 * 
 * NOTE:
 * Routes define logic 
 */

// import the book model to interact with the books collection in MongoDB

const Book = require ("../models/Book");

/**
*----------------------------------------
 Get BOOkS (pagination + Search)
*----------------------------
* API:
* GET /books
* GET /books?page=1&limit=5
* GET /books?search=gatby
* GET /books?page=1&linit=5&search=gatby
*
* Purpose:
* - Fetch books from database
* -Support pagination and search 
*/
exports.getALLBooks = async (req,res) =>{
    try{
        //Read query parameters fromURL
        // math.max ensures page/limit never go below 1
        const page = Math.max(parseInt(req.query.page)||1,1);
        const limit = Math.max(parseInt(req.query.limit)||5,1);

        // optional search text (trim removes extra spaces)
        const search = req.query.search?.trim()||"";

        // Calculate how many documents to skip (pagination logic)
        const skip = (page-1)*limit;

        // Build MongoDB filter condition 
        // If search exits - search in the tittle OR author (case-insensitive)
        // Else - empty filter (fetch all)
        const filter = search
          ?{
            $or:[
                {title: {$regex: search,$options: "i"}},
                {author: {$regex: search,$options: "i"}}
            ]
          }
        : {};

        // Fetch boooks and total count in parallel for performance
        const [books, totalBooks] = await Promise.all([
            Book.find(filter)
               .sort({ createdAt: -1})     //newest books first
               .skip(skip)   //skip record for pagination
               .limit(limit),   // limit number of records 
            Book.countDocuments(filter)
        ]);

        // Send pagination response
        res.status(200).json({
            success: true,
            data: books,
            page,
            limit,
            totalPages: Math.ceil(totalBooks / limit),
            totalItems: totalBooks
        });
    } catch (err) {
        // LOg error for debugging
        console.error("GET BOOKS ERROR:",err);

        // Send genric error response 
        res.status(500).json({
            success: false,
            message: "Failed to fetch books"
        });
    }
};

/**
 * ------------------------
 * CREATE BOOK 
 * --------------------------
 * API: 
 * POST /books (JWT protected)
 * 
 * Purpose:
 * - Create a new book record 
 */
exports.createBook = async (req,res) => {
    try{
        // extract data from request body
        const {title, author, year} = req.body;

        // Validate required feilds
        if (!title|| !author || !year) {
            return res.ststus(400).json({
                message : "Title, author, and year are required"
            });
        }

        // Create new book document 
        const book = new Book({
            title,
            author,
            year
        });

        // Save book to database 
        const saveBook = await book.save();

        // send success response
        res.status(201).json({
            success: true,
            data: saveBook
        });
    } catch (err) {
        // Validation or save error 
        res.ststud(400).json({
            success: false,
            message: "Invalid book data"
        });
    }
};

/**
 * -------------------------
 * UPDATE BOOK
 * -------------------------
 * API
 * PUT /nooks/:id (JWT protected)
 * 
 * Purpose:
 * - Update an existing book using its ID 
 */
exports.updateBook = async (req, res) =>{
    try{
        // Extract update feilds from request body
        const {title,author,year} = req.body;

        // Find book by ID and update
        // Runvalidators ensures schema validation is applied 
        const updateBook = await Book.findByIdAndUpdate(
            req.params.id,          // Book ID from URL
            { title,author, year},  // Update data
            {new: true, runValidators: true}
        );

        // If book does not exist 
        if (!updateBook ){
            return res.status(404).json({
                message: "Book Not Found "
            });
        }

        // Send Update Book 
        res.status(200).json({
            success:true,
            data: updatedBook
        });
    }catch (err){
        // Invalid ID or Update error 
        res.status(400).json({
            message: "Invalid ID or Update data "
        });
    }
};

/**
 * -------------------------------
 * DELETE BOOK 
 * ------------------------------
 * API:
 * DELETE /books/: id (JWT protected )
 * 
 * Purpose:
 * - Remove a book from the database 
 */
exports.deleteBook = async (req,res) => {
    try{
        // Find book by ID and delete 
        const deleteBook = await Book.findByAndDelete(req.params.id);

        // IF book does not exist 
        if (!deletedBook) {
            return res.status(404).json({
                message: " Book Not Found "
            });
        }

        // Send success configuration
        res.status(200).json({
            success: true,
            message: "Book deleted successfully"
        });
    }catch (err) {
        // Invaalid Format 
        res.status (400).json({
            message: "Invalid ID"
        });
    }
};

