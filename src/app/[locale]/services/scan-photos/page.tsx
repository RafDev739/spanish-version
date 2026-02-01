import type { Metadata } from "next";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import ServicePageTemplate from "@/components/templates/ServicePageTemplate";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("services.scanPhotos");
  return {
    title: t("metadata.title"),
    description: t("metadata.description"),
    keywords: ["photo scanning", "600 DPI scanning", "digital conversion", "photo digitization", "slides scanning", "negatives scanning", "Boca Raton"],
  };
}

export default function ScanPhotosPage() {
  const t = useTranslations("services.scanPhotos");
  const features = [
    {
      icon: (
        <svg className="w-full h-full" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      title: t("features.highQuality.title"),
      description: t("features.highQuality.description"),
    },
    {
      icon: (
        <svg className="w-full h-full" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
        </svg>
      ),
      title: t("features.localPickup.title"),
      description: t("features.localPickup.description"),
    },
    {
      icon: (
        <svg className="w-full h-full" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      ),
      title: t("features.multiFormat.title"),
      description: t("features.multiFormat.description"),
    },
    {
      icon: (
        <svg className="w-full h-full" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
        </svg>
      ),
      title: t("features.safeSecurity.title"),
      description: t("features.safeSecurity.description"),
    },
  ];

  const faqs = [
    {
      question: t("faqs.sizes.question"),
      answer: t("faqs.sizes.answer"),
    },
    {
      question: t("faqs.time.question"),
      answer: t("faqs.time.answer"),
    },
    {
      question: t("faqs.organize.question"),
      answer: t("faqs.organize.answer"),
    },
    {
      question: t("faqs.format.question"),
      answer: t("faqs.format.answer"),
    },
    {
      question: t("faqs.damaged.question"),
      answer: t("faqs.damaged.answer"),
    },
  ];

  const visualSection = (
    <div className="max-w-5xl mx-auto">
      <h2 className="text-3xl font-bold text-primary mb-8 font-heading text-center">
        {t("visualTitle")}
      </h2>
      <div className="grid md:grid-cols-2 gap-6">
        <div className="relative aspect-[4/3] overflow-hidden rounded-lg shadow-md">
          <Image
            src="/images/scanning-equipment.jpg"
            alt="Professional photo scanning equipment"
            fill
            className="object-cover"
          />
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-lg shadow-md">
          <Image
            src="/images/ready-to-organize.jpg"
            alt="Scanned photos organized and ready to share"
            fill
            className="object-cover"
          />
        </div>
      </div>
    </div>
  );

  return (
    <ServicePageTemplate
      serviceName={t("serviceName")}
      tagline={t("tagline")}
      summaryTitle={t("summaryTitle")}
      summaryDescription={t("summaryDescription")}
      benefits={[
        t("benefits.share"),
        t("benefits.albums"),
        t("benefits.protect"),
        t("benefits.space"),
        t("benefits.backups"),
      ]}
      visualSection={visualSection}
      features={features}
      faqs={faqs}
    />
  );
}
