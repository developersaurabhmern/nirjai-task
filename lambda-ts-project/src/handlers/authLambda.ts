import { validateEmail, validatePassword } from '../utils/validation';

interface AuthInput {
  email: string;
  password: string;
}

interface AuthSuccess {
  success: true;
  token: string;
}

interface AuthError {
  success: false;
  error: string;
}

export const handler = async (event: AuthInput): Promise<AuthSuccess | AuthError> => {
  const { email, password } = event;

  if (!validateEmail(email) || !validatePassword(password)) {
    return { success: false, error: 'Invalid email or password' };
  }

  return { success: true, token: 'mockToken123' };
};
