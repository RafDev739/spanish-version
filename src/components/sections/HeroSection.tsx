'use client';

import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import CTAButton from '@/components/ui/CTAButton';
import ValuePropCard from '@/components/ui/ValuePropCard';
import TrustBadge from '@/components/ui/TrustBadge';

export default function HeroSection() {
  const t = useTranslations('home.hero');

  return (
    <section className="relative py-16 md:py-24 lg:py-32 overflow-hidden bg-gradient-to-br from-background-sky to-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          {/* Banner Image */}
          <div className="flex justify-center mb-10">
            <Image
              src="/images/pictures-with-magic-banner.png"
              alt="Pictures with Magic - Photo scanning, organization, and album creation"
              width={800}
              height={400}
              className="w-full max-w-3xl h-auto"
              priority
            />
          </div>

          {/* Main Content */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary mb-6 font-heading leading-tight">
              {t('title')}
            </h1>
            <p className="text-2xl md:text-3xl text-primary mb-10 max-w-3xl mx-auto font-medium">
              {t('subtitle')}
            </p>

            {/* Value Props */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-10 max-w-3xl mx-auto">
              <ValuePropCard
                icon={
                  <svg className="w-full h-full" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                }
                title={t('valueProps.highQualityScanning')}
              />
              <ValuePropCard
                icon={
                  <svg className="w-full h-full" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                  </svg>
                }
                title={t('valueProps.certifiedPhotoManager')}
              />
              <ValuePropCard
                icon={
                  <svg className="w-full h-full" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
                  </svg>
                }
                title={t('valueProps.localPickupDelivery')}
              />
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
              <CTAButton variant="primary" size="lg" />
              <CTAButton variant="secondary" size="lg" href="/galleries">
                {t('seeOurWork')}
              </CTAButton>
            </div>

            {/* Trust Badge */}
            <div className="flex justify-center">
              <TrustBadge
                stat1="100+"
                stat1Label={t('trustBadge.familiesServed')}
                stat2="100,000+"
                stat2Label={t('trustBadge.photosPreserved')}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -z-10"></div>
    </section>
  );
}
