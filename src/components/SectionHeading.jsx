import React from 'react';
import { RevealBlock, EditorialRule } from './MotionWrapper';

/**
 * Combines sleek dark AI developer typography with crisp Swiss-style chapter numbering
 * (part of the 30% original identity signature).
 */
export function SectionHeading({
  number,
  kicker,
  title,
  subtitle = null,
  className = '',
}) {
  return (
    <div className={className}>
      <RevealBlock className="flex flex-wrap items-center justify-between gap-2 pb-2">
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs font-semibold tabular-mono tracking-[0.14em] text-cyan">
            {number}
          </span>
          <span
            className="h-px w-6 bg-gradient-to-r from-violet to-cyan"
            aria-hidden="true"
          />
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-muted">
            {kicker}
          </span>
        </div>

        {subtitle && (
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-soft">
            {subtitle}
          </p>
        )}
      </RevealBlock>

      <EditorialRule />

      <RevealBlock delay={0.04} className="pt-2.5 md:pt-3">
        <h2 className="font-display font-semibold text-3xl sm:text-4xl md:text-[42px] leading-[1.06] tracking-[-0.025em] text-ink">
          {title}
        </h2>
      </RevealBlock>
    </div>
  );
}
