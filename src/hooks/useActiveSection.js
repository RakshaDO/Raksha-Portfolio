import { useEffect, useState } from 'react';
import { getNavbarHeight } from '../utils/scrollToSection';

/**
 * Deterministic active-section tracker synced with the exact rendered navbar height.
 * Guarantees the active indicator always matches the section positioned below the
 * sticky header — including short top (#home) and bottom (#contact) sections.
 */
export function useActiveSection(sectionIds) {
  const [activeId, setActiveId] = useState(sectionIds[0] || '');

  useEffect(() => {
    if (!sectionIds.length) return undefined;

    let rafId = null;

    const computeActive = () => {
      rafId = null;

      const navHeight = getNavbarHeight();
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight;
      const viewportHeight = window.innerHeight;

      // Very top of page -> first section (Home)
      if (scrollY <= 12) {
        setActiveId(sectionIds[0]);
        return;
      }

      // Near bottom of document -> last section (Contact)
      if (scrollY + viewportHeight >= docHeight - 8) {
        setActiveId(sectionIds[sectionIds.length - 1]);
        return;
      }

      // Reading line sits just below the sticky navbar (+16px tolerance)
      const threshold = navHeight + 16;
      let current = sectionIds[0];

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= threshold) {
          current = id;
        } else {
          break;
        }
      }

      setActiveId(current);
    };

    const scheduleCompute = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(computeActive);
      }
    };

    computeActive();
    window.addEventListener('scroll', scheduleCompute, { passive: true });
    window.addEventListener('resize', scheduleCompute, { passive: true });

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleCompute);
      window.removeEventListener('resize', scheduleCompute);
    };
  }, [sectionIds]);

  return activeId;
}
