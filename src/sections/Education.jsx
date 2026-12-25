import React from 'react';
import { GraduationCap } from 'lucide-react';
import { profile } from '../data/profile';
import { SectionHeading } from '../components/SectionHeading';
import { RevealBlock } from '../components/MotionWrapper';

export function Education({ number = '06' }) {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="pt-5 pb-4 sm:pt-6 sm:pb-5 lg:pt-7 lg:pb-5 bg-canvas border-t border-rule"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
        <SectionHeading
          number={number}
          kicker="Academic Background"
          title={<span id="education-heading">Education</span>}
          subtitle="Confirmed Qualification"
        />

        <div className="mt-4 sm:mt-5 lg:mt-6 space-y-4">
          {profile.education.map((entry) => (
            <RevealBlock
              key={entry.id}
              as="article"
              className="gradient-border-card rounded-xl overflow-hidden"
            >
              <div
                aria-hidden="true"
                className="h-[2px] w-full bg-gradient-to-r from-violet via-royal to-cyan"
              />
              <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-center">
                <div className="lg:col-span-3 flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-lg border border-cyan/35 bg-surface flex items-center justify-center shrink-0">
                    <GraduationCap className="w-5 h-5 text-cyan" />
                  </div>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-soft">
                      Status
                    </p>
                    <p className="font-display text-xl font-semibold text-ink">
                      {entry.status}
                    </p>
                    {entry.period && (
                      <p className="font-mono text-[11px] text-muted-soft">
                        {entry.period}
                      </p>
                    )}
                  </div>
                </div>

                <div className="lg:col-span-9 space-y-2">
                  <h3 className="font-display text-2xl sm:text-3xl font-semibold text-ink leading-tight">
                    {entry.degree}
                  </h3>

                  {(entry.institution || entry.location) && (
                    <p className="text-sm sm:text-base text-muted">
                      {[entry.institution, entry.location].filter(Boolean).join(' · ')}
                    </p>
                  )}

                  {entry.score && (
                    <p className="font-mono text-sm text-cyan">{entry.score}</p>
                  )}

                  {entry.coursework?.length > 0 && (
                    <p className="pt-2 border-t border-rule text-sm text-muted">
                      {entry.coursework.join(' · ')}
                    </p>
                  )}
                </div>
              </div>
            </RevealBlock>
          ))}
        </div>
      </div>
    </section>
  );
}
