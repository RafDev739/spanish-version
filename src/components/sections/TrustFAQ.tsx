'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';

interface TrustFAQProps {
  title?: string;
  description?: string;
  limit?: number;
  className?: string;
}

// FAQ keys in order
const faqKeys = [
  'handlePhotos',
  'thousandsOfPhotos',
  'sortFirst',
  'howLong',
  'digitalFormat',
  'areasServed',
  'freeConsultation',
  'restoreDamaged',
] as const;

export default function TrustFAQ({
  title,
  description,
  limit,
  className = '',
}: TrustFAQProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const t = useTranslations('faqs');

  const faqKeysToShow = limit ? faqKeys.slice(0, limit) : faqKeys;

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className={`py-16 md:py-24 bg-white ${className}`}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4 font-heading">
            {title || t('title')}
          </h2>
          <p className="text-xl md:text-2xl text-primary font-medium max-w-2xl mx-auto">
            {description || t('subtitle')}
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="max-w-3xl mx-auto space-y-3">
          {faqKeysToShow.map((key, index) => (
            <div
              key={key}
              className="bg-white border border-neutral-200 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex items-center justify-between p-5 text-left hover:bg-neutral-50 transition-colors"
              >
                <span className="font-semibold text-neutral-900 pr-4 text-lg">
                  {t(`trustFAQs.${key}.question`)}
                </span>
                <svg
                  className={`w-5 h-5 text-accent flex-shrink-0 transition-transform ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>
              {openIndex === index && (
                <div className="px-5 pb-5 pt-2 animate-fade-in">
                  <p className="text-neutral-600 leading-relaxed">
                    {t(`trustFAQs.${key}.answer`)}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Additional Help */}
        <div className="mt-12 text-center">
          <p className="text-neutral-600 mb-4">
            {t('stillHaveQuestions')}
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 text-primary hover:text-primary-dark font-semibold transition-colors"
          >
            {t('contactUs')}
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
