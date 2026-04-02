import jwt from 'jsonwebtoken'

const SECRET = process.env.JWT_SECRET || 'lumino_super_secret_2025'

export function authMiddleware(req, res, next) {
  const header = req.headers.authorization
  if (!header || !header.startsWith('Bearer '))
    return res.status(401).json({ error: 'No token provided' })
  try {
    req.admin = jwt.verify(header.slice(7), SECRET)
    next()
  } catch {
    res.status(401).json({ error: 'Invalid or expired token' })
  }
}

export function signToken(payload) {
  return jwt.sign(payload, SECRET, { expiresIn: '8h' })
}
