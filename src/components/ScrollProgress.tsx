import { motion, useScroll, useSpring } from 'motion/react';

/**
 * Top reading/scroll progress bar in champagne gold -> pure white.
 */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-50 h-[3px] origin-left bg-gradient-to-r from-[#B58E2A] via-[#D4AF37] to-[#FFFFFF]"
    />
  );
}
