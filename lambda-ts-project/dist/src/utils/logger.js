"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.logError = void 0;
const logError = (message) => {
    console.error(`[ERROR] ${new Date().toISOString()} - ${message}`);
};
exports.logError = logError;
