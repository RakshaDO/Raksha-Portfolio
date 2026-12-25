import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Github, Lock } from 'lucide-react';
import { ProjectIllustration } from '../assets/illustrations/ProjectIllustrations';
import { RevealBlock } from './MotionWrapper';
import { ATELIER_EASE } from './motionConstants';

function ProjectMetaLinks({ project }) {
  if (!project.githubUrl && !project.liveDemoUrl) {
    return (
      <div className="inline-flex items-center gap-2 rounded-lg border border-rule bg-surface px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-muted-soft">
        <Lock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        <span>{project.linkNote || 'Repository link pending'}</span>
      </div>
    );
  }

  return (
    <div className="flex flex-wrap items-center gap-3 pt-1">
      {project.githubUrl && (
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-2 rounded-lg border border-cyan/35 bg-surface px-4 py-2.5 text-xs font-medium text-ink hover:border-cyan hover:text-cyan transition-colors duration-200"
        >
          <Github className="w-3.5 h-3.5" />
          <span>View on GitHub</span>
          <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      )}

      {project.liveDemoUrl && (
        <a
          href={project.liveDemoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-gradient-ai inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-xs font-medium text-ink"
        >
          <span>Live Demo</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </a>
      )}
    </div>
  );
}

function TechBadges({ technologies }) {
  return (
    <div className="pt-4 border-t border-rule">
      <p className="font-mono text-[10px] uppercase tracking-[0.18em] mb-2.5 text-muted-soft">
        Tech Stack
      </p>
      <div className="flex flex-wrap gap-1.5">
        {technologies.map((tech) => (
          <span
            key={tech}
            className="rounded-md border border-rule bg-surface px-2.5 py-1 font-mono text-[11px] text-muted"
          >
            {tech}
          </span>
        ))}
      </div>
    </div>
  );
}

function ContributionList({ items }) {
  return (
    <ul className="space-y-2">
      {items.map((point, idx) => (
        <li
          key={idx}
          className="flex items-start gap-2.5 text-sm leading-relaxed text-muted"
        >
          <span
            aria-hidden="true"
            className="mt-2 w-1.5 h-1.5 rounded-full bg-cyan shrink-0"
          />
          <span>{point}</span>
        </li>
      ))}
    </ul>
  );
}

/**
 * Alternating editorial dark AI developer project showcase.
 * Desktop: 01 (Info/Img), 02 (Img/Info), 03 (Info/Img), 04 (Img/Info), 05 (Info/Img).
 * Mobile:  Every project stacks vertically with Info first, Illustration second.
 */
export function ProjectShowcase({ project, index = 0 }) {
  const isMediaLeft =
    project.mediaSide === 'left' ||
    (project.mediaSide == null && index % 2 === 1);

  const infoOrderClass = isMediaLeft ? 'order-1 lg:order-2' : 'order-1 lg:order-1';
  const mediaOrderClass = isMediaLeft ? 'order-2 lg:order-1' : 'order-2 lg:order-2';

  // 01 — Featured full-width flagship showcase (Info Left / Illustration Right)
  if (project.layout === 'featured') {
    return (
      <RevealBlock as="article" className="relative">
        <div
          aria-hidden="true"
          className="absolute -inset-px rounded-2xl bg-gradient-to-br from-violet/55 via-royal/30 to-cyan/55 pointer-events-none"
        />
        <div className="relative rounded-2xl bg-card p-5 sm:p-7 lg:p-8 bg-tech-grid overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-rule">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs font-semibold tabular-mono text-cyan">
                {project.index} / {project.total}
              </span>
              <span className="rounded-full border border-violet/45 bg-violet/15 px-3 py-0.5 font-mono text-[10px] uppercase tracking-[0.16em] text-ink">
                Featured Project
              </span>
            </div>
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
              {project.category}
            </span>
          </div>

          <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-9 items-center">
            <div className={`lg:col-span-5 ${infoOrderClass} space-y-4`}>
              <div>
                <h3 className="font-display text-3xl sm:text-4xl font-bold leading-[1.08] tracking-[-0.02em] text-ink">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm sm:text-[15px] font-medium text-gradient-accent">
                  {project.subtitle}
                </p>
              </div>

              <p className="text-sm sm:text-[15px] leading-relaxed text-ink/85">
                {project.description}
              </p>

              <ContributionList items={project.contributions} />
              <TechBadges technologies={project.technologies} />
              <ProjectMetaLinks project={project} />
            </div>

            <div className={`lg:col-span-7 ${mediaOrderClass}`}>
              <motion.div
                whileHover={{ scale: 1.012 }}
                transition={{ duration: 0.4, ease: ATELIER_EASE }}
              >
                <ProjectIllustration type={project.illustration} />
              </motion.div>
              <div className="mt-2.5 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-muted-soft">
                <span>Behavioural Anomaly Intelligence Architecture</span>
                <span>FIG_{project.index}</span>
              </div>
            </div>
          </div>
        </div>
      </RevealBlock>
    );
  }

  // 02 — Agentic AI / Hybrid RAG knowledge graph (Illustration Left / Full Info Right on desktop)
  if (project.layout === 'knowledge-split') {
    return (
      <RevealBlock
        as="article"
        className="gradient-border-card rounded-2xl p-5 sm:p-7 lg:p-8"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-9 items-center">
          <div className={`lg:col-span-5 ${infoOrderClass} space-y-4`}>
            <div className="flex items-center justify-between gap-4 pb-3 border-b border-rule">
              <span className="font-mono text-xs font-semibold tabular-mono text-cyan">
                {project.index} / {project.total}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-soft">
                {project.category}
              </span>
            </div>

            <div>
              <h3 className="font-display text-3xl sm:text-4xl font-bold text-ink leading-tight">
                {project.title}
              </h3>
              <p className="mt-1 text-sm sm:text-[15px] font-medium text-gradient-accent">
                {project.subtitle}
              </p>
            </div>

            <p className="text-sm sm:text-[15px] leading-relaxed text-ink/85">
              {project.description}
            </p>
            <ContributionList items={project.contributions} />
            <TechBadges technologies={project.technologies} />
            <ProjectMetaLinks project={project} />
          </div>

          <div className={`lg:col-span-7 ${mediaOrderClass}`}>
            <motion.div
              whileHover={{ scale: 1.012 }}
              transition={{ duration: 0.4, ease: ATELIER_EASE }}
            >
              <ProjectIllustration type={project.illustration} />
            </motion.div>
            <p className="mt-2.5 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-soft">
              Hybrid Retrieval &amp; GraphRAG Topology — FIG_{project.index}
            </p>
          </div>
        </div>
      </RevealBlock>
    );
  }

  // 03 — PDFCraft: Info Left / Illustration Right on desktop
  if (project.layout === 'image-right') {
    return (
      <RevealBlock as="article" className="border-b border-rule pb-6 sm:pb-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-9 items-center">
          <div className={`lg:col-span-6 ${infoOrderClass} space-y-4`}>
            <div className="flex items-center justify-between gap-4">
              <span className="font-mono text-xs font-semibold tabular-mono text-cyan">
                {project.index} / {project.total}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-soft">
                {project.category}
              </span>
            </div>

            <div>
              <h3 className="font-display text-3xl sm:text-[36px] font-bold text-ink leading-tight">
                {project.title}
              </h3>
              <p className="mt-1 text-sm sm:text-[15px] font-medium text-cyan">
                {project.subtitle}
              </p>
            </div>

            <p className="text-sm sm:text-[15px] leading-relaxed text-ink/85">
              {project.description}
            </p>

            <ContributionList items={project.contributions} />
            <TechBadges technologies={project.technologies} />
            <ProjectMetaLinks project={project} />
          </div>

          <div className={`lg:col-span-6 ${mediaOrderClass}`}>
            <motion.div
              whileHover={{ scale: 1.012 }}
              transition={{ duration: 0.4, ease: ATELIER_EASE }}
            >
              <ProjectIllustration type={project.illustration} />
            </motion.div>
          </div>
        </div>
      </RevealBlock>
    );
  }

  // 04 — Blog Website: Illustration Left / Info Right in dark card
  if (project.layout === 'image-left-magazine') {
    return (
      <RevealBlock
        as="article"
        className="gradient-border-card rounded-2xl p-5 sm:p-7 lg:p-8"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-9 items-center">
          <div className={`lg:col-span-5 ${infoOrderClass} space-y-4`}>
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs font-semibold tabular-mono text-cyan">
                {project.index} / {project.total}
              </span>
              <span className="h-px w-6 bg-gradient-to-r from-violet to-cyan" aria-hidden="true" />
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-soft">
                {project.category}
              </span>
            </div>

            <div>
              <h3 className="font-display text-3xl sm:text-[36px] font-bold text-ink leading-tight">
                {project.title}
              </h3>
              <p className="mt-1 text-sm sm:text-[15px] font-medium text-gradient-accent">
                {project.subtitle}
              </p>
            </div>

            <p className="text-sm sm:text-[15px] leading-relaxed text-ink/85">
              {project.description}
            </p>

            <ContributionList items={project.contributions} />
            <TechBadges technologies={project.technologies} />
            <ProjectMetaLinks project={project} />
          </div>

          <div className={`lg:col-span-7 ${mediaOrderClass}`}>
            <motion.div
              whileHover={{ scale: 1.012 }}
              transition={{ duration: 0.4, ease: ATELIER_EASE }}
            >
              <ProjectIllustration type={project.illustration} />
            </motion.div>
          </div>
        </div>
      </RevealBlock>
    );
  }

  // 05 — Student Quiz Portal: Info Left / Illustration Right on desktop
  return (
    <RevealBlock as="article" className="pt-2">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-9 items-center">
        <div className={`lg:col-span-5 ${infoOrderClass} space-y-4`}>
          <div className="flex items-center justify-between gap-4 pb-3 border-b border-rule">
            <span className="font-mono text-xs font-semibold tabular-mono text-cyan">
              {project.index} / {project.total}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-soft">
              {project.category}
            </span>
          </div>

          <div>
            <h3 className="font-display text-3xl sm:text-[36px] font-bold text-ink leading-tight">
              {project.title}
            </h3>
            <p className="mt-1 text-sm sm:text-[15px] font-medium text-cyan">
              {project.subtitle}
            </p>
          </div>

          <p className="text-sm sm:text-[15px] leading-relaxed text-ink/85">
            {project.description}
          </p>

          <ContributionList items={project.contributions} />
          <TechBadges technologies={project.technologies} />
          <ProjectMetaLinks project={project} />
        </div>

        <div className={`lg:col-span-7 ${mediaOrderClass}`}>
          <motion.div
            whileHover={{ scale: 1.012 }}
            transition={{ duration: 0.4, ease: ATELIER_EASE }}
          >
            <ProjectIllustration type={project.illustration} />
          </motion.div>
        </div>
      </div>
    </RevealBlock>
  );
}
