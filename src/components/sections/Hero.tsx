import { useTranslations } from 'next-intl';
import { SCREENSHOTS } from '@/lib/config';
import { AppStoreBadge } from '../AppStoreBadge';
import { PhoneMockup } from '../PhoneMockup';

export function Hero() {
  const t = useTranslations('hero');
  const free = useTranslations('twoApps.free');
  const title = t('title');
  const lines = title.split('\n');

  return (
    <section className="relative border-b border-line pt-6 pb-12 md:py-16">
      <div className="container-x md:pl-12">
        <div className="grid grid-cols-1 gap-9 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:items-center lg:gap-12">
          <div className="flex flex-col">
            <h1 className="headline-massive">
              {lines.map((l, i) => (
                <span key={i} className={i === lines.length - 1 ? 'text-amber' : ''}>
                  {l}
                  {i < lines.length - 1 && <br />}
                </span>
              ))}
            </h1>
            <p className="hero-description mt-4 max-w-xl text-base md:mt-6 md:text-xl text-ink/80">
              {t('subtitle')}
            </p>
            <div className="mt-5 flex flex-col items-start gap-3 md:mt-8 md:flex-row md:flex-wrap md:items-center md:gap-6">
              <AppStoreBadge source="hero" label={t('primaryCta')} />
              <a href="#how-it-works" className="text-sm text-ink/80 underline underline-offset-4 hover:text-amber">
                {t('secondaryCta')}
              </a>
            </div>
            <p className="order-last mt-3 text-sm text-ink/75 md:mt-5">
              {free('price')} · <span className="text-amber" aria-hidden>★ </span>{t('trust')}
            </p>
          </div>
          <div className="relative isolate mx-auto w-full max-w-[15rem] lg:max-w-xs hero-mockup-wrap viewfinder" dir="ltr">
            <span className="vf-tr" />
            <span className="vf-bl" />
            <div className="absolute inset-0 -z-10 rounded-[3rem] bg-gradient-to-br from-amber/20 via-transparent to-transparent blur-3xl" />
            <PhoneMockup src={SCREENSHOTS.preciseRuler} alt="Ruler AR app, AR tape measure on iPhone showing live distance measurement" priority />
            {/* Floating measurement annotation pointing at the screen */}
            <div className="dim-callout hidden lg:flex">
              <div className="dim-callout-line" />
              <span className="dim-label">10.00 cm</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
