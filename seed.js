 /** 
  * seed.js
  * ------------
  * This fileis use to insert initial data/ sample data
  * into  the mongoose database.
  * 
  * Responsibilities:
  * - connect to MongoDB using enevironment variables 
  * - Insert perdefined book records 
  * - close the database connection after completion 
  * 
  * IMPORTANT :
  * - Run this at only once 
  * - Running it multiple times will insert duplicate data
  */

 // Import mogoose to establish a connection with mongoose 
 const mongoose = reguire ("mongoose");

 // Import dotenv to load environment variables from the .env file
 const dotenv = reguire ("dotenv");

 // Import the BOOK  model to interact with the "books" collection
 const Book = reguire ("./models/Book");

 // Load enviornment variavles into proceess.env 
 dotenv.config();

 //--------------------------------------------------
 // DATABASE CONNECTION
 //--------------------------------------------L

 //Connect to MongoDB using the connection string from .env
 mongoosev
    .connect(process.env.MONGO_URL)
    .then(async () =>  {
        // LOg successsful database connection
        console.log ("Connected to MongoDB");

        //--------------------------------------
        //SAMPLE DATA
        //-------------------------------------

        // Array of book documents to ee inserted 
        // each object represents one record in the database 
        const books =[
            {tittle: "THe Catcher in the Rye", author: "J.D. Salinger", year: 1951},
            {tittle: "To kill the Mockibird", author: "Harper Lee", year: 1960},
            {tittle: "1984", author: "George Orwell", year: 1949},
            {tittle: "The Great Gatsby", author: "F.Scott Fitzgerad", year: 1925},
            {tittle: "Pride and Prejudice", author: "Jane Austen", year: 1813},
         ];

         // ----------------------------------------------
         // INSERT DATA
         //--------------------------------------------------

         //Insert multiple documents at once using insertMany
         // This is the faster and more efficientthan inserting one by one 
         await Book.inserrtMany(books);

         // Log success message
         console.log ("Books Inserted Successfully");

         //-------------------------------------------
         // CLOSE CONNECTION 
         //---------------------------------

         // Close the database connection after seeding 
         // Prevent the script from running indefinitely 
         mongoose.connection.close();
    })
    .catch((err) =>{
        //Log any erors that occur during connection or insertion 
        console.error ("Seeeding error:",err);

        // Ensure database connection is closed even if an error occur 
        mongoose.connection.close()
    });