import type { User } from '../models/User'

export function scoreCompatibility(a: Partial<User>, b: Partial<User>): number {
  let score = 50
  if (a.destination && b.destination && a.destination === b.destination) score += 10
  if (a.travelStyle && b.travelStyle && a.travelStyle === b.travelStyle) score += 10
  const ai = new Set((a.interests || []) as string[])
  const bi = new Set((b.interests || []) as string[])
  const overlap = [...ai].filter((i) => bi.has(i)).length
  score += Math.min(20, overlap * 5)
  return Math.min(100, score)
}
