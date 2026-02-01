import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import CTAButton from "@/components/ui/CTAButton";
import PhotoBookCarousel from "@/components/PhotoBookCarousel";
import Carousel from "@/components/ui/Carousel";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("services.bringToLife");
  return {
    title: t("metadata.title"),
    description: t("metadata.description"),
    keywords: ["photo books", "custom slideshows", "photo albums", "memory books", "photo presentations", "Boca Raton"],
  };
}

export default function BringToLifePage() {
  const t = useTranslations("services.bringToLife");
  const tCommon = useTranslations("services.common");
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

      {/* Restoration Examples Carousel */}
      <section className="py-8 md:py-12 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <Carousel
              images={[
                { src: "/images/carousel/carousel-restoration-1.png", alt: "Photo restoration example 1" },
                { src: "/images/carousel/carousel-restoration-2.png", alt: "Photo restoration example 2" },
                { src: "/images/carousel/carousel-restoration-3.png", alt: "Photo restoration example 3" },
              ]}
              interval={4000}
            />
          </div>
        </div>
      </section>

      <section className="pt-4 pb-16 md:pt-6 md:pb-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <p className="text-xl md:text-2xl text-neutral-700 mb-12 leading-relaxed">
              {t("intro1")}
            </p>

            <p className="text-xl md:text-2xl text-neutral-700 mb-16 leading-relaxed">
              {t("intro2")}
            </p>

            {/* Photo Book Section */}
            <div className="mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-primary mb-8 font-heading">
                {t("photoBook.title")}
              </h2>

              {/* Carousel - Full Width */}
              <div className="mb-8">
                <PhotoBookCarousel />
              </div>

              {/* Text Content */}
              <div className="mb-8">
                <h3 className="text-2xl font-semibold text-neutral-900 mb-4">
                  {t("photoBook.shareRemember")}
                </h3>
                <p className="text-xl md:text-2xl text-neutral-700 mb-6">
                  {t("photoBook.selectPhotos")}<br />
                  {t("photoBook.letUsCreate")}
                </p>

                <h3 className="text-2xl font-semibold text-neutral-900 mb-4">
                  {t("photoBook.optionsTitle")}
                </h3>
                <ul className="space-y-2 text-lg md:text-xl text-neutral-700">
                  <li className="flex items-start">
                    <svg className="w-5 h-5 text-accent mr-2 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    {t("photoBook.options.cover")}
                  </li>
                  <li className="flex items-start">
                    <svg className="w-5 h-5 text-accent mr-2 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    {t("photoBook.options.paper")}
                  </li>
                  <li className="flex items-start">
                    <svg className="w-5 h-5 text-accent mr-2 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    {t("photoBook.options.design")}
                  </li>
                  <li className="flex items-start">
                    <svg className="w-5 h-5 text-accent mr-2 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    {t("photoBook.options.tellStory")}
                  </li>
                </ul>
              </div>

              <div className="text-center">
                <Link
                  href="/galleries/albums"
                  className="text-primary hover:text-primary-dark font-semibold underline text-lg md:text-xl"
                >
                  {tCommon("photoGallery")}
                </Link>
              </div>
            </div>

            {/* Slideshow Section */}
            <div className="mt-8 mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-primary mb-8 font-heading">
                {t("slideshow.title")}
              </h2>

              {/* Video Player */}
              <div className="mb-8">
                <video
                  className="w-full rounded-lg shadow-lg"
                  controls
                  poster="/videos/fun-day-at-the-beach-poster.jpg"
                >
                  <source src="/videos/fun-day-at-the-beach-sample.mp4" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>

              <p className="text-xl md:text-2xl text-neutral-700 mb-6 leading-relaxed">
                {t("slideshow.intro")}<br />
                {t("slideshow.selectPhotos")}<br />
                {t("slideshow.letUsCreate")}
              </p>

              <p className="text-3xl md:text-4xl font-bold text-accent mb-8">
                {t("slideshow.withMusic")}
              </p>

              <div className="bg-gradient-to-br from-primary/5 to-secondary/5 rounded-lg p-8">
                <ul className="space-y-3 text-lg md:text-xl text-neutral-700">
                  <li className="flex items-start">
                    <svg className="w-6 h-6 text-accent mr-3 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    {t("slideshow.options.customization")}
                  </li>
                  <li className="flex items-start">
                    <svg className="w-6 h-6 text-accent mr-3 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    {t("slideshow.options.music")}
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Express Your Feelings Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6 font-heading">
              {t("expressFeelings.title")}
            </h2>
            <p className="text-lg text-neutral-700 mb-12 leading-relaxed text-center">
              {t("expressFeelings.intro")}
            </p>

            {/* Main Example Image */}
            <div className="mb-16">
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl shadow-2xl border-4 border-white ring-4 ring-primary/20 mb-8">
                <Image
                  src="/images/4f051043e8e59706.jpg"
                  alt="Custom photo collage in the shape of a letter filled with cherished family memories and moments"
                  fill
                  className="object-cover"
                />
              </div>
              <p className="text-center text-lg text-primary font-semibold">
                {t("expressFeelings.transform")}
              </p>
            </div>

            {/* Service Description */}
            <div className="grid md:grid-cols-2 gap-12 mb-12">
              <div>
                <h3 className="text-2xl font-bold text-primary mb-6 font-heading">
                  {t("expressFeelings.creativeArrangements.title")}
                </h3>
                <p className="text-neutral-700 mb-6 leading-relaxed">
                  {t("expressFeelings.creativeArrangements.description1")}
                </p>
                <p className="text-neutral-700 mb-6 leading-relaxed">
                  {t("expressFeelings.creativeArrangements.description2")}
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-primary mb-4 font-heading">
                  {t("expressFeelings.whatWeOffer.title")}
                </h3>
                <ul className="space-y-3 text-neutral-700">
                  <li className="flex items-start">
                    <svg className="w-6 h-6 text-accent mr-3 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span>{t("expressFeelings.whatWeOffer.letters")}</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="w-6 h-6 text-accent mr-3 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span>{t("expressFeelings.whatWeOffer.numbers")}</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="w-6 h-6 text-accent mr-3 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span>{t("expressFeelings.whatWeOffer.shapes")}</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="w-6 h-6 text-accent mr-3 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span>{t("expressFeelings.whatWeOffer.printing")}</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="w-6 h-6 text-accent mr-3 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span>{t("expressFeelings.whatWeOffer.sizes")}</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Perfect For Section */}
            <div className="bg-gradient-to-br from-primary/5 to-secondary/5 rounded-lg p-8">
              <h3 className="text-2xl font-bold text-primary mb-6 text-center font-heading">
                {t("expressFeelings.perfectFor.title")}
              </h3>
              <div className="grid md:grid-cols-2 gap-4">
                <ul className="space-y-3 text-neutral-700">
                  <li className="flex items-start">
                    <svg className="w-6 h-6 text-accent mr-3 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    {t("expressFeelings.perfectFor.wedding")}
                  </li>
                  <li className="flex items-start">
                    <svg className="w-6 h-6 text-accent mr-3 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    {t("expressFeelings.perfectFor.anniversary")}
                  </li>
                  <li className="flex items-start">
                    <svg className="w-6 h-6 text-accent mr-3 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    {t("expressFeelings.perfectFor.birthday")}
                  </li>
                  <li className="flex items-start">
                    <svg className="w-6 h-6 text-accent mr-3 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    {t("expressFeelings.perfectFor.parentsDay")}
                  </li>
                </ul>
                <ul className="space-y-3 text-neutral-700">
                  <li className="flex items-start">
                    <svg className="w-6 h-6 text-accent mr-3 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    {t("expressFeelings.perfectFor.graduation")}
                  </li>
                  <li className="flex items-start">
                    <svg className="w-6 h-6 text-accent mr-3 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    {t("expressFeelings.perfectFor.retirement")}
                  </li>
                  <li className="flex items-start">
                    <svg className="w-6 h-6 text-accent mr-3 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    {t("expressFeelings.perfectFor.baby")}
                  </li>
                  <li className="flex items-start">
                    <svg className="w-6 h-6 text-accent mr-3 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    {t("expressFeelings.perfectFor.memorial")}
                  </li>
                </ul>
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
          <p className="text-xl md:text-2xl text-white mb-8 max-w-2xl mx-auto">
            {t("cta.subtitle")}
          </p>
          <CTAButton variant="primary" size="lg" />
        </div>
      </section>
    </div>
  );
}
