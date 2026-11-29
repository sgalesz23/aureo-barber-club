interface GrLogoBadgeProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const SIZE_MAP = {
  sm: 'h-12 w-12 sm:h-14 sm:w-14',
  md: 'h-16 w-16 sm:h-20 sm:w-20',
  lg: 'h-24 w-24 sm:h-28 sm:w-28',
};

/**
 * Circular black emblem featuring the official GR Studios Barbería seal
 * with a clean double white border and luminous cyber halo on hover.
 */
export function GrLogoBadge({ size = 'sm', className = '' }: GrLogoBadgeProps) {
  return (
    <div
      className={`logo-disc relative inline-flex shrink-0 items-center justify-center rounded-full bg-black p-[2px] ring-2 ring-white/90 shadow-[0_0_0_3px_rgba(0,0,0,0.95),0_0_0_4px_rgba(255,255,255,0.55),0_10px_28px_rgba(0,0,0,0.65)] ${SIZE_MAP[size]} ${className}`}
    >
      <div className="h-full w-full overflow-hidden rounded-full border border-white/80 bg-black">
        <img
          src="/gr-logo.png"
          alt="GR Studios Barbería — EST. 2026"
          className="h-full w-full scale-[1.08] object-cover object-center"
        />
      </div>
    </div>
  );
}
