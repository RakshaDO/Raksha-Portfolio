import React from 'react';
import { ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react';
import { profile } from '../data/profile';
import { EditorialRule, RevealBlock } from '../components/MotionWrapper';

export function Contact({ number = '06' }) {
  const channels = [
    {
      label: 'LinkedIn',
      handle: 'in/rakshado',
      description: 'Connect for internships, collaborations, and AI/ML or full-stack roles.',
      href: profile.social.linkedin,
      icon: Linkedin,
      iconClass: 'text-cyan',
      external: true,
    },
    {
      label: 'GitHub',
      handle: 'github.com/RakshaDO',
      description: 'Browse source repositories, utilities, and full-stack implementations.',
      href: profile.social.github,
      icon: Github,
      iconClass: 'text-royal',
      external: true,
    },
  ];

  if (profile.social.email) {
    channels.push({
      label: 'Email',
      handle: profile.social.email,
      description: 'Reach out for internship opportunities, collaborations, and professional discussions.',
      href: `mailto:${profile.social.email}`,
      icon: Mail,
      iconClass: 'text-violet',
      external: false,
    });
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-canvas pt-6 pb-8 sm:pt-7 sm:pb-9 lg:pt-8 lg:pb-10 relative overflow-hidden border-t border-rule"
    >
      {/* Restrained ambient purple/cyan corner wash */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 45% 55% at 85% 50%, rgba(118,43,255,0.14), transparent 70%), radial-gradient(ellipse 35% 45% at 15% 80%, rgba(19,201,232,0.09), transparent 70%)',
        }}
      />

      <div className="relative mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
        <RevealBlock className="flex items-center gap-3 pb-2">
          <span className="font-mono text-xs font-semibold tabular-mono tracking-[0.14em] text-cyan">
            {number}
          </span>
          <span
            className="h-px w-6 bg-gradient-to-r from-violet to-cyan"
            aria-hidden="true"
          />
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-muted">
            Get in Touch
          </span>
        </RevealBlock>

        <EditorialRule />

        <div className="mt-5 md:mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
          <RevealBlock className="lg:col-span-6">
            <h2
              id="contact-heading"
              className="font-display font-bold text-3xl sm:text-4xl lg:text-[46px] leading-[1.08] tracking-[-0.025em] text-ink"
            >
              LET&apos;S CONNECT &amp; BUILD{' '}
              <span className="text-gradient-ai">SOMETHING MEANINGFUL.</span>
            </h2>

            <p className="mt-4 max-w-lg text-sm sm:text-[15px] leading-[1.75] text-muted">
              Interested in collaborating on AI/ML projects, behavioural intelligence
              systems, or full-stack web engineering? Reach out through LinkedIn or GitHub.
            </p>
          </RevealBlock>

          <RevealBlock delay={0.08} className="lg:col-span-6 space-y-3">
            {channels.map((channel) => {
              const Icon = channel.icon;
              return (
                <a
                  key={channel.label}
                  href={channel.href}
                  target={channel.external ? '_blank' : undefined}
                  rel={channel.external ? 'noopener noreferrer' : undefined}
                  className="gradient-border-card group rounded-xl px-4 py-3.5 sm:px-5 sm:py-4 flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-10 h-10 rounded-lg border border-rule-strong bg-surface flex items-center justify-center shrink-0">
                      <Icon className={`w-4 h-4 ${channel.iconClass}`} />
                    </div>
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] leading-none uppercase tracking-[0.18em] text-muted-soft">
                        {channel.label}
                      </p>
                      <p className="mt-1 font-display text-lg font-semibold leading-snug text-ink group-hover:text-cyan transition-colors break-words">
                        {channel.handle}
                      </p>
                      <p className="mt-0.5 text-xs sm:text-[13px] leading-snug text-muted">
                        {channel.description}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-muted-soft group-hover:text-cyan transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0" />
                </a>
              );
            })}
          </RevealBlock>
        </div>
      </div>
    </section>
  );
}
