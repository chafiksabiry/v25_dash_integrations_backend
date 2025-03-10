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

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`✅ Server running on port ${PORT}`);
});
