import React from 'react';
import { Award, Calendar, Clock, Download, ExternalLink, User } from 'lucide-react';
import { profile } from '../data/profile';
import { SectionHeading } from '../components/SectionHeading';
import { RevealBlock } from '../components/MotionWrapper';

/**
 * Certificates section showcasing verified course completion PDFs
 * with View (new tab) and Download actions.
 */
export function Certifications({ number = '05' }) {
  const certificates = profile.certifications || [];

  return (
    <section
      id="certificates"
      aria-labelledby="certificates-heading"
      className="pt-5 pb-4 sm:pt-6 sm:pb-5 lg:pt-7 lg:pb-5 bg-surface border-t border-rule"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
        <SectionHeading
          number={number}
          kicker="Verified Credentials"
          title={<span id="certificates-heading">Certificates</span>}
          subtitle={`${String(certificates.length).padStart(2, '0')} Completed Courses`}
        />

        <div className="mt-4 sm:mt-5 lg:mt-6 grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">
          {certificates.map((cert, idx) => (
            <RevealBlock
              key={cert.id || cert.title}
              delay={idx * 0.08}
              as="article"
              className="gradient-border-card rounded-xl overflow-hidden flex flex-col h-full"
            >
              {/* Signature purple -> blue -> cyan top hairline */}
              <div
                aria-hidden="true"
                className="h-[2px] w-full bg-gradient-to-r from-violet via-royal to-cyan"
              />

              <div className="p-5 sm:p-6 flex flex-col flex-1">
                {/* Header: Certificate Icon + Provider Label */}
                <div className="flex items-center justify-between gap-4">
                  <div className="w-11 h-11 rounded-lg border border-cyan/35 bg-surface flex items-center justify-center shrink-0">
                    <Award className="w-5 h-5 text-cyan" aria-hidden="true" />
                  </div>
                  <span className="inline-flex items-center rounded-full border border-violet/45 bg-violet/15 px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-ink">
                    {cert.provider}
                  </span>
                </div>

                {/* Title & optional subtitle */}
                <div className="mt-4">
                  <h3 className="font-display text-xl sm:text-2xl font-semibold text-ink leading-snug">
                    {cert.title}
                  </h3>
                  {cert.subtitle && (
                    <p className="mt-1.5 text-sm font-medium text-gradient-accent leading-relaxed">
                      {cert.subtitle}
                    </p>
                  )}
                </div>

                {/* Metadata: Instructor, Completion Date, Duration */}
                <dl className="mt-4 pt-4 border-t border-rule space-y-2.5 text-sm">
                  <div className="flex items-start gap-2.5 text-muted">
                    <User className="w-4 h-4 mt-0.5 text-royal shrink-0" aria-hidden="true" />
                    <div className="min-w-0">
                      <dt className="sr-only">Instructor</dt>
                      <dd className="leading-snug">
                        <span className="text-muted-soft">Instructor: </span>
                        <span className="text-ink/90">{cert.instructor}</span>
                      </dd>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-[13px] text-muted">
                    <div className="inline-flex items-center gap-2">
                      <Calendar className="w-3.5 h-3.5 text-cyan shrink-0" aria-hidden="true" />
                      <dt className="sr-only">Completion Date</dt>
                      <dd>{cert.completionDate}</dd>
                    </div>

                    <div className="inline-flex items-center gap-2">
                      <Clock className="w-3.5 h-3.5 text-violet shrink-0" aria-hidden="true" />
                      <dt className="sr-only">Duration</dt>
                      <dd>{cert.duration}</dd>
                    </div>
                  </div>
                </dl>

                {/* Actions pinned cleanly to card bottom */}
                <div className="mt-auto pt-5 flex flex-wrap items-center gap-3">
                  <a
                    href={cert.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-gradient-ai inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-xs font-semibold text-ink"
                  >
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>View Certificate</span>
                  </a>

                  <a
                    href={cert.pdfUrl}
                    download={cert.downloadFilename}
                    className="inline-flex items-center gap-2 rounded-lg border border-rule-strong bg-surface px-4 py-2.5 text-xs font-medium text-ink hover:border-cyan hover:text-cyan transition-colors duration-200"
                  >
                    <Download className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>Download PDF</span>
                  </a>
                </div>
              </div>
            </RevealBlock>
          ))}
        </div>
      </div>
    </section>
  );
}
