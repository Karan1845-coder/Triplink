"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.analyzeMood = analyzeMood;
const sentiment_1 = __importDefault(require("sentiment"));
const sentiment = new sentiment_1.default();
function analyzeMood(text) {
    const res = sentiment.analyze(text);
    if (res.score > 1)
        return 'positive';
    if (res.score < -1)
        return 'negative';
    return 'neutral';
}
//# sourceMappingURL=sentiment.js.map