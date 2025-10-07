import { Request, Response, NextFunction } from 'express'
import jwt from 'jsonwebtoken'

export interface AuthRequest extends Request {
  userId?: string
}

export function requireAuth(req: AuthRequest, res: Response, next: NextFunction) {
  try {
    const token = req.headers.authorization?.split(' ')[1]
    if (!token) return res.status(401).json({ error: 'unauthorized' })
    const decoded = jwt.verify(token, process.env.JWT_SECRET as string) as { sub: string }
    req.userId = decoded.sub
    next()
  } catch {
    return res.status(401).json({ error: 'unauthorized' })
  }
}
