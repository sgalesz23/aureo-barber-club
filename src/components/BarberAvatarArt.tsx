import { motion } from 'motion/react';

interface BarberAvatarArtProps {
  barberId: string;
  name: string;
  variant?: 'card' | 'avatar';
}

/**
 * Animated luxury barber illustration in black, white, and champagne gold
 * used when real portraits are not yet uploaded.
 */
export function BarberAvatarArt({
  barberId,
  name,
  variant = 'card',
}: BarberAvatarArtProps) {
  const isRamon = barberId === 'ramon-garcia';

  if (variant === 'avatar') {
    return (
      <div
        aria-label={name}
        className="relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#D4AF37]/60 bg-[#070707]"
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-0.5 rounded-full border border-dashed border-[#D4AF37]/45"
        />
        {isRamon ? (
          <svg
            viewBox="0 0 32 32"
            className="relative z-10 h-6 w-6"
            fill="none"
            aria-hidden="true"
          >
            <circle cx="16" cy="11" r="4.5" stroke="#FFFFFF" strokeWidth="1.6" />
            <path
              d="M7.5 26c1.4-4.2 4.6-6.5 8.5-6.5s7.1 2.3 8.5 6.5"
              stroke="#D4AF37"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>
        ) : (
          <svg
            viewBox="0 0 32 32"
            className="relative z-10 h-6 w-6"
            fill="none"
            aria-hidden="true"
          >
            <rect
              x="12.5"
              y="6"
              width="7"
              height="20"
              rx="3.5"
              stroke="#D4AF37"
              strokeWidth="1.6"
            />
            <path
              d="M12.8 11.5L19.2 8.5M12.8 16L19.2 13M12.8 20.5L19.2 17.5"
              stroke="#FFFFFF"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
          </svg>
        )}
      </div>
    );
  }

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-b from-[#141416] via-[#0B0B0D] to-[#070707]">
      {/* Subtle radial gold aura */}
      <motion.div
        animate={{ scale: [1, 1.08, 1], opacity: [0.35, 0.55, 0.35] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute h-64 w-64 rounded-full bg-[#D4AF37]/15 blur-3xl"
      />

      {/* Slowly rotating gold crest ring */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
        className="absolute h-52 w-52 rounded-full border border-dashed border-[#D4AF37]/30"
      />

      {/* Counter-rotating inner silver/white ring */}
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
        className="absolute h-40 w-40 rounded-full border border-white/15"
      />

      {/* Animated Centerpiece Illustration */}
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
        className="relative z-10 flex flex-col items-center"
      >
        {isRamon ? (
          /* Ramon García: Gentleman Barber Emblem + Animated Scissors */
          <svg
            viewBox="0 0 140 140"
            className="h-36 w-36 drop-shadow-[0_12px_28px_rgba(212,175,55,0.28)]"
            fill="none"
            aria-hidden="true"
          >
            <circle cx="70" cy="70" r="56" fill="#0A0A0B" stroke="#D4AF37" strokeWidth="1.5" />
            <circle cx="70" cy="70" r="50" stroke="#FFFFFF" strokeOpacity="0.22" strokeWidth="1" />

            {/* Stylized silhouette */}
            <circle cx="70" cy="52" r="15" stroke="#FFFFFF" strokeWidth="2" />
            <path
              d="M57 46c3-7 10-10 17-9 5 1 9 4 11 9"
              stroke="#D4AF37"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <path
              d="M42 104c4-14 14-21 28-21s24 7 28 21"
              stroke="#FFFFFF"
              strokeWidth="2"
              strokeLinecap="round"
            />
            {/* Bowtie / lapel gold accent */}
            <path
              d="M62 87l8 4 8-4v6l-8-3-8 3v-6z"
              fill="#D4AF37"
            />

            {/* Animated golden scissors crest */}
            <motion.g
              animate={{ rotate: [-6, 6, -6] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              style={{ transformOrigin: '104px 36px' }}
            >
              <circle cx="96" cy="40" r="4" stroke="#D4AF37" strokeWidth="1.6" />
              <circle cx="109" cy="45" r="4" stroke="#D4AF37" strokeWidth="1.6" />
              <path
                d="M99 37l12-12M105 42l8-15"
                stroke="#FFFFFF"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </motion.g>
          </svg>
        ) : (
          /* Barbero 2: Barber Pole + Straight Razor Luxury Emblem */
          <svg
            viewBox="0 0 140 140"
            className="h-36 w-36 drop-shadow-[0_12px_28px_rgba(212,175,55,0.28)]"
            fill="none"
            aria-hidden="true"
          >
            <circle cx="70" cy="70" r="56" fill="#0A0A0B" stroke="#D4AF37" strokeWidth="1.5" />
            <circle cx="70" cy="70" r="50" stroke="#FFFFFF" strokeOpacity="0.22" strokeWidth="1" />

            {/* Luxury Barber Pole */}
            <rect x="57" y="34" width="26" height="72" rx="13" stroke="#D4AF37" strokeWidth="2" />
            <rect x="53" y="30" width="34" height="6" rx="3" fill="#FFFFFF" />
            <rect x="53" y="104" width="34" height="6" rx="3" fill="#FFFFFF" />

            <motion.g
              animate={{ y: [-4, 4, -4] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
            >
              <path
                d="M59 48l22-10M59 62l22-10M59 76l22-10M59 90l22-10"
                stroke="#D4AF37"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              <path
                d="M59 55l22-10M59 69l22-10M59 83l22-10"
                stroke="#FFFFFF"
                strokeOpacity="0.85"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </motion.g>
          </svg>
        )}
      </motion.div>
    </div>
  );
}
