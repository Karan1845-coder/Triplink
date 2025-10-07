"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const bcrypt_1 = __importDefault(require("bcrypt"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const google_auth_library_1 = require("google-auth-library");
const User_1 = require("../models/User");
const router = (0, express_1.Router)();
router.post('/signup', async (req, res) => {
    const { email, password, name } = req.body;
    const exists = await User_1.UserModel.findOne({ email });
    if (exists)
        return res.status(400).json({ error: 'email_exists' });
    const passwordHash = password ? await bcrypt_1.default.hash(password, 10) : undefined;
    const user = await User_1.UserModel.create({ email, passwordHash, name });
    const token = jsonwebtoken_1.default.sign({}, process.env.JWT_SECRET, { subject: user.id });
    res.json({ token, user });
});
router.post('/login', async (req, res) => {
    const { email, password } = req.body;
    const user = await User_1.UserModel.findOne({ email });
    if (!user || !user.passwordHash)
        return res.status(400).json({ error: 'invalid_credentials' });
    const ok = await bcrypt_1.default.compare(password, user.passwordHash);
    if (!ok)
        return res.status(400).json({ error: 'invalid_credentials' });
    const token = jsonwebtoken_1.default.sign({}, process.env.JWT_SECRET, { subject: user.id });
    res.json({ token, user });
});
router.post('/google', async (req, res) => {
    const { credential } = req.body;
    const client = new google_auth_library_1.OAuth2Client(process.env.GOOGLE_CLIENT_ID);
    const ticket = await client.verifyIdToken({ idToken: credential, audience: process.env.GOOGLE_CLIENT_ID });
    const payload = ticket.getPayload?.();
    if (!payload?.email)
        return res.status(400).json({ error: 'google_failed' });
    let user = await User_1.UserModel.findOne({ email: payload.email });
    if (!user)
        user = await User_1.UserModel.create({ email: payload.email, googleId: payload.sub, name: payload.name });
    const token = jsonwebtoken_1.default.sign({}, process.env.JWT_SECRET, { subject: user.id });
    res.json({ token, user });
});
exports.default = router;
//# sourceMappingURL=auth.js.map