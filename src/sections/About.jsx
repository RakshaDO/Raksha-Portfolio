import React from 'react';
import { profile } from '../data/profile';
import { SectionHeading } from '../components/SectionHeading';
import { RevealBlock } from '../components/MotionWrapper';

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="pt-5 pb-4 sm:pt-6 sm:pb-5 lg:pt-7 lg:pb-5 bg-surface"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
        <SectionHeading
          number="01"
          kicker="Profile & Focus"
          title={<span id="about-heading">About Me</span>}
          subtitle="Engineering Overview"
        />

        <div className="mt-4 sm:mt-5 lg:mt-6 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-7 items-start">
          {/* Left biography */}
          <RevealBlock className="lg:col-span-7 space-y-4">
            <p className="font-display text-2xl sm:text-[26px] font-medium leading-[1.35] text-ink">
              {profile.aboutLead}
            </p>
            <div className="space-y-4 text-sm sm:text-[15px] leading-[1.78] text-muted">
              {profile.aboutParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </RevealBlock>

          {/* Right structured identity & focus panel */}
          <RevealBlock delay={0.08} className="lg:col-span-5">
            <div className="gradient-border-card rounded-xl overflow-hidden">
              <div
                aria-hidden="true"
                className="h-[2px] w-full bg-gradient-to-r from-violet via-royal to-cyan"
              />
              <div className="p-6 space-y-5">
                <dl className="space-y-4 divide-y divide-rule">
                  <div className="pb-3">
                    <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-soft">
                      Name
                    </dt>
                    <dd className="mt-1 font-display text-xl font-semibold text-ink">
                      {profile.name}
                    </dd>
                  </div>

                  <div className="py-3">
                    <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-soft">
                      Education
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-ink">
                      Final-year B.E. Information Science &amp; Engineering
                    </dd>
                  </div>

                  <div className="py-3">
                    <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-soft">
                      Role Direction
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-gradient-accent">
                      {profile.designation}
                    </dd>
                  </div>

                  <div className="pt-3">
                    <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-soft mb-2.5">
                      Primary Focus Areas
                    </dt>
                    <dd className="space-y-2">
                      {profile.primaryDomains.map((domain) => (
                        <div
                          key={domain}
                          className="flex items-center gap-2.5 text-sm text-muted"
                        >
                          <span
                            className="w-1.5 h-1.5 rounded-full bg-cyan shrink-0"
                            aria-hidden="true"
                          />
                          <span>{domain}</span>
                        </div>
                      ))}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </RevealBlock>
        </div>
      </div>
    </section>
  );
}
