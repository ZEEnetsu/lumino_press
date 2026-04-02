export default function SectionLabel({ num, children }) {
  return (
    <div className="flex items-center gap-2.5 mb-4">
      <span className="font-mono text-[0.58rem] text-dim tracking-widest">{num}</span>
      <span className="w-6 h-[1px] bg-accent/40" />
      <span className="font-mono text-[0.6rem] tracking-[0.22em] uppercase text-accent">{children}</span>
    </div>
  )
}
