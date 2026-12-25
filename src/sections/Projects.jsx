import React from 'react';
import { projects } from '../data/projects';
import { SectionHeading } from '../components/SectionHeading';
import { ProjectShowcase } from '../components/ProjectShowcase';

export function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="pt-5 pb-4 sm:pt-6 sm:pb-5 lg:pt-7 lg:pb-5 bg-canvas border-t border-rule"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
        <SectionHeading
          number="04"
          kicker="Featured & Selected"
          title={<span id="projects-heading">Projects</span>}
          subtitle="05 Engineering Builds"
        />

        <p className="mt-2.5 max-w-2xl text-sm sm:text-[15px] leading-relaxed text-muted">
          Projects spanning behavioural cybersecurity intelligence, Agentic AI with Hybrid
          RAG, client-side PDF processing, editorial web publishing, and full-stack online
          assessments.
        </p>

        <div className="mt-5 md:mt-6 space-y-6 lg:space-y-8">
          {projects.map((project, index) => (
            <ProjectShowcase key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
