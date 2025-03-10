const express = require('express');
const router = express.Router();

// CRM Integrations
router.use('/integrations/salesforce', require('./crm/integration_salesforce'));
router.use('/integrations/hubspot', require('./crm/integration_hubspot'));

// Chat Integrations
router.use('/integrations/slack', require('./chat/integration_slack'));

// Email Integrations (to be added)
// Communication Integrations (to be added)
// Ticketing Integrations (to be added)
// Authentication Integrations (to be added)
// Analytics/Project/Support Integrations (to be added)

module.exports = router;
