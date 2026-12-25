import React from 'react';
import { experiences } from '../data/experience';
import { SectionHeading } from '../components/SectionHeading';
import { ExperienceTimeline } from '../components/ExperienceTimeline';

export function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="pt-5 pb-4 sm:pt-6 sm:pb-5 lg:pt-7 lg:pb-5 bg-surface border-t border-rule"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
        <SectionHeading
          number="03"
          kicker="Internships & Training"
          title={<span id="experience-heading">Experience</span>}
          subtitle="Timeline"
        />

        <div className="mt-4 sm:mt-5 lg:mt-6">
          <ExperienceTimeline items={experiences} />
        </div>
      </div>
    </section>
  );
}
