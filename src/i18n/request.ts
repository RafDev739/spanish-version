import { getRequestConfig } from 'next-intl/server';
import { hasLocale } from 'next-intl';
import { locales, defaultLocale } from './config';

export default getRequestConfig(async ({ requestLocale }) => {
  const requested = await requestLocale;
  const locale = hasLocale(locales, requested) ? requested : defaultLocale;

  return {
    locale,
    messages: {
      ...(await import(`../messages/${locale}/common.json`)).default,
      ...(await import(`../messages/${locale}/navigation.json`)).default,
      ...(await import(`../messages/${locale}/home.json`)).default,
      ...(await import(`../messages/${locale}/about.json`)).default,
      ...(await import(`../messages/${locale}/contact.json`)).default,
      ...(await import(`../messages/${locale}/services.json`)).default,
      ...(await import(`../messages/${locale}/galleries.json`)).default,
      ...(await import(`../messages/${locale}/testimonials.json`)).default,
      ...(await import(`../messages/${locale}/faqs.json`)).default,
      ...(await import(`../messages/${locale}/training.json`)).default,
      ...(await import(`../messages/${locale}/process.json`)).default,
      ...(await import(`../messages/${locale}/resources.json`)).default,
    },
  };
});
