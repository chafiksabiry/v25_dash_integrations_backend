const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/integration_backend';
        console.log('Attempting to connect to MongoDB with URI:', mongoUri);
        
        const options = {
            serverSelectionTimeoutMS: 10000, // Timeout after 10s
            socketTimeoutMS: 45000, // Close sockets after 45s of inactivity
            family: 4, // Use IPv4, skip trying IPv6
            connectTimeoutMS: 10000,
            heartbeatFrequencyMS: 2000,
            retryWrites: true,
            w: 'majority'
        };

        // Add connection event listeners
        mongoose.connection.on('connected', () => {
            console.log('✅ Mongoose connected to MongoDB');
        });

        mongoose.connection.on('error', (err) => {
            console.error('❌ Mongoose connection error:', err);
        });

        mongoose.connection.on('disconnected', () => {
            console.log('⚠️ Mongoose disconnected');
        });

        // Connect with retry logic
        let retries = 3;
        while (retries > 0) {
            try {
                await mongoose.connect(mongoUri, options);
                console.log("✅ Connected to MongoDB successfully");
                return true;
            } catch (error) {
                retries--;
                if (retries === 0) {
                    throw error;
                }
                console.log(`⚠️ Connection failed, retrying... (${retries} attempts left)`);
                await new Promise(resolve => setTimeout(resolve, 2000)); // Wait 2s before retrying
            }
        }
    } catch (error) {
        console.error("❌ MongoDB Connection Error:", error.message);
        console.error("Stack trace:", error.stack);
        
        // Additional debugging information
        console.error("Connection Details:", {
            host: mongoose.connection.host,
            port: mongoose.connection.port,
            name: mongoose.connection.name,
            readyState: mongoose.connection.readyState
        });
        
        return false;
    }
};

module.exports = connectDB;
