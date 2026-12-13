'use client';

import { useTranslations } from 'next-intl';
import { useEffect, useState } from 'react';

type Choice = 'granted' | 'denied' | null;

/**
 * GDPR/ePrivacy cookie-consent banner.
 *
 * On first visit (no stored choice) the banner is shown and NO analytics load
 * (see Analytics.tsx). "Accept" / "Decline" are equally prominent. The choice
 * is stored in localStorage `mt_consent` and broadcast on `mt-consent-changed`.
 * A subtle persistent link lets users re-open the banner to withdraw consent
 * (withdrawal must be as easy as granting it).
 */
export function CookieConsent() {
  const t = useTranslations('consent');
  const [choice, setChoice] = useState<Choice>('granted'); // optimistic: hide until mounted
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    try {
      const v = localStorage.getItem('mt_consent');
      setChoice(v === 'granted' || v === 'denied' ? v : null);
    } catch {
      setChoice(null);
    }
  }, []);

  const decide = (value: 'granted' | 'denied') => {
    try {
      localStorage.setItem('mt_consent', value);
    } catch {
      /* ignore */
    }
    window.dispatchEvent(new CustomEvent('mt-consent-changed', { detail: value }));
    setChoice(value);
  };

  if (!mounted) return null;

  // Choice already made → show only the subtle "Cookie settings" re-open link.
  if (choice === 'granted' || choice === 'denied') {
    return (
      <button
        type="button"
        onClick={() => decideReopen(setChoice)}
        className="fixed bottom-2 left-1 z-40 rounded-full border border-line bg-bg/95 p-2 text-xs text-ink/75 transition hover:text-amber hover:border-amber/40 md:left-9"
        aria-label={t('manage')}
        title={t('manage')}
      >
        <span className="text-lg leading-none md:hidden" aria-hidden>⚙</span>
        <span className="hidden md:inline">{t('manage')}</span>
      </button>
    );
  }

  // No choice yet → consent banner.
  return (
    <div
      id="cookie-consent"
      role="dialog"
      aria-live="polite"
      aria-label={t('manage')}
      className="sticky bottom-0 z-50 -ml-[22px] border-t border-line bg-bg/95 backdrop-blur px-3 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] md:-ml-10 md:px-10"
    >
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-1.5 md:flex-row md:justify-between md:gap-4">
        <p className="text-center text-xs text-ink/85 md:max-w-2xl md:text-start md:text-sm">
          <span className="md:hidden">{t('short')}</span>
          <span className="hidden md:inline">{t('message')}</span>{' '}
          <a href="/privacy-policy-3/" className="text-amber underline hover:no-underline">
            {t('privacy')}
          </a>
        </p>
        <div className="grid w-full max-w-xs grid-cols-2 gap-2 md:w-auto md:shrink-0">
          <button
            type="button"
            onClick={() => decide('denied')}
            className="rounded-full border border-ink/30 px-3 py-2 text-sm font-semibold text-ink transition hover:border-amber"
          >
            {t('reject')}
          </button>
          <button
            type="button"
            onClick={() => decide('granted')}
            className="rounded-full border border-ink/30 px-3 py-2 text-sm font-semibold text-ink transition hover:border-amber"
          >
            {t('accept')}
          </button>
        </div>
      </div>
    </div>
  );
}

// Clearing the stored choice re-shows the banner (consent withdrawal).
function decideReopen(setChoice: (c: Choice) => void) {
  try {
    localStorage.removeItem('mt_consent');
  } catch {
    /* ignore */
  }
  // Treat re-open as immediate opt-out until a fresh choice is made.
  window.dispatchEvent(new CustomEvent('mt-consent-changed', { detail: 'denied' }));
  setChoice(null);
}
