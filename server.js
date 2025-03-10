require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');
const connectDB = require('./config/db');
const twilioRoutes = require('./routes/twilioRoutes');
const gmailRoutes = require('./routes/gmailRoutes');
const whatsappRoutes = require('./routes/whatsappRoutes');
const telegramRoutes = require('./routes/telegramRoutes');
/*const slackRoutes = require('./routes/slackRoutes');
const salesforceRoutes = require('./routes/salesforceRoutes');
const hubspotRoutes = require('./routes/hubspotRoutes');
const freshdeskRoutes = require('./routes/freshdeskRoutes');
const zendeskRoutes = require('./routes/zendeskRoutes');
const serviceNowRoutes = require('./routes/serviceNowRoutes');*/

const app = express();
connectDB();
corsOptions= {
    origin: '*' , // Only allow requests from your frontend domain
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
}

app.use(cors());
app.use(bodyParser.json());
app.use('/api/twilio', twilioRoutes);
app.use('/api/gmail', gmailRoutes);
app.use('/api/whatsapp', whatsappRoutes);
app.use('/api/telegram', telegramRoutes);
//app.use('/api/slack', slackRoutes);
/*app.use('/api/salesforce', salesforceRoutes);
app.use('/api/hubspot', hubspotRoutes);
app.use('/api/freshdesk', freshdeskRoutes);
app.use('/api/zendesk', zendeskRoutes);
app.use('/api/servicenow', serviceNowRoutes);*/

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`✅ Server running on port ${PORT}`);
});
