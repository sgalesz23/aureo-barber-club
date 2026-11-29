/**
 * Luxury obsidian backdrop with subtle champagne gold & ivory light accents and film grain.
 */
export function AmbientMesh() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="absolute -top-40 -left-32 h-[540px] w-[540px] rounded-full bg-[#D4AF37]/8 blur-[150px]" />
      <div className="absolute top-[32%] -right-40 h-[500px] w-[500px] rounded-full bg-white/[0.04] blur-[150px]" />
      <div className="absolute bottom-[-180px] left-[22%] h-[520px] w-[520px] rounded-full bg-[#D4AF37]/7 blur-[150px]" />
      <div className="noise-bg absolute inset-0 opacity-75" />
    </div>
  );
}
