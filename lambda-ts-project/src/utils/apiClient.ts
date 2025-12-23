import axios from 'axios';
import { logError } from './logger';

const cache = new Map<string, { data: any; expiry: number }>();

export const fetchWithRetry = async (url: string, retries = 2, delay = 1000): Promise<any> => {
  const now = Date.now();
  const cached = cache.get(url);
  if (cached && cached.expiry > now) {
    return cached.data;
  }

  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      const response = await axios.get(url);
      const data = response.data;
      cache.set(url, { data, expiry: now + 60000 }); // cache 1 minute
      return data;
    } catch (error: any) {
      logError(`Attempt ${attempt + 1} failed: ${error.message}`);
      if (attempt < retries) {
        await new Promise((res) => setTimeout(res, delay));
        delay *= 2; // exponential backoff
      } else {
        throw new Error('API_ERROR: Failed after retries');
      }
    }
  }
};
