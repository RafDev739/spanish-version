import type { Metadata } from "next";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import ScenarioCard from "@/components/ui/ScenarioCard";
import CTAButton from "@/components/ui/CTAButton";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("services.ourMission");
  return {
    title: t("metadata.title"),
    description: t("metadata.description"),
    keywords: ["photo memories", "memory preservation", "photo gifts", "custom photo services", "Pictures With Magic"],
  };
}

export default function OurMissionPage() {
  const t = useTranslations("services.ourMission");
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

      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <p className="text-lg text-neutral-700 mb-12 leading-relaxed">
              {t("intro")}
            </p>

            <div className="space-y-8">
              <ScenarioCard
                question={t("scenarios.wedding.question")}
                answer={t("scenarios.wedding.answer")}
                ctaText={t("scenarios.wedding.ctaText")}
                ctaLink="/services/bring-to-life"
              />

              <ScenarioCard
                question={t("scenarios.niece.question")}
                answer={t("scenarios.niece.answer")}
                ctaText={t("scenarios.niece.ctaText")}
                ctaLink="/services/express-feelings"
                variant="secondary"
              />

              <ScenarioCard
                question={t("scenarios.anniversary.question")}
                answer={t("scenarios.anniversary.answer")}
                ctaText={t("scenarios.anniversary.ctaText")}
                ctaLink="/services/all-about-photos"
              />

              <div className="text-center mt-12">
                <p className="text-lg text-accent font-semibold">
                  {t("andMore")}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-primary/5 to-secondary/5">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4 font-heading">
            {t("cta.title")}
          </h2>
          <p className="text-xl text-neutral-600 mb-8 max-w-2xl mx-auto">
            {t("cta.subtitle")}
          </p>
          <CTAButton variant="primary" size="lg" />
        </div>
      </section>
    </div>
  );
}
