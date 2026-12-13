'use client';

import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { APPS } from '@/lib/config';
import type { Locale } from '@/i18n';
import { LanguageSwitcher } from './LanguageSwitcher';
import { MobileStickyCta } from './MobileStickyCta';

export function Header({ locale }: { locale: Locale }) {
  const t = useTranslations('nav');
  const base = `/${locale}`;

  return (
    <header className="sticky top-0 z-50 border-b border-line/60 bg-bg/85 backdrop-blur-md">
      <div className="container-x flex min-h-14 items-center justify-between gap-2 md:min-h-16 md:pl-12">
        <Link href={`${base}/`} className="flex shrink-0 items-center gap-2.5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/app-icon-free.png"
            alt="Ruler AR app icon"
            width={32}
            height={32}
            className="h-8 w-8 rounded-[7px] shadow-sm"
          />
          <span className="wordmark font-display text-xl uppercase tracking-tightest">
            Ruler<span className="text-amber">.</span>
          </span>
        </Link>
        <nav className="hidden items-center gap-4 whitespace-nowrap text-sm md:flex lg:gap-6">
          <a href={`${base}/#features`} className="hidden text-ink/80 hover:text-amber transition lg:inline">{t('features')}</a>
          <Link href={`${base}/how-to/`} className="text-ink/80 hover:text-amber transition">{t('howTo')}</Link>
          <a href={`${base}/#compare`} className="hidden text-ink/80 hover:text-amber transition lg:inline">{t('compare')}</a>
          <Link href={`${base}/blog/`} className="text-ink/80 hover:text-amber transition">{t('blog')}</Link>
          <a href={`${base}/#faq`} className="text-ink/80 hover:text-amber transition">{t('faq')}</a>
        </nav>
        <div className="flex items-center gap-2 md:gap-3">
          <MobileStickyCta />
          <LanguageSwitcher locale={locale} />
          <a
            href={APPS.free.appStoreUrl}
            target="_blank"
            rel="noopener"
            className="hidden md:inline-flex rounded-full border border-amber/60 px-4 py-2 text-sm font-semibold text-amber transition hover:bg-amber hover:text-black"
            data-event="app_store_click"
            data-source="header"
          >
            {t('getApp')}
          </a>
        </div>
      </div>
    </header>
  );
}
