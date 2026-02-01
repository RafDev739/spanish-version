import type { Metadata } from "next";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import Carousel from "@/components/ui/Carousel";
import CTAButton from "@/components/ui/CTAButton";
import PhotoGrid from "@/components/ui/PhotoGrid";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("services.allAboutPhotos");
  return {
    title: t("metadata.title"),
    description: t("metadata.description"),
    keywords: ["photo restoration", "photo repair", "photo enhancement", "object removal", "digital surgery", "Boca Raton"],
  };
}

const restorationImages = [
  { src: "/images/euginis-before.jpg", alt: "Euginis portrait - before restoration" },
  { src: "/images/euginis-after.jpg", alt: "Euginis portrait - after restoration" },
  { src: "/images/familia-before.jpg", alt: "Family photo - before restoration" },
  { src: "/images/familia-after.jpg", alt: "Family photo - after restoration" },
  { src: "/images/miliandycpb-before.jpg", alt: "MiliAndy portrait - before restoration" },
  { src: "/images/miliandycpb-after.jpg", alt: "MiliAndy portrait - after restoration" },
  { src: "/images/nina-before.jpg", alt: "Girl photo - before restoration" },
  { src: "/images/nina-after.jpg", alt: "Girl photo - after restoration" },
  { src: "/images/enbw-before.jpg", alt: "Black and white photo - before restoration" },
  { src: "/images/enbw-after.jpg", alt: "Black and white photo - after restoration" },
  { src: "/images/papa-violin-before.jpg", alt: "Papa with violin - before restoration" },
  { src: "/images/papa-violin-after.jpg", alt: "Papa with violin - after restoration" },
  { src: "/images/img0009-before.jpg", alt: "Portrait - before restoration" },
  { src: "/images/img0009-after.jpg", alt: "Portrait - after restoration" },
  { src: "/images/tita-radio-before.jpg", alt: "Tita Radio Capital - before restoration" },
  { src: "/images/tita-radio-after.jpg", alt: "Tita Radio Capital - after restoration" },
  { src: "/images/nieve-before.jpg", alt: "Comiendo Nieve - before restoration" },
  { src: "/images/nieve-after.jpg", alt: "Comiendo Nieve - after restoration" },
  { src: "/images/photo1-before.jpg", alt: "Photo 1 - before restoration" },
  { src: "/images/photo1-after.jpg", alt: "Photo 1 - after restoration" },
];

export default function AllAboutPhotosPage() {
  const t = useTranslations("services.allAboutPhotos");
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

      {/* Photo Restoration Section */}
      <section className="py-8 md:py-12 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4 font-heading">
              {t("restoration.title")}
            </h2>
            <p className="text-xl md:text-2xl text-neutral-600 mb-8 max-w-5xl">
              {t("restoration.description")}
            </p>
            <PhotoGrid images={restorationImages} columns={4} />
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">

            {/* All About Me */}
            <div className="mb-12">
              <h3 className="text-3xl md:text-4xl font-bold text-primary mb-4 font-heading">
                {t("allAboutMe.title")}
              </h3>
              <p className="text-xl md:text-2xl text-neutral-600 mb-6 max-w-5xl">
                {t("allAboutMe.description")}
              </p>
              <Carousel
                images={[
                  { src: "/images/carousel-1.png", alt: "Photo montage example 1" },
                  { src: "/images/carousel-2.png", alt: "Photo montage example 2" },
                  { src: "/images/carousel-3.png", alt: "Photo montage example 3" },
                ]}
                interval={4000}
              />
            </div>

            <div className="text-center mb-16">
              <Link
                href="/galleries/alterations"
                className="text-primary hover:text-primary-dark font-semibold underline text-lg"
              >
                {tCommon("photoGallery")}
              </Link>
            </div>

            {/* Cosmetic Digital Surgery */}
            <div className="mb-12">
              <h3 className="text-3xl md:text-4xl font-bold text-primary mb-4 font-heading">
                {t("cosmeticSurgery.title")}
              </h3>
              <p className="text-xl md:text-2xl text-neutral-600 mb-6 max-w-5xl">
                {t("cosmeticSurgery.description")}
              </p>
              <Carousel
                images={[
                  { src: "/images/carousel-cosmetic-1.png", alt: "Cosmetic digital surgery example 1" },
                  { src: "/images/carousel-cosmetic-2.png", alt: "Cosmetic digital surgery example 2" },
                  { src: "/images/carousel-cosmetic-3.png", alt: "Cosmetic digital surgery example 3" },
                ]}
                interval={4000}
              />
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
