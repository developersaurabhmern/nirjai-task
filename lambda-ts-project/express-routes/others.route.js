const express = require('express');
const router = express.Router();

const { handler: weatherHandler } = require('../dist/handlers/weatherLambda');
const { handler: authorizerHandler } = require('../dist/handlers/authorizerLambda');
const authMiddleware = require('../middleware/authMiddleware');

// Weather endpoint
router.post('/weather', authMiddleware, async (req, res) => {
    try {
        const result = await weatherHandler(req.body);
        res.json(result);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Authorizer endpoint
router.post('/authorize', authMiddleware, async (req, res) => {
    try {
        const result = await authorizerHandler(req.body);
        res.json(result);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
