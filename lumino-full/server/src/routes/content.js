import express from 'express'
import db      from '../db/database.js'
import { authMiddleware } from '../middleware/auth.js'

const router = express.Router()

// ── Public reads ──────────────────────────────────────────
router.get('/', (req, res) => res.json(db.getContent()))

router.get('/services', (req, res) =>
  res.json(db.getServices().map(s => ({
    ...s, tags: s.tags ? s.tags.split(',').map(t => t.trim()).filter(Boolean) : [],
  })))
)

router.get('/portfolio',    (req, res) => res.json(db.getPortfolio()))
router.get('/process',      (req, res) => res.json(db.getProcess()))
router.get('/testimonials', (req, res) => res.json(db.getTestimonials()))

// ── Protected writes ──────────────────────────────────────
router.put('/', authMiddleware, (req, res) => { db.setContent(req.body); res.json({ success: true }) })

router.post('/services',       authMiddleware, (req, res) => res.status(201).json(db.createService(req.body)))
router.put('/services/:id',    authMiddleware, (req, res) => { db.updateService(req.params.id, req.body); res.json({ success: true }) })
router.delete('/services/:id', authMiddleware, (req, res) => { db.deleteService(req.params.id); res.json({ success: true }) })

router.post('/portfolio',       authMiddleware, (req, res) => res.status(201).json(db.createPortfolioItem(req.body)))
router.put('/portfolio/:id',    authMiddleware, (req, res) => { db.updatePortfolioItem(req.params.id, req.body); res.json({ success: true }) })
router.delete('/portfolio/:id', authMiddleware, (req, res) => { db.deletePortfolioItem(req.params.id); res.json({ success: true }) })

router.post('/process',       authMiddleware, (req, res) => res.status(201).json(db.createProcessStep(req.body)))
router.put('/process/:id',    authMiddleware, (req, res) => { db.updateProcessStep(req.params.id, req.body); res.json({ success: true }) })
router.delete('/process/:id', authMiddleware, (req, res) => { db.deleteProcessStep(req.params.id); res.json({ success: true }) })

router.post('/testimonials',       authMiddleware, (req, res) => res.status(201).json(db.createTestimonial(req.body)))
router.put('/testimonials/:id',    authMiddleware, (req, res) => { db.updateTestimonial(req.params.id, req.body); res.json({ success: true }) })
router.delete('/testimonials/:id', authMiddleware, (req, res) => { db.deleteTestimonial(req.params.id); res.json({ success: true }) })

export default router
