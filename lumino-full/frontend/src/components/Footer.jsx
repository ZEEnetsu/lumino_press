const cols = [
  {
    title: 'Services',
    links: [
      { label: 'Packaging & Labels', href: '#services' },
      { label: 'Signage & Banners',  href: '#services' },
      { label: 'Business Cards',     href: '#services' },
      { label: 'Large Format',       href: '#services' },
      { label: 'Bespoke Projects',   href: '#services' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About Us',   href: '#about' },
      { label: 'Portfolio',  href: '#portfolio' },
      { label: 'Our Process',href: '#process' },
      { label: 'Press',      href: '#contact' },
    ],
  },
  {
    title: 'Contact',
    links: [
      { label: 'Al Quoz, Dubai',       href: '#' },
      { label: '+971 4 XXX XXXX',      href: '#' },
      { label: 'hello@luminopress.ae', href: '#' },
      { label: 'Get Directions',       href: '#' },
    ],
  },
]

function scrollTo(hash) {
  const el = document.querySelector(hash)
  if (el) el.scrollIntoView({ behavior: 'smooth' })
}

export default function Footer() {
  return (
    <footer className="relative bg-bg2 border-t border-white/[0.07]">
      <div className="absolute inset-0 bg-grid opacity-30 pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-6 md:px-12 lg:px-20 pt-16 pb-8">
        {/* Top grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-14 pb-12 border-b border-white/[0.06]">

          {/* Brand col */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <span className="animate-pulse-glow w-2 h-2 rounded-full bg-accent inline-block" />
              <span className="font-syne font-bold text-base tracking-[0.12em] text-white">
                LUMINO<span className="text-accent text-[0.5em] align-super font-mono ml-0.5">®</span>
              </span>
            </div>
            <p className="text-[0.78rem] text-muted font-light leading-relaxed max-w-[220px]">
              Dubai's premier print house, crafting extraordinary experiences for the region's most ambitious brands since 2008.
            </p>
          </div>

          {/* Link cols */}
          {cols.map(col => (
            <div key={col.title}>
              <h4 className="font-mono text-[0.58rem] tracking-[0.22em] uppercase text-accent mb-4">
                {col.title}
              </h4>
              <ul className="flex flex-col gap-3 list-none">
                {col.links.map(({ label, href }) => (
                  <li key={label}>
                    <a
                      href={href}
                      onClick={e => { if (href.startsWith('#')) { e.preventDefault(); scrollTo(href) } }}
                      className="text-[0.78rem] text-muted hover:text-white transition-colors duration-200 no-underline"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom row */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="font-mono text-[0.55rem] tracking-[0.15em] uppercase text-dim">
            © 2025 Lumino Press LLC · Dubai, UAE · All rights reserved
          </p>
          <div className="flex gap-6">
            {['Instagram', 'LinkedIn', 'Behance'].map(s => (
              <a key={s} href="#"
                className="font-mono text-[0.55rem] tracking-[0.15em] uppercase text-dim
                  hover:text-accent transition-colors duration-200 no-underline">
                {s}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
