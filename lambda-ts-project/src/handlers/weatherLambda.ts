import { fetchWithRetry } from '../utils/apiClient';
import { logError } from '../utils/logger';

interface WeatherInput {
  city: string;
}

interface WeatherOutput {
  city: string;
  temp: number;
  conditions: string;
}

interface WeatherError {
  error: 'API_ERROR' | 'VALIDATION_ERROR';
  message: string;
}

export const handler = async (event: WeatherInput): Promise<WeatherOutput | WeatherError> => {
  const { city } = event;

  if (!city) {
    return { error: 'VALIDATION_ERROR', message: 'City is required' };
  }

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=mock_key`;

  try {
    const data = await fetchWithRetry(url);
    return {
      city: data.name,
      temp: Math.round(data.main.temp - 273.15),
      conditions: data.weather[0].main
    };
  } catch (err: any) {
    logError(err.message);
    return { error: 'API_ERROR', message: err.message };
  }
};
