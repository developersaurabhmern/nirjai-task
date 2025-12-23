"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.handler = void 0;
const apiClient_1 = require("../utils/apiClient");
const logger_1 = require("../utils/logger");
const handler = async (event) => {
    const { city } = event;
    if (!city) {
        return { error: 'VALIDATION_ERROR', message: 'City is required' };
    }
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=mock_key`;
    try {
        const data = await (0, apiClient_1.fetchWithRetry)(url);
        return {
            city: data.name,
            temp: Math.round(data.main.temp - 273.15),
            conditions: data.weather[0].main
        };
    }
    catch (err) {
        (0, logger_1.logError)(err.message);
        return { error: 'API_ERROR', message: err.message };
    }
};
exports.handler = handler;
