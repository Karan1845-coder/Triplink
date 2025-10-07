import User from '../models/User.js';

let openAIClient = null;
async function getOpenAI() {
  if (openAIClient !== null) return openAIClient;
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    openAIClient = null;
    return null;
  }
  try {
    const { default: OpenAI } = await import('openai');
    openAIClient = new OpenAI({ apiKey });
    return openAIClient;
  } catch {
    openAIClient = null;
    return null;
  }
}

export async function computeCompatibility(userAId, userBId) {
  // Simple heuristic fallback without OpenAI to ensure offline functionality
  const [a, b] = await Promise.all([
    User.findById(userAId),
    User.findById(userBId),
  ]);
  if (!a || !b) return 0.0;
  const aPrefs = a.preferences || {};
  const bPrefs = b.preferences || {};
  let score = 0;
  if (aPrefs.destination && bPrefs.destination && aPrefs.destination === bPrefs.destination) score += 0.3;
  if (aPrefs.travelStyle && bPrefs.travelStyle && aPrefs.travelStyle === bPrefs.travelStyle) score += 0.3;
  const aInterests = new Set(aPrefs.interests || []);
  const bInterests = new Set(bPrefs.interests || []);
  const overlap = [...aInterests].filter((i) => bInterests.has(i)).length;
  if (overlap > 0) score += Math.min(0.4, overlap * 0.1);
  return Math.min(0.99, score);
}

export async function generateRecommendations(forUserId, limit = 10) {
  const users = await User.find({ _id: { $ne: forUserId } }).limit(50);
  const withScores = await Promise.all(
    users.map(async (u) => ({ user: u, score: await computeCompatibility(forUserId, u.id) }))
  );
  return withScores
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((x) => ({ ...x.user.toObject(), matchScore: x.score }));
}
