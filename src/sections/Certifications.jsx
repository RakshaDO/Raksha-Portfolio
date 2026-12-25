import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { profile } from '../data/profile';
import { SectionHeading } from '../components/SectionHeading';
import { RevealBlock } from '../components/MotionWrapper';

/**
 * Data-driven Certifications section.
 * Hidden automatically when no verified entries exist in `profile.certifications`.
 */
export function Certifications({ number = '06' }) {
  if (!profile.certifications || profile.certifications.length === 0) {
    return null;
  }

  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
      className="pt-5 pb-4 sm:pt-6 sm:pb-5 lg:pt-7 lg:pb-5 bg-canvas border-t border-rule"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
        <SectionHeading
          number={number}
          kicker="Verified Credentials"
          title={<span id="certifications-heading">Certifications</span>}
        />

        <div className="mt-4 sm:mt-5 lg:mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          {profile.certifications.map((cert, idx) => (
            <RevealBlock
              key={cert.id || cert.title}
              delay={idx * 0.06}
              className="gradient-border-card rounded-xl p-6 flex items-center justify-between gap-4"
            >
              <div>
                <h3 className="font-display text-xl font-semibold text-ink">
                  {cert.title}
                </h3>
                <p className="mt-1 text-sm text-muted">
                  {[cert.issuer, cert.date].filter(Boolean).join(' · ')}
                </p>
              </div>
              {cert.url && (
                <a
                  href={cert.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-cyan hover:text-ink transition-colors"
                >
                  <span>View</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              )}
            </RevealBlock>
          ))}
        </div>
      </div>
    </section>
  );
}
