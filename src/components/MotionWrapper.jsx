import React from 'react';
import { motion } from 'framer-motion';
import { ATELIER_EASE } from './motionConstants';

export function RevealBlock({
  children,
  className = '',
  delay = 0,
  y = 14,
  as = 'div',
}) {
  const Component = motion[as] || motion.div;

  return (
    <Component
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.56, delay, ease: ATELIER_EASE }}
      className={className}
    >
      {children}
    </Component>
  );
}

export function EditorialRule({ className = '', delay = 0 }) {
  return (
    <motion.div
      aria-hidden="true"
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.7, delay, ease: ATELIER_EASE }}
      style={{ transformOrigin: 'left center' }}
      className={`h-px w-full bg-gradient-to-r from-violet/60 via-royal/40 to-transparent ${className}`}
    />
  );
}
