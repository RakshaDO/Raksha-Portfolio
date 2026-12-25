import React from 'react';
import { RevealBlock } from './MotionWrapper';

/**
 * Structured dark AI developer skill panels with subtle gradient borders and hover glow.
 * Zero invented proficiency percentages.
 */
export function SkillGroups({ categories, primaryFocusAreas }) {
  return (
    <div className="space-y-5 md:space-y-6">
      {/* Primary Focus Duo */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {primaryFocusAreas.map((area, index) => (
          <RevealBlock
            key={area.label}
            delay={index * 0.06}
            className="gradient-border-card rounded-xl p-6 sm:p-7"
          >
            <div className="flex items-center gap-2.5">
              <span
                className={`w-2 h-2 rounded-full ${
                  index === 0 ? 'bg-violet' : 'bg-cyan'
                }`}
                aria-hidden="true"
              />
              <p className="font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-muted-soft">
                {area.label}
              </p>
            </div>
            <h3 className="mt-2.5 font-display text-2xl sm:text-[26px] font-semibold text-ink leading-tight">
              {area.title}
            </h3>
            <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-muted">
              {area.summary}
            </p>
          </RevealBlock>
        ))}
      </div>

      {/* Three-column skill category cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-5">
        {categories.map((category, idx) => (
          <RevealBlock
            key={category.id}
            delay={idx * 0.06}
            className="gradient-border-card rounded-xl overflow-hidden flex flex-col"
          >
            {/* Subtle top gradient hairline bar */}
            <div
              aria-hidden="true"
              className="h-[2px] w-full bg-gradient-to-r from-violet via-royal to-cyan opacity-80"
            />

            <div className="p-6 flex flex-col flex-1">
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-xs font-semibold tabular-mono text-cyan">
                  {category.index}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-soft text-right">
                  {category.focusNote}
                </span>
              </div>

              <h3 className="mt-3 font-display text-xl font-semibold text-ink leading-snug md:min-h-[3.25rem]">
                {category.title}
              </h3>

              <ul className="mt-4 flex flex-wrap gap-2">
                {category.items.map((skill) => {
                  const isHighlighted =
                    skill === 'AI/ML' ||
                    skill === 'Python' ||
                    skill === 'React.js' ||
                    skill === 'FastAPI' ||
                    skill === 'Isolation Forest';

                  return (
                    <li
                      key={`${category.id}-${skill}`}
                      className={`px-3 py-1.5 rounded-md text-xs font-medium border transition-colors ${
                        isHighlighted
                          ? 'bg-card-elevated border-cyan/35 text-ink'
                          : 'bg-surface border-rule text-muted hover:border-royal/50 hover:text-ink'
                      }`}
                    >
                      {skill}
                    </li>
                  );
                })}
              </ul>
            </div>
          </RevealBlock>
        ))}
      </div>
    </div>
  );
}
