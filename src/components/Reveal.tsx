import React from 'react';
import { motion } from 'motion/react';

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  as?: 'div' | 'li' | 'article' | 'figure';
}

// Content settles in as it scrolls into view: a quiet fade-up, nothing more.
// Plays once. Motion's reducedMotion="user" (set in App) leaves only the fade
// for visitors who prefer less motion.
export const Reveal = ({ children, className, delay = 0, as = 'div' }: RevealProps) => {
  const Component = motion[as];
  return (
    <Component
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </Component>
  );
};

interface RevealImageProps {
  children: React.ReactNode;
  /** Position and size of the frame (e.g. `relative aspect-[4/5] w-full`) */
  className?: string;
  /** Look of the frame (radius, shadow, ring) — applied to the clipped layer */
  frameClassName?: string;
  delay?: number;
}

const settleEase = [0.22, 1, 0.36, 1] as const;

// Photo arrives with a soft fade while it settles from a whisper of zoom.
export const RevealImage = ({ children, className = '', frameClassName = '', delay = 0 }: RevealImageProps) => (
  <motion.div initial="hidden" whileInView="shown" viewport={{ once: true, amount: 0.2 }} className={className}>
    <motion.div
      variants={{
        hidden: { opacity: 0 },
        shown: { opacity: 1, transition: { duration: 0.9, delay, ease: settleEase } },
      }}
      className={`absolute inset-0 overflow-hidden ${frameClassName}`}
    >
      <motion.div
        variants={{ hidden: { scale: 1.03 }, shown: { scale: 1, transition: { duration: 1.4, delay, ease: settleEase } } }}
        className="absolute inset-0"
      >
        {children}
      </motion.div>
    </motion.div>
  </motion.div>
);
