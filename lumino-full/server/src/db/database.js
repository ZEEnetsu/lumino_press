/**
 * database.js — Pure Node.js JSON file store (ESM)
 */

import fs   from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

const DATA_DIR = path.join(__dirname, '../../data')
const DB_FILE  = path.join(DATA_DIR, 'db.json')

const EMPTY_DB = {
  admins:       [],
  enquiries:    [],
  content:      {},
  services:     [],
  portfolio:    [],
  process:      [],
  testimonials: [],
  _sequences:   { enquiries: 0, services: 0, portfolio: 0, process: 0, testimonials: 0, admins: 0 },
}

function load() {
  try {
    if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true })
    if (!fs.existsSync(DB_FILE))  return structuredClone(EMPTY_DB)
    return JSON.parse(fs.readFileSync(DB_FILE, 'utf8'))
  } catch {
    return structuredClone(EMPTY_DB)
  }
}

function save(data) {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true })
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf8')
}

function nextId(data, table) {
  data._sequences[table] = (data._sequences[table] || 0) + 1
  return data._sequences[table]
}

function now() { return new Date().toISOString().replace('T', ' ').slice(0, 19) }

function normaliseTags(tags) {
  if (Array.isArray(tags))      return tags.map(t => t.trim()).join(',')
  if (typeof tags === 'string') return tags
  return ''
}

