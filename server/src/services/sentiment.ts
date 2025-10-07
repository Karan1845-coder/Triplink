import Sentiment from 'sentiment'

const sentiment = new Sentiment()

export function analyzeMood(text: string): 'positive'|'neutral'|'negative' {
  const res = sentiment.analyze(text)
  if (res.score > 1) return 'positive'
  if (res.score < -1) return 'negative'
  return 'neutral'
}
