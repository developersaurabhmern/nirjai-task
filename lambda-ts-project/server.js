const express = require('express');
const bodyParser = require('body-parser');
const routes = require('./express-routes/index.route');

const app = express();
app.use(bodyParser.json());

// Use modular routes
app.use('/', routes);

const PORT = 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
