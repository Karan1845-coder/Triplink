"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_1 = require("../middleware/auth");
const User_1 = require("../models/User");
const matchmaking_1 = require("../services/matchmaking");
const router = (0, express_1.Router)();
router.get('/', auth_1.requireAuth, async (req, res) => {
    const me = await User_1.UserModel.findById(req.userId);
    if (!me)
        return res.json([]);
    const others = await User_1.UserModel.find({ _id: { $ne: me._id } }).limit(20);
    const withScores = others.map((u) => ({ user: u, score: (0, matchmaking_1.scoreCompatibility)(me, u) }));
    withScores.sort((a, b) => b.score - a.score);
    res.json(withScores);
});
exports.default = router;
//# sourceMappingURL=recommend.js.map