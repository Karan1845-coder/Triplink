"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_1 = require("../middleware/auth");
const User_1 = require("../models/User");
const router = (0, express_1.Router)();
router.get('/me', auth_1.requireAuth, async (req, res) => {
    const me = await User_1.UserModel.findById(req.userId);
    res.json(me);
});
router.put('/me', auth_1.requireAuth, async (req, res) => {
    const me = await User_1.UserModel.findByIdAndUpdate(req.userId, req.body, { new: true });
    res.json(me);
});
router.get('/:id', auth_1.requireAuth, async (req, res) => {
    const u = await User_1.UserModel.findById(req.params.id);
    res.json(u);
});
exports.default = router;
//# sourceMappingURL=profile.js.map