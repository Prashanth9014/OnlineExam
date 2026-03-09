"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_controller_1 = require("../controllers/auth.controller");
const auth_middleware_1 = require("../middlewares/auth.middleware");
const router = (0, express_1.Router)();
// Helpful response when user opens URL in browser (GET instead of POST)
router.get('/register', (_req, res) => {
    res.status(405).json({
        message: 'Use POST to register. Example: POST /api/auth/register with body { "name", "email", "password" }',
    });
});
router.get('/login', (_req, res) => {
    res.status(405).json({
        message: 'Use POST to login. Example: POST /api/auth/login with body { "email", "password" }',
    });
});
router.post('/register', auth_controller_1.register);
router.post('/login', auth_controller_1.login);
router.get('/me', auth_middleware_1.authenticate, auth_controller_1.getMe);
exports.default = router;
