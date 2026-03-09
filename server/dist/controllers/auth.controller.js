"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getMe = void 0;
exports.register = register;
exports.login = login;
const auth_service_1 = require("../services/auth.service");
function validateRegisterBody(body) {
    const { name, email, password, role } = body;
    if (!name || typeof name !== 'string') {
        throw new Error('Name is required');
    }
    if (!email || typeof email !== 'string') {
        throw new Error('Email is required');
    }
    if (!password || typeof password !== 'string' || password.length < 6) {
        throw new Error('Password must be at least 6 characters long');
    }
    if (role && role !== 'admin' && role !== 'candidate') {
        throw new Error('Role must be admin or candidate');
    }
    return { name, email, password, role };
}
function validateLoginBody(body) {
    const { email, password } = body;
    if (!email || typeof email !== 'string') {
        throw new Error('Email is required');
    }
    if (!password || typeof password !== 'string') {
        throw new Error('Password is required');
    }
    return { email, password };
}
function isValidationOrAuthError(message) {
    const known = [
        'Name is required',
        'Email is required',
        'Password is required',
        'Password must be at least 6 characters long',
        'Role must be admin or candidate',
    ];
    return known.includes(message) || message.includes('exists') || message.includes('Invalid email');
}
async function register(req, res, next) {
    try {
        const input = validateRegisterBody(req.body);
        const result = await (0, auth_service_1.registerUser)(input);
        res.status(201).json(result);
    }
    catch (error) {
        if (error instanceof Error && isValidationOrAuthError(error.message)) {
            const msg = error.message.includes('Invalid email') ? 'Invalid email or password' : error.message;
            res.status(400).json({ message: msg });
            return;
        }
        next(error);
    }
}
async function login(req, res, next) {
    try {
        const input = validateLoginBody(req.body);
        const result = await (0, auth_service_1.loginUser)(input);
        res.status(200).json(result);
    }
    catch (error) {
        if (error instanceof Error && isValidationOrAuthError(error.message)) {
            const msg = error.message.includes('Invalid email') ? 'Invalid email or password' : error.message;
            res.status(400).json({ message: msg });
            return;
        }
        next(error);
    }
}
const getMe = async (req, res) => {
    res.json({
        message: "User authenticated",
        user: req.user
    });
};
exports.getMe = getMe;
