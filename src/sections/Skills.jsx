import React from 'react';
import { skillCategories, primaryFocusAreas } from '../data/skills';
import { SectionHeading } from '../components/SectionHeading';
import { SkillGroups } from '../components/SkillGroups';

export function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="pt-5 pb-4 sm:pt-6 sm:pb-5 lg:pt-7 lg:pb-5 bg-canvas border-t border-rule"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
        <SectionHeading
          number="02"
          kicker="Capabilities & Stack"
          title={<span id="skills-heading">Technical Skills</span>}
          subtitle="Structured Expertise"
        />

        <div className="mt-4 sm:mt-5 lg:mt-6">
          <SkillGroups
            categories={skillCategories}
            primaryFocusAreas={primaryFocusAreas}
          />
        </div>
      </div>
    </section>
  );
}
