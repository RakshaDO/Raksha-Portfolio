import React from 'react';
import { ArrowUp, ArrowUpRight, Github, Linkedin } from 'lucide-react';
import { profile } from '../data/profile';
import { scrollToSection } from '../utils/scrollToSection';

export function Footer() {
  const year = new Date().getFullYear();

  const handleBackToTop = () => {
    scrollToSection('home');
  };

  return (
    <footer className="bg-canvas text-ink border-t border-rule">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10 py-6 sm:py-7">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <p className="font-display text-lg sm:text-xl font-bold tracking-[0.07em] text-ink whitespace-nowrap">
              RAKSHA <span className="text-gradient-accent">D O</span>
            </p>
            <p className="mt-1 text-xs text-muted-soft">{profile.designation}</p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href={profile.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-rule bg-surface px-3.5 py-2 text-xs font-medium text-muted hover:border-cyan/50 hover:text-ink transition-colors"
            >
              <Linkedin className="w-3.5 h-3.5 text-cyan" />
              <span>LinkedIn</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>

            <a
              href={profile.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-rule bg-surface px-3.5 py-2 text-xs font-medium text-muted hover:border-violet/60 hover:text-ink transition-colors"
            >
              <Github className="w-3.5 h-3.5 text-royal" />
              <span>GitHub</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>

            {profile.social.email && (
              <a
                href={`mailto:${profile.social.email}`}
                className="inline-flex items-center gap-2 rounded-lg border border-rule bg-surface px-3.5 py-2 text-xs font-medium text-muted hover:border-cyan/50 hover:text-ink transition-colors"
              >
                <span>Email</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
            )}

            <button
              type="button"
              onClick={handleBackToTop}
              className="inline-flex items-center gap-1.5 rounded-lg border border-rule-strong bg-card px-3.5 py-2 text-xs font-medium text-ink hover:border-cyan hover:text-cyan transition-colors cursor-pointer"
              aria-label="Scroll back to top"
            >
              <span>Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div className="mt-5 pt-4 border-t border-rule flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-muted-soft">
          <p>© {year} {profile.name}. All rights reserved.</p>
          <p className="font-mono text-[11px] tracking-[0.06em]">
            Built with React · Vite · Tailwind CSS · Framer Motion
          </p>
        </div>
      </div>
    </footer>
  );
}
