import { values, stats } from '../data/content'
import SectionReveal from './SectionReveal'
import SectionLabel from './SectionLabel'

const iconMap = {
  check: <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="9"/><path d="M9 12l2 2 4-4"/></svg>,
  clock: <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/></svg>,
  star:  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>,
  leaf:  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M17 8C8 10 5.9 16.17 3.82 19.62A1 1 0 004.7 21C10 21 19 17 19 8"/><path d="M3 21c3-7 9-10 13-13"/></svg>,
}

const valueColors = ['#4F8EF7', '#7B5CF0', '#3ECFA0', '#F07B3F']

export default function AboutSection() {
  return (
    <section id="about" className="relative bg-bg py-24 md:py-36 px-6 md:px-12 lg:px-20 overflow-hidden">
      <div className="absolute inset-0 bg-grid pointer-events-none" />

      {/* Watermark */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none select-none overflow-hidden">
        <span className="font-syne font-black text-[clamp(5rem,14vw,11rem)] text-white/[0.02]
          tracking-widest whitespace-nowrap">LUMINO</span>
      </div>

      <div className="relative max-w-6xl mx-auto grid lg:grid-cols-[1.1fr_0.9fr] gap-16 items-center">

        {/* Left */}
        <div>
          <SectionReveal>
            <SectionLabel num="02">Our Philosophy</SectionLabel>
            <h2 className="font-syne font-bold text-[clamp(2rem,3.5vw,3rem)] text-white
              leading-tight tracking-tight mb-6">
              Precision is not a feature —{' '}
              <span className="text-gradient italic">it's a standard.</span>
            </h2>
          </SectionReveal>

          <SectionReveal delay={0.1}>
            <p className="text-muted text-[0.85rem] leading-relaxed font-light mb-4">
              Since 2008, Lumino Press has served Dubai's most ambitious brands from our state-of-the-art facility in Al Quoz. We believe print is not a commodity — it is a conversation between your brand and the world.
            </p>
            <p className="text-muted text-[0.85rem] leading-relaxed font-light mb-10">
              Every job that passes through our presses is treated as a work of art. Our team of master printers combine decades of craft knowledge with cutting-edge technology to produce results that simply cannot be replicated elsewhere.
            </p>
          </SectionReveal>

          {/* Awards strip */}
          <SectionReveal delay={0.2}>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-8 border-t border-white/[0.07]">
              {[
                { n: '2,400+', l: 'Projects Delivered' },
                { n: '350+',   l: 'Luxury Clients' },
                { n: '16+',    l: 'Years of Excellence' },
                { n: '4',      l: 'ISO Certifications' },
              ].map(({ n, l }) => (
                <div key={l} className="flex flex-col gap-1">
                  <span className="font-syne font-bold text-2xl text-gradient leading-none">{n}</span>
                  <span className="font-mono text-[0.55rem] tracking-widest uppercase text-dim">{l}</span>
                </div>
              ))}
            </div>
          </SectionReveal>
        </div>

        {/* Right: values card */}
        <SectionReveal delay={0.15}>
          <div className="bg-surface border border-white/[0.07] rounded-2xl p-7 relative overflow-hidden">
            {/* Top accent */}
            <div className="absolute top-0 left-6 w-14 h-[2px] rounded-b-full bg-grad-btn" />

            <h3 className="font-syne font-semibold text-base text-white/80 mb-6 italic">
              What sets us apart
            </h3>

            <div className="flex flex-col gap-5">
              {values.map((v, i) => (
                <div key={v.title} className="flex gap-4 items-start">
                  <div className="flex-shrink-0 w-9 h-9 rounded-lg border border-white/[0.1]
                    flex items-center justify-center"
                    style={{ color: valueColors[i], background: `${valueColors[i]}12` }}>
                    {iconMap[v.icon]}
                  </div>
                  <div>
                    <h4 className="font-mono text-[0.6rem] tracking-[0.18em] uppercase mb-1"
                      style={{ color: valueColors[i] }}>{v.title}</h4>
                    <p className="text-muted text-[0.78rem] leading-relaxed font-light">{v.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  )
}
