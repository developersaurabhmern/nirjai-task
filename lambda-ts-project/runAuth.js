const { handler } = require('./dist/handlers/authLambda');

handler({ email: 'test@test.com', password: 'password123' }).then(console.log);
