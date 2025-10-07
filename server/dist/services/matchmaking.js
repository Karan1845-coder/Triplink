"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.scoreCompatibility = scoreCompatibility;
function scoreCompatibility(a, b) {
    let score = 50;
    if (a.destination && b.destination && a.destination === b.destination)
        score += 10;
    if (a.travelStyle && b.travelStyle && a.travelStyle === b.travelStyle)
        score += 10;
    const ai = new Set((a.interests || []));
    const bi = new Set((b.interests || []));
    const overlap = [...ai].filter((i) => bi.has(i)).length;
    score += Math.min(20, overlap * 5);
    return Math.min(100, score);
}
//# sourceMappingURL=matchmaking.js.map