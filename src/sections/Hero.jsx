import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight, FileText, Github, Linkedin } from 'lucide-react';
import { profile } from '../data/profile';
import { HeroAIVisual } from '../assets/illustrations/HeroAIVisual';
import { ATELIER_EASE } from '../components/motionConstants';
import { scrollToSection } from '../utils/scrollToSection';

export function Hero() {
  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative bg-canvas hero-ambient pt-[76px] sm:pt-[80px] lg:pt-[84px] pb-0 overflow-hidden"
    >
      {/* Subtle architectural tech grid layer */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-tech-grid opacity-55 pointer-events-none"
      />

      <div className="relative mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-center pb-5 lg:pb-6">
          {/* LEFT — Split-screen hierarchy with prominent full name */}
          <div className="lg:col-span-6 flex flex-col items-start">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: ATELIER_EASE }}
              className="inline-flex items-center gap-2 rounded-full border border-cyan/30 bg-surface/90 px-3 py-1"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-cyan" aria-hidden="true" />
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-cyan">
                {profile.heroKicker}
              </span>
            </motion.div>

            {/* Prominent Full Name */}
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.58, delay: 0.05, ease: ATELIER_EASE }}
              className="mt-3 font-display font-bold text-[clamp(2.25rem,5vw,3.9rem)] leading-[1.02] tracking-[0.02em] text-ink"
            >
              RAKSHA{' '}
              <span className="text-gradient-accent">D O</span>
            </motion.p>

            {/* Main Role Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.62, delay: 0.12, ease: ATELIER_EASE }}
              className="mt-2 font-display font-semibold text-[clamp(1.5rem,2.9vw,2.35rem)] leading-[1.12] tracking-[-0.015em] text-gradient-ai"
            >
              {profile.heroHeadlineTop} {profile.heroHeadlineBottom}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.58, delay: 0.2, ease: ATELIER_EASE }}
              className="mt-4 max-w-[520px] text-[14.5px] sm:text-[15.5px] leading-[1.68] text-muted"
            >
              {profile.introduction}
            </motion.p>

            {/* Primary & secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.58, delay: 0.28, ease: ATELIER_EASE }}
              className="mt-5 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('projects');
                }}
                className="btn-gradient-ai group inline-flex items-center gap-2.5 rounded-lg px-5 py-3 text-sm font-semibold text-ink"
              >
                <span>Explore My Projects</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </a>

              {profile.resumeUrl ? (
                <a
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-rule-strong bg-card px-5 py-3 text-sm font-medium text-ink hover:border-cyan hover:text-cyan transition-colors duration-200"
                >
                  <FileText className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>View Resume</span>
                </a>
              ) : (
                <button
                  type="button"
                  disabled
                  aria-disabled="true"
                  title="Resume PDF will be available soon"
                  className="inline-flex items-center gap-2 rounded-lg border border-rule-strong bg-card px-5 py-3 text-sm font-medium text-ink/75 cursor-not-allowed opacity-85 transition-colors duration-200"
                >
                  <FileText className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>View Resume</span>
                </button>
              )}
            </motion.div>

            {/* Verified GitHub & LinkedIn links */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.52, delay: 0.34, ease: ATELIER_EASE }}
              className="mt-5 flex flex-wrap items-center gap-5"
            >
              <a
                href={profile.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-medium text-muted hover:text-ink transition-colors"
              >
                <Github className="w-4 h-4 text-royal" />
                <span>GitHub</span>
              </a>
              <span className="h-3.5 w-px bg-rule-strong" aria-hidden="true" />
              <a
                href={profile.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-medium text-muted hover:text-ink transition-colors"
              >
                <Linkedin className="w-4 h-4 text-cyan" />
                <span>LinkedIn</span>
              </a>
            </motion.div>
          </div>

          {/* RIGHT — Abstract animated AI neural-network visual (NO profile photo) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, delay: 0.14, ease: ATELIER_EASE }}
            className="lg:col-span-6"
          >
            <HeroAIVisual />
          </motion.div>
        </div>

        {/* Bottom overview strip */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4, ease: ATELIER_EASE }}
          className="border-t border-b border-rule py-3 flex flex-col md:flex-row md:items-center justify-between gap-3"
        >
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-8 lg:gap-12">
            {profile.stripFocus.map((item) => (
              <div key={item.label}>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-soft">
                  {item.label}
                </p>
                <p className="mt-0.5 text-sm font-medium text-ink">{item.value}</p>
              </div>
            ))}
          </div>

          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('about');
            }}
            className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-cyan hover:text-ink transition-colors self-start md:self-center group"
            aria-label="Scroll to About section"
          >
            <span>Scroll</span>
            <ArrowDown className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-y-0.5" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
