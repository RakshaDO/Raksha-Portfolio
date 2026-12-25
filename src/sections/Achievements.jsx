import React from 'react';
import { profile } from '../data/profile';
import { SectionHeading } from '../components/SectionHeading';
import { RevealBlock } from '../components/MotionWrapper';

/**
 * Data-driven Achievements section.
 * Hidden automatically when no verified entries exist in `profile.achievements`.
 */
export function Achievements({ number = '07' }) {
  if (!profile.achievements || profile.achievements.length === 0) {
    return null;
  }

  return (
    <section
      id="achievements"
      aria-labelledby="achievements-heading"
      className="pt-5 pb-4 sm:pt-6 sm:pb-5 lg:pt-7 lg:pb-5 bg-surface border-t border-rule"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
        <SectionHeading
          number={number}
          kicker="Recognitions"
          title={<span id="achievements-heading">Achievements</span>}
        />

        <div className="mt-4 sm:mt-5 lg:mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          {profile.achievements.map((item, idx) => (
            <RevealBlock
              key={item.id || item.title}
              delay={idx * 0.06}
              className="gradient-border-card rounded-xl p-6"
            >
              {item.date && (
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-cyan">
                  {item.date}
                </p>
              )}
              <h3 className="mt-1.5 font-display text-xl font-semibold text-ink">
                {item.title}
              </h3>
              {item.description && (
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {item.description}
                </p>
              )}
            </RevealBlock>
          ))}
        </div>
      </div>
    </section>
  );
}
