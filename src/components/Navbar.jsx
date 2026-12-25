import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Download, Menu, X } from 'lucide-react';
import { profile } from '../data/profile';
import { ATELIER_EASE } from './motionConstants';
import { useActiveSection } from '../hooks/useActiveSection';
import { scrollToSection } from '../utils/scrollToSection';

export function Navbar({ navItems }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const sectionIds = navItems.map((item) => item.id);
  const activeId = useActiveSection(sectionIds);

  const { scrollYProgress } = useScroll();
  const progressScaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  const handleNavClick = (event, id, closeMobile = false) => {
    event.preventDefault();
    if (closeMobile) {
      setMenuOpen(false);
      // Wait one frame for body overflow unlock before smooth-scrolling on mobile
      window.requestAnimationFrame(() => scrollToSection(id));
      return;
    }
    scrollToSection(id);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 bg-[#050914] border-b transition-colors duration-200 ${
        scrolled || menuOpen ? 'border-rule-strong' : 'border-rule'
      }`}
    >
      <div className="relative z-10 bg-[#050914] mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10 h-16 sm:h-[70px] flex items-center justify-between gap-4">
        {/* Left — Full name brand wordmark (never truncated or abbreviated) */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, 'home')}
          className="inline-flex items-center gap-1.5 group shrink-0 whitespace-nowrap"
          aria-label="Raksha D O — Home"
        >
          <span className="font-display text-base sm:text-[18px] font-bold tracking-[0.07em] text-ink whitespace-nowrap">
            RAKSHA{' '}
            <span className="text-gradient-accent">D O</span>
          </span>
        </a>

        {/* Center — Horizontal navigation */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-4 xl:gap-6">
          {navItems.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleNavClick(e, item.id)}
                aria-current={isActive ? 'true' : undefined}
                className={`relative py-2 text-[12px] font-medium tracking-[0.05em] whitespace-nowrap transition-colors duration-200 ${
                  isActive ? 'text-ink' : 'text-muted hover:text-ink'
                }`}
              >
                <span>{item.label}</span>
                {isActive && (
                  <motion.span
                    layoutId="nav-ai-active"
                    transition={{ duration: 0.32, ease: ATELIER_EASE }}
                    className="absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-violet via-royal to-cyan"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right — Resume button ONLY when a real PDF/URL is configured + mobile menu */}
        <div className="flex items-center gap-3 shrink-0">
          {profile.resumeUrl && (
            <a
              href={profile.resumeUrl}
              download="Raksha_Resume.pdf"
              className="hidden lg:inline-flex items-center gap-1.5 rounded-lg border border-cyan/40 bg-card px-4 py-2 text-[12px] font-medium text-ink hover:border-cyan hover:text-cyan transition-colors whitespace-nowrap"
            >
              <span>Download Resume</span>
              <Download className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </a>
          )}

          {!profile.resumeUrl && (
            <span className="hidden lg:inline-flex items-center gap-2 rounded-full border border-rule bg-surface px-3 py-1.5 font-mono text-[10px] tracking-[0.12em] uppercase text-muted">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan" aria-hidden="true" />
              <span>AI / ML · Web</span>
            </span>
          )}

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-menu"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center gap-2 rounded-lg border border-rule-strong bg-card px-3 py-2 text-xs font-medium text-ink hover:border-cyan transition-colors cursor-pointer"
          >
            <span>{menuOpen ? 'Close' : 'Menu'}</span>
            {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Scroll reading progress hairline */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: progressScaleX, transformOrigin: 'left center' }}
        className="absolute inset-x-0 bottom-0 z-20 h-[2px] bg-gradient-to-r from-violet via-royal to-cyan"
      />

      {/* Mobile navigation overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-nav-menu"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25, ease: ATELIER_EASE }}
            className="lg:hidden fixed inset-x-0 top-16 sm:top-[70px] bottom-0 bg-[#050914] border-t border-rule overflow-y-auto z-40"
          >
            <div className="px-6 py-7 flex flex-col justify-between min-h-full">
              <ul className="divide-y divide-rule">
                {navItems.map((item, idx) => {
                  const isActive = activeId === item.id;
                  return (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        onClick={(e) => handleNavClick(e, item.id, true)}
                        aria-current={isActive ? 'true' : undefined}
                        className="flex items-center justify-between py-4 group"
                      >
                        <div className="flex items-baseline gap-4">
                          <span className="font-mono text-xs tabular-mono text-cyan">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <span
                            className={`font-display text-2xl font-medium transition-colors ${
                              isActive
                                ? 'text-gradient-accent'
                                : 'text-ink group-hover:text-cyan'
                            }`}
                          >
                            {item.label}
                          </span>
                        </div>
                        {isActive && (
                          <span
                            className="w-2 h-2 rounded-full bg-cyan"
                            aria-hidden="true"
                          />
                        )}
                      </a>
                    </li>
                  );
                })}
              </ul>

              <div className="pt-6 border-t border-rule mt-6 flex flex-col gap-3">
                {profile.resumeUrl && (
                  <a
                    href={profile.resumeUrl}
                    download="Raksha_Resume.pdf"
                    className="btn-gradient-ai inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-medium text-ink"
                  >
                    <span>Download Resume</span>
                    <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </a>
                )}
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-soft">
                  {profile.name} · {profile.designation}
                </p>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
