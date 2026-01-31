'use client';

import { useTranslations } from 'next-intl';
import ProjectCard from '@/components/ui/ProjectCard';
import CTAButton from '@/components/ui/CTAButton';

interface TypicalProjectsProps {
  showCTA?: boolean;
  featuredOnly?: boolean;
  limit?: number;
  className?: string;
}

// Project keys mapping to icons
const projectConfig = [
  { key: 'preservingHistory', icon: 'archive', featured: true },
  { key: 'memorialAlbum', icon: 'heart', featured: true },
  { key: 'decluttering', icon: 'organize', featured: true },
  { key: 'restoring', icon: 'restore', featured: false },
  { key: 'learning', icon: 'learn', featured: false },
] as const;

export default function TypicalProjects({
  showCTA = true,
  featuredOnly = false,
  limit,
  className = '',
}: TypicalProjectsProps) {
  const t = useTranslations('home.typicalProjects');

  let projectsToShow = featuredOnly
    ? projectConfig.filter(p => p.featured)
    : [...projectConfig];

  if (limit) {
    projectsToShow = projectsToShow.slice(0, limit);
  }

  return (
    <section className={`py-16 md:py-24 bg-background-sky ${className}`}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4 font-heading">
            {t('title')}
          </h2>
          <p className="text-xl md:text-2xl text-primary font-medium max-w-2xl mx-auto">
            {t('subtitle')}
          </p>
        </div>

        {/* Projects Grid */}
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          {projectsToShow.map((project) => (
            <ProjectCard
              key={project.key}
              title={t(`projects.${project.key}.title`)}
              scenario={t(`projects.${project.key}.scenario`)}
              solution={t(`projects.${project.key}.solution`)}
              icon={project.icon}
              scenarioLabel={t('scenarioLabel')}
              solutionLabel={t('solutionLabel')}
            />
          ))}
        </div>

        {/* CTA */}
        {showCTA && (
          <div className="text-center">
            <p className="text-lg text-neutral-700 font-bold mb-6">
              {t('cta')}
            </p>
            <CTAButton variant="primary" size="lg" />
          </div>
        )}
      </div>
    </section>
  );
}
