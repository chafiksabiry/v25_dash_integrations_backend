require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');
const connectDB = require('./config/db');

const app = express();

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors({
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
}));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// All routes configuration
const routes = {
    // Communication Services
    twilio: './routes/twilioRoutes',
    gmail: './routes/gmailRoutes',
    whatsapp: './routes/whatsappRoutes',
    telegram: './routes/telegramRoutes',
    
    // Team Collaboration
    slack: './routes/slackRoutes',
    
    // CRM Systems
    salesforce: './routes/salesforceRoutes',
    hubspot: './routes/hubspotRoutes',
    
    // Help Desk Systems
    freshdesk: './routes/freshdeskRoutes',
    zendesk: './routes/zendeskRoutes',
    servicenow: './routes/serviceNowRoutes',
    ringcentral: './routes/ringcentralRoutes',
    teams: './routes/teamsRoutes',
    zoom: './routes/zoomRoutes',
    outlook: './routes/outlookRoutes',
    awsSes: './routes/awsSesRoutes',
    sendgrid: './routes/sendgridRoutes',
    mailchimp: './routes/mailchimpRoutes',
    
    // New Integrations
    azureAd: './routes/azureAdRoutes.js',
    awsConnect: './routes/awsConnectRoutes.js',
    googleAnalytics: './routes/googleAnalyticsRoutes.js',
    jira: './routes/jiraRoutes.js',
    intercom: './routes/intercomRoutes.js',
    liveChat: './routes/liveChatRoutes.js',
    ovh: './routes/ovhRoutes.js',
    awsSns: './routes/awsSnsRoutes.js',

    // Social Media
    facebook: './routes/facebookRoutes.js',
    twitter: './routes/twitterRoutes.js'
    // instagram: './routes/instagramRoutes.js' // Commented out until implementation
};

// Load routes dynamically with better error handling
Object.entries(routes).forEach(([name, path]) => {
    try {
        const router = require(path);
        if (router && typeof router === 'function') {
            app.use(`/api/${name}`, router);
            console.log(`✅ Loaded ${name} routes successfully`);
        } else {
            console.warn(`⚠️ Skipping ${name} routes - invalid router exported from ${path}`);
        }
    } catch (error) {
        if (error.code === 'MODULE_NOT_FOUND') {
            console.warn(`⚠️ Route module not found: ${path}`);
        } else {
            console.warn(`⚠️ Error loading ${name} routes:`, error.message);
        }
    }
});

// Health check route
app.get('/health', async (req, res) => {
    try {
        const dbStatus = await connectDB();
        res.json({
            status: 'healthy',
            timestamp: new Date().toISOString(),
            database: dbStatus ? 'connected' : 'disconnected'
        });
    } catch (error) {
        res.status(500).json({
            status: 'unhealthy',
            timestamp: new Date().toISOString(),
            error: error.message
        });
    }
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error('❌ Error:', err);
    res.status(500).json({ 
        success: false, 
        error: 'Internal Server Error',
        message: err.message
    });
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        error: 'Not Found',
        message: `Route ${req.method} ${req.url} not found`
    });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`✅ Server running on port ${PORT}`);
    console.log(`🔗 Health check available at: http://localhost:${PORT}/health`);
});
