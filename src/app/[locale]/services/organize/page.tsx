import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import PhotoGrid from "@/components/ui/PhotoGrid";
import CTAButton from "@/components/ui/CTAButton";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("services.organize");
  return {
    title: t("metadata.title"),
    description: t("metadata.description"),
    keywords: ["photo organization", "digital photo management", "printed photo organization", "memory preservation", "photo manager", "Florida"],
  };
}

export default function OrganizePage() {
  const t = useTranslations("services.organize");
  const tCommon = useTranslations("services.common");
  const disorganizedPhotos = [
    { src: "/images/typical-collection.jpg", alt: "Typical photo collection with albums and binders" },
    { src: "/images/typical-collection-2.jpg", alt: "Collection of slides, film reels, and photo albums" },
    { src: "/images/photos-in-box.jpg", alt: "Photos stored in decorative box" },
    { src: "/images/magnetic-album.jpg", alt: "Open magnetic photo album with family photos" },
    { src: "/images/preparing-to-scan.png", alt: "Photos with white gloves ready for scanning" },
    { src: "/images/organized-storage.png", alt: "Organized photo storage boxes with labels" },
    { src: "/images/labeled-boxes.png", alt: "Labeled photo storage boxes" },
    { src: "/images/organized-result.jpg", alt: "Organized photo collection with albums, boxes, and digital backup" },
  ];

  return (
    <div className="min-h-screen">
      <section className="bg-gradient-to-br from-primary/10 to-secondary/10 py-16 md:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <Link href="/services" className="inline-flex items-center text-primary hover:text-primary-dark mb-6">
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              {tCommon("backToServices")}
            </Link>
            <h1 className="text-4xl md:text-5xl font-bold text-primary mb-6 font-heading">
              {t("title")}
            </h1>
          </div>
        </div>
      </section>

      {/* 8-Image Grid */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto mb-12">
            <PhotoGrid images={disorganizedPhotos} columns={4} />
          </div>

          <div className="max-w-4xl mx-auto">
            <p className="text-lg text-neutral-700 mb-8 leading-relaxed">
              {t("intro")}
            </p>

            <p className="text-lg text-primary font-semibold mb-8">
              {t("certifiedMember")}
            </p>

            <p className="text-lg text-neutral-700 mb-12 leading-relaxed">
              {t("iThinkICan")}
            </p>

            <p className="text-lg text-neutral-700 mb-12 leading-relaxed">
              {t("beAllYours")}
            </p>

            {/* Digital Photos Organization Services */}
            <div className="mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6 font-heading">
                {t("digital.title")}
              </h2>

              <p className="text-lg text-neutral-700 mb-6 leading-relaxed">
                {t("digital.intro")}
              </p>

              <p className="text-lg text-neutral-700 mb-6">
                {t("digital.helpIntro")}
              </p>

              <ul className="space-y-3 text-lg text-neutral-700 mb-8">
                <li className="flex items-start">
                  <svg className="w-6 h-6 text-accent mr-3 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  {t("digital.options.methodology")}
                </li>
                <li className="flex items-start">
                  <svg className="w-6 h-6 text-accent mr-3 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  {t("digital.options.environment")}
                </li>
                <li className="flex items-start">
                  <svg className="w-6 h-6 text-accent mr-3 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  {t("digital.options.folderStructure")}
                </li>
                <li className="flex items-start">
                  <svg className="w-6 h-6 text-accent mr-3 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  {t("digital.options.duplicates")}
                </li>
                <li className="flex items-start">
                  <svg className="w-6 h-6 text-accent mr-3 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  {t("digital.options.software")}
                </li>
                <li className="flex items-start">
                  <svg className="w-6 h-6 text-accent mr-3 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  {t("digital.options.tagging")}
                </li>
                <li className="flex items-start">
                  <svg className="w-6 h-6 text-accent mr-3 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  {t("digital.options.backup")}
                </li>
              </ul>
            </div>

            {/* Printed Photos Organization Services */}
            <div className="mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6 font-heading">
                {t("printed.title")}
              </h2>

              <p className="text-lg text-neutral-700 mb-6 leading-relaxed">
                {t("printed.intro")}
              </p>

              <p className="text-lg text-primary font-semibold mb-8">
                {t("certifiedMember")}
              </p>

              <div className="grid md:grid-cols-2 gap-6 mb-8">
                <div className="relative aspect-[4/3] overflow-hidden rounded-lg shadow-md border border-neutral-200">
                  <Image
                    src="/images/scattered-photos-collection.png"
                    alt="Scattered photos and box of photos needing organization"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="relative aspect-[4/3] overflow-hidden rounded-lg shadow-md border border-neutral-200">
                  <Image
                    src="/images/organized-photos-result.png"
                    alt="Organized photo storage, scanning equipment, and albums"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="bg-primary/10 rounded-lg p-6 text-center">
                <p className="text-lg font-semibold text-primary">
                  {t("printed.assessment")}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-primary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 font-heading">
            {t("cta.title")}
          </h2>
          <p className="text-xl text-white mb-8 max-w-2xl mx-auto">
            {t("cta.subtitle")}
          </p>
          <CTAButton variant="primary" size="lg" />
        </div>
      </section>
    </div>
  );
}
