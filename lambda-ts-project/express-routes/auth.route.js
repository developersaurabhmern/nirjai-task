const express = require('express');
const router = express.Router();
const { handler: authHandler } = require('../dist/handlers/authLambda');

router.post('/auth', async (req, res) => {
  try {
    const { email, password } = req.body;
    const result = await authHandler({ email, password });
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
