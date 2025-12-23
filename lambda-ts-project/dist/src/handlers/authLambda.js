"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.handler = void 0;
const validation_1 = require("../utils/validation");
const handler = async (event) => {
    const { email, password } = event;
    if (!(0, validation_1.validateEmail)(email) || !(0, validation_1.validatePassword)(password)) {
        return { success: false, error: 'Invalid email or password' };
    }
    return { success: true, token: 'mockToken123' };
};
exports.handler = handler;
