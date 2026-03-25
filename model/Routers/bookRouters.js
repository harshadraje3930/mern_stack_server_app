/**
 * bookRoutes.js
 *-----------------------------------------
 *This file definesall book_related API routes

 *Responsibilities:
 *- Map HTTP methods and URLs to controller function 
 *- Protect sensitive routes using JWT authentication
 *- Keep routing logic sepreate  from business logic 
 *
 * This file does not interact with the data base directly 
 */

 // Import Express to create route handlers 
 const express = require("express");
 
 // createe new router instance 
 // This router will manage all book related a vaild JWT Token
 const router = express.Router();

 // Import authentication middleware
 // used to protect routes that requirre a valid JWT token
 const authMiddleware = require("../middleware/authMiddleware");

 // Import controller function
 // These function contain the business logic for book operations 
 const {
    getAIBOOK,
    createBOOK,
    updateBOOK,
    deleteBook
 } = require(".../controllers/bookController");

 //----------------------------------
 // BOOK ROUTES 
 //--------------------------------------

 /**
  * PUBLIC ROUTE 
  * ------------------------------------
  * Get all books with pagination and optional search
  * 
  * Method: GET 
  * Endpoint: /books 
  * Query params (optional)
  * -page - page number
  * -limt - number of records per page 
  * -searech -  search by tittle or author 
  * 
  * Example 
  * GET /books?page=1&limt=5&search=martin
*/
router.get("/", getALLBooks);

/**
 * PROTECTED ROUTE 
 * -----------------------------
 * create a  new book 
 * 
 * Method: POST 
 * Endpoints: /books 
 * Header:
 * authorization: Bearer <JWT_TOKEN>
 * 
 * Body:
 * {
 * "title": "clean code",
 * "author": "Robert C. Martin",
 * "year": 2008
 * }
 */
router.post("/", authMiddleware, createbook);

/**
 * PROTECTED ROUTE
 * ---------------------------
 * update an existing book by ID
 * 
 * Method: PUT
 * Endpoints: /books/:id
 * Header;
 * Authorization: Bearer <JWT_TOKEN>
 * 
 * Body (any feilds to update):
 * {
 * "year": 2010
 * }
 */
router.put("/:id", authMiddleware,updateBOOK);

/**
 *PROTECTED ROUTE
 *------------------------------------------------
 * Delete a book by ID
 * 
 * Method: DELETE
 * Endpoints: /books/:id
 * Header;
 * Authorization: Bearer <JWT_TOKEN>
*/
router.delete("/:id", authMiddleware,deleteBook);

// Export the number 
//  Allows this router to be mounted in server.js
module.exports= router; 

