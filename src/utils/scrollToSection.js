/**
 * Single source of truth for anchor navigation across the portfolio.
 * Measures the actual rendered sticky <header> height so the target section's
 * top edge lands flush directly beneath the navbar (zero leftover content from
 * the previous section, zero double offset).
 */
export function getNavbarHeight() {
  const header = document.querySelector('header');
  return header ? Math.round(header.getBoundingClientRect().height) : 70;
}

export function prefersReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

export function scrollToSection(id, { updateHistory = true, instant = false } = {}) {
  const behavior = instant || prefersReducedMotion() ? 'auto' : 'smooth';

  if (!id || id === 'home') {
    window.scrollTo({ top: 0, behavior });
    if (updateHistory && window.location.hash !== '#home') {
      window.history.pushState(null, '', '#home');
    }
    return true;
  }

  const target = document.getElementById(id);
  if (!target) return false;

  const navHeight = getNavbarHeight();
  const top = Math.max(
    0,
    Math.round(target.getBoundingClientRect().top + window.scrollY - navHeight)
  );

  window.scrollTo({ top, behavior });

  if (updateHistory) {
    const nextHash = `#${id}`;
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
  }

  return true;
}
