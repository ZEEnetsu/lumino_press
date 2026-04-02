import bcrypt from 'bcryptjs'
import db from './database.js'

async function seed() {
  console.log('\n🌱  Seeding Lumino Press database…\n')

  const existing = db.getAdminByEmail('admin@luminopress.ae')
  if (!existing) {
    db.createAdmin({ email: 'admin@luminopress.ae', password: bcrypt.hashSync('Lumino@2025', 10), name: 'Lumino Admin' })
    console.log('✅  Admin created → admin@luminopress.ae / Lumino@2025')
  } else {
    console.log('ℹ️   Admin already exists — skipping')
  }

  db.setContent({
    'hero.eyebrow': "Dubai's Premier Print House",
    'hero.title':   "Where Ink Meets Artistry",
    'hero.body':    "Crafting extraordinary print experiences for the world's most discerning brands — from intimate stationery to monumental signage, every piece bearing the mark of precision.",
    'hero.stat1.num': '2400', 'hero.stat1.suffix': '+',   'hero.stat1.label': 'Projects Done',
    'hero.stat2.num': '350',  'hero.stat2.suffix': '+',   'hero.stat2.label': 'Happy Clients',
    'hero.stat3.num': '16',   'hero.stat3.suffix': 'yrs', 'hero.stat3.label': 'Excellence',
    'about.title':  "Precision is not a feature — it's a standard.",
    'about.body1':  "Since 2008, Lumino Press has served Dubai's most ambitious brands from our state-of-the-art facility in Al Quoz.",
    'about.body2':  "Every job that passes through our presses is treated as a work of art.",
    'about.stat1': '2,400+', 'about.stat1l': 'Projects Delivered',
    'about.stat2': '350+',   'about.stat2l': 'Luxury Clients',
    'about.stat3': '16+',    'about.stat3l': 'Years of Excellence',
    'about.stat4': '4',      'about.stat4l': 'ISO Certifications',
    'contact.studio': 'Unit 14, Al Quoz Industrial Area 3\nDubai, United Arab Emirates',
    'contact.phone':  '+971 4 XXX XXXX',
    'contact.email':  'hello@luminopress.ae',
    'contact.hours':  'Sun – Thu: 8:00 – 18:00\nSat: 9:00 – 14:00',
    'footer.tagline': "Dubai's premier print house since 2008.",
  })
  console.log('✅  Content seeded')

  if (db.getServices().length === 0) {
    [
      { name: 'Packaging & Labels',         desc: "Premium unboxing experiences with spot UV, foil stamping, and die-cut precision.",  tags: 'Rigid Boxes,Foil Stamping,Spot UV,Die Cutting',       icon: 'packaging', color: '#4F8EF7', sort_order: 1 },
      { name: 'Signage & Banners',           desc: 'From trade show displays to building wraps — signage that commands attention.',     tags: 'Fabric Banners,LED Backlit,Vinyl Wraps,Wayfinding',    icon: 'signage',   color: '#7B5CF0', sort_order: 2 },
      { name: 'Business Cards & Stationery', desc: 'Letterpress, cotton stock, edge painting — stationery as a statement of intent.',  tags: 'Letterpress,Edge Paint,Engraving,Cotton Stock',        icon: 'cards',     color: '#3ECFA0', sort_order: 3 },
      { name: 'Large Format Printing',       desc: 'Museum-quality prints up to 5 metres wide. Exhibition graphics and renderings.',   tags: 'Canvas Prints,Wallcoverings,Floor Graphics,Backdrops', icon: 'large',     color: '#F07B3F', sort_order: 4 },
    ].forEach(s => db.createService(s))
    console.log('✅  Services seeded')
  }

  if (db.getPortfolio().length === 0) {
    [
      { title: 'Maison Noir Gift Box',      cat: 'packaging',  span: 'lg', color: '#1A1D26', sort_order: 1 },
      { title: 'Al Faysal Identity Suite',  cat: 'stationery', span: 'sm', color: '#141720', sort_order: 2 },
      { title: 'DIFC Tower Wayfinding',     cat: 'signage',    span: 'sm', color: '#1E1620', sort_order: 3 },
      { title: 'Mall of Emirates Backdrop', cat: 'large',      span: 'sm', color: '#141A20', sort_order: 4 },
      { title: 'Oud & Rose Packaging',      cat: 'packaging',  span: 'sm', color: '#1A1820', sort_order: 5 },
      { title: 'Emaar Prestige Cards',      cat: 'stationery', span: 'sm', color: '#131820', sort_order: 6 },
    ].forEach(p => db.createPortfolioItem(p))
    console.log('✅  Portfolio seeded')
  }

  if (db.getProcess().length === 0) {
    [
      { num: '01', title: 'Brief & Consult',   desc: 'We deeply understand your brand, audience, and intent.',              sort_order: 1 },
      { num: '02', title: 'Design & Proof',    desc: 'Precision-calibrated proofs showing exactly how your print will look.', sort_order: 2 },
      { num: '03', title: 'Print & Finish',    desc: 'State-of-the-art presses with real-time colour management.',           sort_order: 3 },
      { num: '04', title: 'Deliver & Install', desc: 'White-glove delivery across the UAE.',                                sort_order: 4 },
    ].forEach(s => db.createProcessStep(s))
    console.log('✅  Process steps seeded')
  }

  if (db.getTestimonials().length === 0) {
    [
      { quote: 'Lumino Press is not a vendor — they are a creative partner.', author: 'Sara Al Mansoori', role: 'Creative Director · Maison Noir Dubai', sort_order: 1 },
      { quote: 'Colour accuracy was truly exceptional.', author: 'Khalid Ibrahim', role: 'Head of Marketing · Emaar Properties', sort_order: 2 },
      { quote: "Lumino's letterpress work is unmatched in the region.", author: 'Nadia Farouk', role: 'Founder · Studio F Dubai', sort_order: 3 },
    ].forEach(t => db.createTestimonial(t))
    console.log('✅  Testimonials seeded')
  }

  if (db.getEnquiries().total === 0) {
    [
      { first: 'Ahmed',  last: 'Al Rashid', email: 'ahmed@emaar.ae',    company: 'Emaar Properties', service: 'Packaging & Labels',         brief: 'Need 5000 luxury gift boxes for Q4.' },
      { first: 'Sara',   last: 'Mansoori',  email: 'sara@maison.ae',    company: 'Maison Noir Dubai', service: 'Large Format Printing',      brief: 'Exhibition backdrop 3m x 6m.' },
      { first: 'James',  last: 'Whitfield', email: 'james@studiof.com', company: 'Studio F',          service: 'Business Cards & Stationery',brief: 'Cotton letterpress cards, 500 units.' },
      { first: 'Fatima', last: 'Al Zaabi',  email: 'fatima@dewa.ae',    company: 'DEWA',              service: 'Signage & Banners',          brief: 'Wayfinding signage for new HQ.' },
      { first: 'Ravi',   last: 'Sharma',    email: 'ravi@tech.ae',      company: 'TechBridge MENA',   service: 'Multiple Services',          brief: 'Full rebrand collateral.' },
    ].forEach(e => db.createEnquiry(e))
    console.log('✅  Sample enquiries seeded')
  }

  console.log('\n🎉  Done! Run:  npm run dev\n')
}

seed().catch(err => { console.error('❌', err.message); process.exit(1) })
