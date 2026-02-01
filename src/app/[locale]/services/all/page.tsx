import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("services.all");
  return {
    title: t("metadata.title"),
    description: t("metadata.description"),
    keywords: ["photo scanning", "photo organization", "photo restoration", "legacy books", "memory preservation", "Boca Raton services", "South Florida"],
  };
}

export default function AllServicesPage() {
  const t = useTranslations("services.all");
  const tCommon = useTranslations("services.common");

  const services = [
    {
      title: t("items.scanPhotos.title"),
      href: "/services/scan-photos",
      description: t("items.scanPhotos.description"),
      image: "/images/scanning-process.png",
    },
    {
      title: t("items.organize.title"),
      href: "/services/organize",
      description: t("items.organize.description"),
      image: "/images/organize-memories.png",
    },
    {
      title: t("items.bringToLife.title"),
      href: "/services/bring-to-life",
      description: t("items.bringToLife.description"),
      image: "/images/bring-memories-to-life.jpg",
    },
    {
      title: t("items.allAboutPhotos.title"),
      href: "/services/all-about-photos",
      description: t("items.allAboutPhotos.description"),
      image: "/images/all-about-photos.png",
    },
    {
      title: t("items.expressFeelings.title"),
      href: "/services/express-feelings",
      description: t("items.expressFeelings.description"),
      image: "/images/express-feelings.jpg",
    },
    {
      title: t("items.ourMission.title"),
      href: "/services/our-mission",
      description: t("items.ourMission.description"),
      image: "/images/business-mission.png",
    },
  ];
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary/10 to-secondary/10 py-16 md:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4 font-heading">
              {t("hero.title")}
            </h1>
            <p className="text-xl text-neutral-600">
              {t("hero.subtitle")}
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => (
              <Link
                key={service.href}
                href={service.href}
                className="group"
              >
                <div className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-2xl transition-all transform hover:-translate-y-1">
                  <div className="relative h-56 overflow-hidden">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="text-2xl font-semibold text-white drop-shadow-lg">
                        {service.title}
                      </h3>
                    </div>
                  </div>
                  <div className="p-6">
                    <p className="text-neutral-600 mb-4">
                      {service.description}
                    </p>
                    <span className="inline-flex items-center text-primary font-medium group-hover:gap-2 transition-all">
                      {tCommon("learnMore")}
                      <svg className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24 bg-primary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 font-heading">
            {t("cta.title")}
          </h2>
          <p className="text-xl text-white mb-8 max-w-2xl mx-auto">
            {t("cta.subtitle")}
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center px-8 py-3 bg-accent text-white rounded-lg hover:bg-accent-dark transition-colors font-medium"
          >
            {t("cta.button")}
          </Link>
        </div>
      </section>
    </div>
  );
}