const db = {
  // ── ADMINS ────────────────────────────────────────────
  getAdminByEmail(email) {
    return load().admins.find(a => a.email === email.toLowerCase()) || null
  },
  getAdminById(id) {
    return load().admins.find(a => a.id === id) || null
  },
  createAdmin({ email, password, name }) {
    const data = load()
    if (data.admins.find(a => a.email === email.toLowerCase()))
      throw new Error('Admin already exists')
    const admin = { id: nextId(data, 'admins'), email: email.toLowerCase(), password, name, created_at: now() }
    data.admins.push(admin)
    save(data)
    return admin
  },
  updateAdminPassword(id, hash) {
    const data = load()
    const a = data.admins.find(a => a.id === id)
    if (a) { a.password = hash; save(data) }
  },

  // ── ENQUIRIES ─────────────────────────────────────────
  createEnquiry({ first = '', last = '', email, company = '', service = '', brief = '' }) {
    const data = load()
    const eq = { id: nextId(data, 'enquiries'), first, last, email, company, service, brief, status: 'new', created_at: now() }
    data.enquiries.push(eq)
    save(data)
    return eq
  },
  getEnquiries({ status = 'all', search = '', page = 1, limit = 20 } = {}) {
    const data = load()
    let list = [...data.enquiries].reverse()
    if (status !== 'all') list = list.filter(e => e.status === status)
    if (search) {
      const s = search.toLowerCase()
      list = list.filter(e =>
        (e.first   || '').toLowerCase().includes(s) ||
        (e.last    || '').toLowerCase().includes(s) ||
        (e.email   || '').toLowerCase().includes(s) ||
        (e.company || '').toLowerCase().includes(s)
      )
    }
    const total  = list.length
    const offset = (page - 1) * limit
    return { data: list.slice(offset, offset + limit), total }
  },
  getEnquiryById(id) {
    return load().enquiries.find(e => e.id === Number(id)) || null
  },
  updateEnquiryStatus(id, status) {
    const data = load()
    const e = data.enquiries.find(e => e.id === Number(id))
    if (e) { e.status = status; save(data) }
  },
  deleteEnquiry(id) {
    const data = load()
    data.enquiries = data.enquiries.filter(e => e.id !== Number(id))
    save(data)
  },
  getEnquiryStats() {
    const data = load()
    const all  = data.enquiries
    const daily = []
    for (let i = 6; i >= 0; i--) {
      const d = new Date(); d.setDate(d.getDate() - i)
      const day = d.toISOString().slice(0, 10)
      daily.push({ day, count: all.filter(e => (e.created_at || '').startsWith(day)).length })
    }
    const svcMap = {}
    for (const e of all) {
      if (e.service) svcMap[e.service] = (svcMap[e.service] || 0) + 1
    }
    return {
      total:   all.length,
      new:     all.filter(e => e.status === 'new').length,
      replied: all.filter(e => e.status === 'replied').length,
      closed:  all.filter(e => e.status === 'closed').length,
      daily,
      byService: Object.entries(svcMap).map(([service, count]) => ({ service, count })).sort((a, b) => b.count - a.count),
    }
  },

  // ── CONTENT ──────────────────────────────────────────
  getContent() { return load().content || {} },
  setContent(updates) {
    const data = load()
    data.content = { ...(data.content || {}), ...updates }
    save(data)
  },

  // ── SERVICES ─────────────────────────────────────────
  getServices() { return [...load().services].sort((a, b) => a.sort_order - b.sort_order) },
  createService({ name, desc = '', tags = '', icon = 'packaging', color = '#4F8EF7', sort_order = 99 }) {
    const data = load()
    const svc = { id: nextId(data, 'services'), name, desc, tags: normaliseTags(tags), icon, color, sort_order: Number(sort_order) }
    data.services.push(svc); save(data); return svc
  },
  updateService(id, body) {
    const data = load()
    const i = data.services.findIndex(s => s.id === Number(id))
    if (i > -1) { data.services[i] = { ...data.services[i], ...body, id: Number(id), tags: normaliseTags(body.tags), sort_order: Number(body.sort_order || 0) }; save(data) }
  },
  deleteService(id) {
    const data = load(); data.services = data.services.filter(s => s.id !== Number(id)); save(data)
  },

  // ── PORTFOLIO ─────────────────────────────────────────
  getPortfolio() { return [...load().portfolio].sort((a, b) => a.sort_order - b.sort_order) },
  createPortfolioItem({ title, cat = 'packaging', span = 'sm', color = '#1A1D26', sort_order = 99 }) {
    const data = load()
    const item = { id: nextId(data, 'portfolio'), title, cat, span, color, sort_order: Number(sort_order) }
    data.portfolio.push(item); save(data); return item
  },
  updatePortfolioItem(id, body) {
    const data = load()
    const i = data.portfolio.findIndex(p => p.id === Number(id))
    if (i > -1) { data.portfolio[i] = { ...data.portfolio[i], ...body, id: Number(id), sort_order: Number(body.sort_order || 0) }; save(data) }
  },
  deletePortfolioItem(id) {
    const data = load(); data.portfolio = data.portfolio.filter(p => p.id !== Number(id)); save(data)
  },

  // ── PROCESS ───────────────────────────────────────────
  getProcess() { return [...load().process].sort((a, b) => a.sort_order - b.sort_order) },
  createProcessStep({ num = '', title, desc = '', sort_order = 99 }) {
    const data = load()
    const step = { id: nextId(data, 'process'), num, title, desc, sort_order: Number(sort_order) }
    data.process.push(step); save(data); return step
  },
  updateProcessStep(id, body) {
    const data = load()
    const i = data.process.findIndex(p => p.id === Number(id))
    if (i > -1) { data.process[i] = { ...data.process[i], ...body, id: Number(id), sort_order: Number(body.sort_order || 0) }; save(data) }
  },
  deleteProcessStep(id) {
    const data = load(); data.process = data.process.filter(p => p.id !== Number(id)); save(data)
  },

  // ── TESTIMONIALS ──────────────────────────────────────
  getTestimonials() { return [...load().testimonials].sort((a, b) => a.sort_order - b.sort_order) },
  createTestimonial({ quote, author = '', role = '', sort_order = 99 }) {
    const data = load()
    const tm = { id: nextId(data, 'testimonials'), quote, author, role, sort_order: Number(sort_order) }
    data.testimonials.push(tm); save(data); return tm
  },
  updateTestimonial(id, body) {
    const data = load()
    const i = data.testimonials.findIndex(t => t.id === Number(id))
    if (i > -1) { data.testimonials[i] = { ...data.testimonials[i], ...body, id: Number(id), sort_order: Number(body.sort_order || 0) }; save(data) }
  },
  deleteTestimonial(id) {
    const data = load(); data.testimonials = data.testimonials.filter(t => t.id !== Number(id)); save(data)
  },
}

export default db
