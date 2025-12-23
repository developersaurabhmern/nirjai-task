const express = require('express');
const router = express.Router();

// Import route modules
const authRoute = require('./auth.route');
const othersRoute = require('./others.route');

router.use('/', authRoute);     // /auth
router.use('/', othersRoute);   // /weather and /authorize

// Optional root route
router.get('/', (req, res) => {
  res.json("Hello Saurabh, Express is working fine");
});

module.exports = router;
