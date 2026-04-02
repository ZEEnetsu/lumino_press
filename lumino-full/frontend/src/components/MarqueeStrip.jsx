import { marqueeItems } from '../data/content'

const items = [...marqueeItems, ...marqueeItems]

export default function MarqueeStrip() {
  return (
    <div className="overflow-hidden border-y border-white/[0.07] bg-bg2 py-4">
      <div className="flex whitespace-nowrap animate-marquee">
        {items.map((item, i) => (
          <span key={i} className="inline-flex items-center gap-5 px-7 font-sans text-[0.75rem] text-dim tracking-wide">
            {item}
            <span className="w-[3px] h-[3px] rounded-full bg-accent inline-block
              shadow-[0_0_6px_#4F8EF7] flex-shrink-0" />
          </span>
        ))}
      </div>
    </div>
  )
}
