import { type ReactNode, useRef } from 'react';

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
}

/**
 * Surface card with a hardware-friendly radial gold spotlight that tracks
 * pointer coordinates via direct DOM style mutation (zero React re-renders).
 */
export function SpotlightCard({ children, className = '' }: SpotlightCardProps) {
  const glowRef = useRef<HTMLDivElement>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || !glowRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    glowRef.current.style.opacity = '1';
    glowRef.current.style.background = `radial-gradient(420px circle at ${x}px ${y}px, rgba(198, 168, 124, 0.14), transparent 60%)`;
  };

  const handlePointerLeave = () => {
    if (!glowRef.current) return;
    glowRef.current.style.opacity = '0';
  };

  return (
    <div
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`relative overflow-hidden rounded-2xl border border-white/8 bg-[#1C1C1E] ${className}`}
    >
      <div
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300"
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
