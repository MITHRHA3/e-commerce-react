const mongoose = require("mongoose");
async function connectDB(){
    try{
        await mongoose.connect('mongodb+srv://mithrha:test@cluster0.ur6nuoh.mongodb.net/ecommerce');
        console.log("Connected to MongoDB");
    }catch(err){
        console.error("Error connecting to MongoDB", err.message);
        process.exit(1);
    }
}

module.exports= connectDB;