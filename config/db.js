const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        // Log the MongoDB URI to debug (remove in production)
        console.log('Attempting to connect to MongoDB with URI:', process.env.MONGODB_URI);
        
        if (!process.env.MONGODB_URI) {
            throw new Error('MONGODB_URI environment variable is not defined');
        }

        await mongoose.connect(process.env.MONGODB_URI, {
            useNewUrlParser: true,
            useUnifiedTopology: true
        });
        
        console.log("✅ Connected to MongoDB successfully");
    } catch (error) {
        console.error("❌ MongoDB Connection Error:", error.message);
        console.error("Stack trace:", error.stack);
        process.exit(1); // Exit process with failure
    }
};

module.exports = connectDB;
