/**
 * Organic emerald & warm terracotta mesh gradients with subtle film noise.
 */
export function AmbientMesh() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="absolute -top-40 -left-32 h-[540px] w-[540px] rounded-full bg-[#1C4D3B]/45 blur-[130px]" />
      <div className="absolute top-[28%] -right-40 h-[480px] w-[480px] rounded-full bg-[#E85D3F]/14 blur-[140px]" />
      <div className="absolute bottom-[-180px] left-[22%] h-[520px] w-[520px] rounded-full bg-[#193F31]/55 blur-[140px]" />
      <div className="noise-bg absolute inset-0 opacity-70" />
    </div>
  );
}
