export const validateEmail = (email: string): boolean => email.includes('@');
export const validatePassword = (password: string): boolean => password.length >= 8;
