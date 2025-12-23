interface AuthHeader {
  authorization?: string;
}

interface AuthResponse {
  isAuthorized: boolean;
}

export const handler = async (event: AuthHeader): Promise<AuthResponse> => {
  const token = event.authorization?.replace('Bearer ', '');
  return { isAuthorized: token === 'validToken123' };
};
