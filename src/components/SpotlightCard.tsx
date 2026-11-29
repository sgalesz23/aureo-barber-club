import { type ReactNode, useRef } from 'react';

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
}

/**
 * Glassmorphic moss surface card (#13261F) with subtle warm sand border and
 * pointer-following terracotta glow updated directly on the DOM node.
 */
export function SpotlightCard({ children, className = '' }: SpotlightCardProps) {
  const glowRef = useRef<HTMLDivElement>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || !glowRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    glowRef.current.style.opacity = '1';
    glowRef.current.style.background = `radial-gradient(440px circle at ${x}px ${y}px, rgba(232, 93, 63, 0.16), rgba(243, 233, 210, 0.06) 45%, transparent 70%)`;
  };

  const handlePointerLeave = () => {
    if (!glowRef.current) return;
    glowRef.current.style.opacity = '0';
  };

  return (
    <div
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`relative overflow-hidden rounded-3xl border border-[#F3E9D2]/12 bg-[#13261F]/80 backdrop-blur-xl transition-colors duration-300 hover:border-[#E85D3F]/40 ${className}`}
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
