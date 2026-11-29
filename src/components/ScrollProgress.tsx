import { motion, useScroll, useSpring } from 'motion/react';

/**
 * Terracotta top reading/scroll progress bar driven by GPU-accelerated scaleX.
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
      className="fixed inset-x-0 top-0 z-50 h-[3px] origin-left bg-gradient-to-r from-[#E85D3F] via-[#F47458] to-[#F3E9D2]"
    />
  );
}
