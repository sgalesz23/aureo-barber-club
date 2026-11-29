/**
 * Futuristic dark obsidian atmosphere with electric cyan & plasma glow gradients
 * and subtle architectural cyber grid.
 */
export function AmbientMesh() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="cyber-grid absolute inset-0 opacity-75" />
      <div className="absolute -top-40 -left-32 h-[540px] w-[540px] rounded-full bg-[#00E5FF]/14 blur-[140px]" />
      <div className="absolute top-[30%] -right-40 h-[500px] w-[500px] rounded-full bg-[#7C5CFF]/14 blur-[150px]" />
      <div className="absolute bottom-[-180px] left-[22%] h-[520px] w-[520px] rounded-full bg-[#0EA5E9]/12 blur-[140px]" />
      <div className="noise-bg absolute inset-0 opacity-70" />
    </div>
  );
}
