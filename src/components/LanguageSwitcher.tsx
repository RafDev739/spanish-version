'use client';

import { useLocale, useTranslations } from 'next-intl';
import { useRouter, usePathname } from '@/i18n/navigation';
import { locales } from '@/i18n/config';

export default function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const t = useTranslations('common.languageSwitcher');

  const switchLocale = (newLocale: string) => {
    router.replace(pathname, { locale: newLocale });
  };

  return (
    <div className="flex items-center gap-1 border border-neutral-200 rounded-lg overflow-hidden">
      {locales.map((loc) => (
        <button
          key={loc}
          onClick={() => switchLocale(loc)}
          className={`
            px-3 py-1.5 text-sm font-medium transition-colors
            ${locale === loc
              ? 'bg-primary text-white'
              : 'bg-white text-neutral-600 hover:bg-neutral-100'
            }
          `}
          aria-label={loc === 'en' ? t('switchToEnglish') : t('switchToSpanish')}
          aria-current={locale === loc ? 'true' : undefined}
        >
          {loc.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
