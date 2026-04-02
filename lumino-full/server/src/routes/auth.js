import express        from 'express'
import bcrypt         from 'bcryptjs'
import db             from '../db/database.js'
import { signToken, authMiddleware } from '../middleware/auth.js'

const router = express.Router()

router.post('/login', (req, res) => {
  try {
    const { email, password } = req.body
    if (!email || !password)
      return res.status(400).json({ error: 'Email and password required' })
    const admin = db.getAdminByEmail(email)
    if (!admin || !bcrypt.compareSync(password, admin.password))
      return res.status(401).json({ error: 'Invalid credentials' })
    const { password: _, ...safe } = admin
    res.json({ token: signToken({ id: admin.id, email: admin.email, name: admin.name }), admin: safe })
  } catch (err) {
    console.error(err); res.status(500).json({ error: 'Server error' })
  }
})

router.get('/me', authMiddleware, (req, res) => {
  res.json({ admin: req.admin })
})

router.put('/password', authMiddleware, (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body
    if (!currentPassword || !newPassword)
      return res.status(400).json({ error: 'Both fields required' })
    if (newPassword.length < 6)
      return res.status(400).json({ error: 'Password must be at least 6 characters' })
    const admin = db.getAdminById(req.admin.id)
    if (!admin || !bcrypt.compareSync(currentPassword, admin.password))
      return res.status(401).json({ error: 'Current password incorrect' })
    db.updateAdminPassword(req.admin.id, bcrypt.hashSync(newPassword, 10))
    res.json({ success: true })
  } catch (err) {
    console.error(err); res.status(500).json({ error: 'Server error' })
  }
})

export default router
