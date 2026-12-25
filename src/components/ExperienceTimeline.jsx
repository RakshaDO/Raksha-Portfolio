import React from 'react';
import { RevealBlock } from './MotionWrapper';

/**
 * Modern vertical timeline with purple -> blue -> cyan gradient rail & nodes.
 * Displays exact supplied internship dates and responsibilities without inventing completion status.
 */
export function ExperienceTimeline({ items }) {
  return (
    <div className="relative">
      {/* Gradient vertical rail */}
      <div
        aria-hidden="true"
        className="hidden md:block absolute left-1/4 top-2 bottom-2 w-px bg-gradient-to-b from-violet via-royal to-cyan opacity-65"
      />
      <div
        aria-hidden="true"
        className="md:hidden absolute left-[7px] top-3 bottom-3 w-px bg-gradient-to-b from-violet via-royal to-cyan opacity-65"
      />

      <div className="space-y-5 md:space-y-6">
        {items.map((item, idx) => (
          <RevealBlock
            key={item.id}
            delay={idx * 0.08}
            as="article"
            className="relative grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-0 pl-8 md:pl-0"
          >
            {/* Mobile node */}
            <span
              aria-hidden="true"
              className="md:hidden absolute left-0 top-2.5 w-3.5 h-3.5 rounded-full bg-canvas border-2 border-cyan shadow-[0_0_12px_rgba(19,201,232,0.55)]"
            />

            {/* Left date column */}
            <div className="md:col-span-3 md:pr-8 pt-1">
              <p className="font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-cyan">
                Internship {item.index}
              </p>
              <p className="mt-1.5 font-display text-2xl lg:text-[26px] font-semibold leading-tight text-ink tabular-mono">
                {item.dateDisplay}
              </p>
              <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.12em] text-muted-soft">
                {item.dateSub}
              </p>
            </div>

            {/* Right dark card panel */}
            <div className="md:col-span-9 md:pl-10 lg:pl-12 relative">
              {/* Desktop node anchored dead-center on the 25% rail */}
              <span
                aria-hidden="true"
                className={`hidden md:block absolute left-0 top-5 -translate-x-1/2 w-3.5 h-3.5 rounded-full bg-canvas border-2 ${
                  idx === 0
                    ? 'border-violet shadow-[0_0_12px_rgba(118,43,255,0.65)]'
                    : 'border-cyan shadow-[0_0_12px_rgba(19,201,232,0.65)]'
                }`}
              />

              <div className="gradient-border-card rounded-xl p-6 sm:p-7">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-4 border-b border-rule">
                  <div>
                    <h3 className="font-display text-2xl sm:text-[26px] font-semibold text-ink leading-tight">
                      {item.role}
                    </h3>
                    <p className="mt-1 text-sm sm:text-[15px] font-medium text-cyan">
                      {item.organization}
                      <span className="text-muted font-normal"> · {item.program}</span>
                    </p>
                  </div>

                  <p className="font-mono text-[11px] text-muted-soft whitespace-nowrap">
                    {item.period}
                  </p>
                </div>

                {(item.domain || item.project) && (
                  <dl className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-lg bg-surface border border-rule p-4">
                    {item.domain && (
                      <div>
                        <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-soft">
                          Domain
                        </dt>
                        <dd className="mt-1 text-sm font-medium text-ink">
                          {item.domain}
                        </dd>
                      </div>
                    )}
                    {item.project && (
                      <div>
                        <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-soft">
                          Project Focus
                        </dt>
                        <dd className="mt-1 text-sm font-medium text-gradient-accent">
                          {item.project}
                        </dd>
                      </div>
                    )}
                  </dl>
                )}

                <ul className="mt-4 space-y-2.5">
                  {item.responsibilities.map((point, pIdx) => (
                    <li
                      key={`${item.id}-resp-${pIdx}`}
                      className="flex items-start gap-3 text-sm sm:text-[15px] leading-relaxed text-muted"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2.5 w-2 h-[2px] rounded-full bg-gradient-to-r from-violet to-cyan shrink-0"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </RevealBlock>
        ))}
      </div>
    </div>
  );
}
