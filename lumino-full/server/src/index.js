import 'dotenv/config'
import express  from 'express'
import cors     from 'cors'
import morgan   from 'morgan'

import authRoutes    from './routes/auth.js'
import enquiryRoutes from './routes/enquiries.js'
import contentRoutes from './routes/content.js'
import { verifyMailer } from './services/mailer.js'

const app  = express()
const PORT = process.env.PORT || 4000

app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:5174', 'http://localhost:3000'],
  credentials: true,
}))
app.use(express.json())
app.use(morgan('dev'))

app.use('/api/auth',      authRoutes)
app.use('/api/enquiries', enquiryRoutes)
app.use('/api/content',   contentRoutes)

app.get('/api/health', (_, res) => res.json({
  status: 'ok',
  time:   new Date().toISOString(),
  email:  process.env.GMAIL_USER ? `configured → ${process.env.NOTIFY_TO}` : 'not configured',
}))

app.use((req, res) => res.status(404).json({ error: `Not found: ${req.method} ${req.path}` }))
app.use((err, req, res, next) => { console.error(err); res.status(500).json({ error: 'Internal server error' }) })

app.listen(PORT, async () => {
  console.log(`
╔══════════════════════════════════════════╗
║       Lumino Press API  v2.0  (ESM)      ║
╠══════════════════════════════════════════╣
║  http://localhost:${PORT}                   ║
╚══════════════════════════════════════════╝`)
  await verifyMailer()
})
