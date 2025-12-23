"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.fetchWithRetry = void 0;
const axios_1 = __importDefault(require("axios"));
const logger_1 = require("./logger");
const cache = new Map();
const fetchWithRetry = async (url, retries = 2, delay = 1000) => {
    const now = Date.now();
    const cached = cache.get(url);
    if (cached && cached.expiry > now) {
        return cached.data;
    }
    for (let attempt = 0; attempt <= retries; attempt++) {
        try {
            const response = await axios_1.default.get(url);
            const data = response.data;
            cache.set(url, { data, expiry: now + 60000 }); // cache 1 minute
            return data;
        }
        catch (error) {
            (0, logger_1.logError)(`Attempt ${attempt + 1} failed: ${error.message}`);
            if (attempt < retries) {
                await new Promise((res) => setTimeout(res, delay));
                delay *= 2; // exponential backoff
            }
            else {
                throw new Error('API_ERROR: Failed after retries');
            }
        }
    }
};
exports.fetchWithRetry = fetchWithRetry;
