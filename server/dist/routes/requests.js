"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_1 = require("../middleware/auth");
const Request_1 = require("../models/Request");
const router = (0, express_1.Router)();
router.get('/', auth_1.requireAuth, async (req, res) => {
    const sent = await Request_1.RequestModel.find({ from: req.userId });
    const received = await Request_1.RequestModel.find({ to: req.userId });
    res.json({ sent, received });
});
router.post('/', auth_1.requireAuth, async (req, res) => {
    const { to } = req.body;
    const r = await Request_1.RequestModel.create({ from: req.userId, to });
    res.json(r);
});
router.post('/:id/accept', auth_1.requireAuth, async (req, res) => {
    const r = await Request_1.RequestModel.findOneAndUpdate({ _id: req.params.id, to: req.userId }, { status: 'accepted' }, { new: true });
    res.json(r);
});
router.post('/:id/reject', auth_1.requireAuth, async (req, res) => {
    const r = await Request_1.RequestModel.findOneAndUpdate({ _id: req.params.id, to: req.userId }, { status: 'rejected' }, { new: true });
    res.json(r);
});
exports.default = router;
//# sourceMappingURL=requests.js.map