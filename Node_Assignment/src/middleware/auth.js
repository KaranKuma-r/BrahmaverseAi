import jwt from 'jsonwebtoken'
import { config } from '../config/env.js'

export function requireAuth(req, res, next) {
  const header = req.headers.authorization || ''
  const [scheme, token] = header.split(' ')

  if (scheme !== 'Bearer' || !token) {
    return res.status(401).json({ message: 'Authentication token is required' })
  }

  try {
    const payload = jwt.verify(token, config.jwtSecret)
    req.counselor = { id: payload.sub, email: payload.email }
    next()
  } catch {
    return res.status(401).json({ message: 'Invalid or expired token' })
  }
}
