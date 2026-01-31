'use client';

import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import TestimonialCard from '@/components/ui/TestimonialCard';

export default function TestimonialsPreview() {
  const t = useTranslations('testimonials');

  // Featured testimonial keys
  const featuredKeys = ['evelynS', 'suzanneB', 'mariaIsabel'] as const;

  return (
    <section className="py-16 md:py-24 bg-primary/5">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4 font-heading">
            {t('preview.title')}
          </h2>
          <p className="text-xl md:text-2xl text-primary font-medium max-w-2xl mx-auto">
            {t('preview.subtitle')}
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="max-w-5xl mx-auto space-y-6 mb-10">
          {featuredKeys.map((key) => (
            <TestimonialCard
              key={key}
              name={t(`items.${key}.name`)}
              text={t(`items.${key}.text`)}
            />
          ))}
        </div>

        {/* Read All Reviews Link */}
        <div className="text-center">
          <Link
            href="/testimonials"
            className="inline-flex items-center gap-2 text-primary hover:text-primary-dark font-semibold transition-colors"
          >
            {t('preview.readAllReviews')}
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
