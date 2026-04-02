import express from 'express'
import db      from '../db/database.js'
import { authMiddleware }          from '../middleware/auth.js'
import { sendEnquiryNotification } from '../services/mailer.js'

const router = express.Router()

// POST /api/enquiries — public, contact form
router.post('/', async (req, res) => {
  try {
    const { first = '', last = '', email, company = '', service = '', brief = '' } = req.body
    if (!email) return res.status(400).json({ error: 'Email is required' })
    const enquiry = db.createEnquiry({ first, last, email, company, service, brief })
    sendEnquiryNotification(enquiry) // non-blocking
    res.status(201).json({ success: true, id: enquiry.id })
  } catch (err) {
    console.error('[Enquiry POST]', err)
    res.status(500).json({ error: 'Server error' })
  }
})

// GET /api/enquiries/stats/summary — must be ABOVE /:id
router.get('/stats/summary', authMiddleware, (req, res) => {
  try { res.json(db.getEnquiryStats()) }
  catch (err) { res.status(500).json({ error: 'Server error' }) }
})

router.get('/', authMiddleware, (req, res) => {
  try {
    const { status = 'all', search = '', page = 1, limit = 20 } = req.query
    res.json(db.getEnquiries({ status, search, page: Number(page), limit: Number(limit) }))
  } catch (err) { res.status(500).json({ error: 'Server error' }) }
})

router.get('/:id', authMiddleware, (req, res) => {
  const eq = db.getEnquiryById(req.params.id)
  if (!eq) return res.status(404).json({ error: 'Not found' })
  res.json(eq)
})

router.patch('/:id/status', authMiddleware, (req, res) => {
  const { status } = req.body
  if (!['new', 'replied', 'closed'].includes(status))
    return res.status(400).json({ error: 'Invalid status' })
  db.updateEnquiryStatus(req.params.id, status)
  res.json({ success: true })
})

router.delete('/:id', authMiddleware, (req, res) => {
  db.deleteEnquiry(req.params.id)
  res.json({ success: true })
})

export default router
