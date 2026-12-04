/** Signature decoration: the light of an open doorway, drawn as nested frames (decorative). */
export default function Doorway({ className = '', size = 420 }: { className?: string; size?: number }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute ${className}`} style={{ width: size * 0.62, height: size }}>
      <div className="absolute inset-0 rounded-t-[999px] bg-gradient-to-b from-marigold-pale via-marigold-pale/50 to-transparent" />
      <div className="absolute inset-[8%] rounded-t-[999px] border-2 border-cobalt/15" />
      <div className="absolute inset-[18%] rounded-t-[999px] border-2 border-cobalt/10" />
    </div>
  );
}
