import { handler } from '../src/handlers/authLambda';

describe('Auth Lambda', () => {
  it('returns success for valid input', async () => {
    const response = await handler({ email: 'test@test.com', password: 'password123' });
    expect(response).toEqual({ success: true, token: 'mockToken123' });
  });

  it('returns error for invalid input', async () => {
    const response = await handler({ email: 'invalid', password: '123' });
    expect(response).toEqual({ success: false, error: 'Invalid email or password' });
  });
});
