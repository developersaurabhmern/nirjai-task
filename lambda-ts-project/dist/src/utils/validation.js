"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validatePassword = exports.validateEmail = void 0;
const validateEmail = (email) => email.includes('@');
exports.validateEmail = validateEmail;
const validatePassword = (password) => password.length >= 8;
exports.validatePassword = validatePassword;
