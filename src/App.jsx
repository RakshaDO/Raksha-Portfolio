import React, { useEffect, useMemo } from 'react';
import { MotionConfig } from 'framer-motion';
import { profile } from './data/profile';
import { scrollToSection } from './utils/scrollToSection';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Hero } from './sections/Hero';
import { About } from './sections/About';
import { Skills } from './sections/Skills';
import { Experience } from './sections/Experience';
import { Projects } from './sections/Projects';
import { Education } from './sections/Education';
import { Certifications } from './sections/Certifications';
import { Achievements } from './sections/Achievements';
import { Contact } from './sections/Contact';

export function App() {
  const hasCertifications = profile.certifications?.length > 0;
  const hasAchievements = profile.achievements?.length > 0;

  const navItems = useMemo(() => {
    const items = [
      { id: 'home', label: 'Home' },
      { id: 'about', label: 'About' },
      { id: 'skills', label: 'Skills' },
      { id: 'experience', label: 'Experience' },
      { id: 'projects', label: 'Projects' },
      { id: 'education', label: 'Education' },
    ];
    if (hasCertifications) {
      items.push({ id: 'certifications', label: 'Certifications' });
    }
    if (hasAchievements) {
      items.push({ id: 'achievements', label: 'Achievements' });
    }
    items.push({ id: 'contact', label: 'Contact' });
    return items;
  }, [hasCertifications, hasAchievements]);

  // Keep browser Back/Forward hash navigation aligned directly beneath the sticky navbar
  useEffect(() => {
    const handleHashNavigation = () => {
      const hashId = window.location.hash.replace(/^#/, '');
      if (hashId) {
        scrollToSection(hashId, { updateHistory: false });
      }
    };

    if (window.location.hash) {
      window.requestAnimationFrame(() => {
        const initialId = window.location.hash.replace(/^#/, '');
        if (initialId) {
          scrollToSection(initialId, { updateHistory: false, instant: true });
        }
      });
    }

    window.addEventListener('popstate', handleHashNavigation);
    return () => window.removeEventListener('popstate', handleHashNavigation);
  }, []);

  let sectionCounter = 5;
  const certificationsNumber = hasCertifications
    ? String(++sectionCounter).padStart(2, '0')
    : null;
  const achievementsNumber = hasAchievements
    ? String(++sectionCounter).padStart(2, '0')
    : null;
  const contactNumber = String(++sectionCounter).padStart(2, '0');

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-canvas text-ink relative">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        <Navbar navItems={navItems} />

        <main id="main-content" className="relative">
          <Hero />
          <About />
          <Skills />
          <Experience />
          <Projects />
          <Education />
          <Certifications number={certificationsNumber || '06'} />
          <Achievements number={achievementsNumber || '07'} />
          <Contact number={contactNumber} />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
