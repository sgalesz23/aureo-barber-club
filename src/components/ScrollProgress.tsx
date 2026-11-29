import { motion, useScroll, useSpring } from 'motion/react';

/**
 * Top reading/scroll progress bar in electric cyan -> plasma gradient.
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
      className="fixed inset-x-0 top-0 z-50 h-[3px] origin-left bg-gradient-to-r from-[#00E5FF] via-[#3B82F6] to-[#7C5CFF]"
    />
  );
}
