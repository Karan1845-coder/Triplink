const OpenAI = require('openai');

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

// Calculate compatibility score between two users
const calculateMatchScore = (user1, user2) => {
  let score = 0;
  let maxScore = 0;

  // Travel style match (30 points)
  maxScore += 30;
  if (user1.travelStyle === user2.travelStyle) {
    score += 30;
  } else {
    const compatibleStyles = {
      'adventure': ['eco-friendly', 'cultural'],
      'luxury': ['relaxation', 'cultural'],
      'budget': ['adventure', 'cultural'],
      'cultural': ['adventure', 'luxury', 'eco-friendly'],
      'relaxation': ['luxury'],
      'party': [],
      'eco-friendly': ['adventure', 'cultural']
    };
    if (compatibleStyles[user1.travelStyle]?.includes(user2.travelStyle)) {
      score += 15;
    }
  }

  // Interests overlap (25 points)
  maxScore += 25;
  const commonInterests = user1.interests.filter(interest => 
    user2.interests.includes(interest)
  );
  score += Math.min(25, commonInterests.length * 5);

  // Preferred destinations overlap (20 points)
  maxScore += 20;
  const commonDestinations = user1.preferredDestinations.filter(dest => 
    user2.preferredDestinations.includes(dest)
  );
  score += Math.min(20, commonDestinations.length * 7);

  // Languages overlap (15 points)
  maxScore += 15;
  if (user1.languages && user2.languages) {
    const commonLanguages = user1.languages.filter(lang => 
      user2.languages.includes(lang)
    );
    score += Math.min(15, commonLanguages.length * 8);
  }

  // Gender preference compatibility (10 points)
  maxScore += 10;
  const user1Pref = user1.preferences?.preferredGender || 'any';
  const user2Pref = user2.preferences?.preferredGender || 'any';
  
  if (user1Pref === 'any' || user2Pref === 'any' ||
      user1Pref === user2.gender || user2Pref === user1.gender) {
    score += 10;
  }

  // Normalize to 100
  return Math.round((score / maxScore) * 100);
};

// AI-powered sentiment analysis for chat messages
const analyzeSentiment = async (text) => {
  try {
    const response = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        {
          role: "system",
          content: "You are a sentiment analyzer. Analyze the sentiment of the message and respond with a JSON object containing 'score' (0-1) and 'label' (positive/neutral/negative)."
        },
        {
          role: "user",
          content: text
        }
      ],
      max_tokens: 50,
      temperature: 0.3
    });

    const result = response.choices[0].message.content;
    try {
      return JSON.parse(result);
    } catch {
      // Fallback sentiment analysis
      const positiveWords = ['great', 'amazing', 'love', 'wonderful', 'excellent', 'happy', 'excited'];
      const negativeWords = ['bad', 'terrible', 'hate', 'awful', 'horrible', 'angry', 'sad'];
      
      const lowerText = text.toLowerCase();
      const hasPositive = positiveWords.some(word => lowerText.includes(word));
      const hasNegative = negativeWords.some(word => lowerText.includes(word));
      
      if (hasPositive && !hasNegative) {
        return { score: 0.8, label: 'positive' };
      } else if (hasNegative && !hasPositive) {
        return { score: 0.2, label: 'negative' };
      } else {
        return { score: 0.5, label: 'neutral' };
      }
    }
  } catch (error) {
    console.error('Sentiment analysis error:', error);
    return { score: 0.5, label: 'neutral' };
  }
};

// AI-powered profile analysis for fake detection
const detectFakeProfile = async (user) => {
  try {
    const profileText = `
      Name: ${user.name}
      Bio: ${user.bio || 'No bio'}
      Interests: ${user.interests?.join(', ') || 'None'}
      Travel Style: ${user.travelStyle}
    `;

    const response = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        {
          role: "system",
          content: "You are a profile analyzer. Detect if a profile seems fake or suspicious. Respond with a JSON object containing 'isSuspicious' (boolean), 'confidence' (0-1), and 'reasons' (array of strings)."
        },
        {
          role: "user",
          content: profileText
        }
      ],
      max_tokens: 150,
      temperature: 0.3
    });

    const result = response.choices[0].message.content;
    try {
      return JSON.parse(result);
    } catch {
      return { isSuspicious: false, confidence: 0.5, reasons: [] };
    }
  } catch (error) {
    console.error('Fake profile detection error:', error);
    return { isSuspicious: false, confidence: 0, reasons: ['Analysis failed'] };
  }
};

// Generate personalized recommendations
const generateRecommendations = async (user, allUsers) => {
  const matches = allUsers
    .filter(u => u._id.toString() !== user._id.toString())
    .filter(u => !user.blocked.includes(u._id))
    .filter(u => !u.blocked.includes(user._id))
    .map(u => ({
      user: u,
      score: calculateMatchScore(user, u)
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 10);

  return matches;
};

module.exports = {
  calculateMatchScore,
  analyzeSentiment,
  detectFakeProfile,
  generateRecommendations
};