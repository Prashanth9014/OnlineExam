"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerUser = registerUser;
exports.loginUser = loginUser;
const User_1 = require("../models/User");
const password_1 = require("../utils/password");
const jwt_1 = require("../utils/jwt");
async function registerUser(input) {
    const { name, email, password, role = 'candidate' } = input;
    const existing = await User_1.User.findOne({ email: email.toLowerCase() }).exec();
    if (existing) {
        throw new Error('User with this email already exists');
    }
    const hashedPassword = await (0, password_1.hashPassword)(password);
    const userDoc = await User_1.User.create({
        name,
        email: email.toLowerCase(),
        password: hashedPassword,
        role,
    });
    const token = (0, jwt_1.signToken)({ userId: userDoc.id, role: userDoc.role });
    return {
        user: {
            id: userDoc.id,
            name: userDoc.name,
            email: userDoc.email,
            role: userDoc.role,
            createdAt: userDoc.createdAt,
        },
        token,
    };
}
async function loginUser(input) {
    const { email, password } = input;
    const userDoc = await User_1.User.findOne({ email: email.toLowerCase() }).exec();
    if (!userDoc) {
        throw new Error('Invalid email or password');
    }
    const isMatch = await (0, password_1.comparePassword)(password, userDoc.password);
    if (!isMatch) {
        throw new Error('Invalid email or password');
    }
    const token = (0, jwt_1.signToken)({ userId: userDoc.id, role: userDoc.role });
    return {
        user: {
            id: userDoc.id,
            name: userDoc.name,
            email: userDoc.email,
            role: userDoc.role,
            createdAt: userDoc.createdAt,
        },
        token,
    };
}
