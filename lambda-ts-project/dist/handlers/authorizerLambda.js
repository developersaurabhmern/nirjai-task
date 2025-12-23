"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.handler = void 0;
const handler = async (event) => {
    const token = event.authorization?.replace('Bearer ', '');
    return { isAuthorized: token === 'validToken123' };
};
exports.handler = handler;
