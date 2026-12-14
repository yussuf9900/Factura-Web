import * as React from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface MotionInProps {
  children: React.ReactNode;
  order?: number;
  className?: string;
}

const FACTURA_EASE = [0.22, 1, 0.36, 1] as const;

export function MotionIn({ children, order = 0, className }: MotionInProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.45,
        delay: Math.min(order * 0.06, 0.3),
        ease: FACTURA_EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
