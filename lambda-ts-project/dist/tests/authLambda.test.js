"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const authLambda_1 = require("../src/handlers/authLambda");
describe('Auth Lambda', () => {
    it('returns success for valid input', async () => {
        const response = await (0, authLambda_1.handler)({ email: 'test@test.com', password: 'password123' });
        expect(response).toEqual({ success: true, token: 'mockToken123' });
    });
    it('returns error for invalid input', async () => {
        const response = await (0, authLambda_1.handler)({ email: 'invalid', password: '123' });
        expect(response).toEqual({ success: false, error: 'Invalid email or password' });
    });
});
