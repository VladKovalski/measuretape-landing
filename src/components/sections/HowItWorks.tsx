import { useTranslations } from 'next-intl';

const STEPS = ['open', 'point', 'export'] as const;

export function HowItWorks() {
  const t = useTranslations('howItWorks');
  return (
    <section id="how-it-works" className="section">
      <div className="container-x md:pl-12">
        <h2 className="title-xl max-w-3xl">{t('title')}</h2>
        <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <div key={s}>
              <div className="mb-3 font-mono text-lg text-amber">
                0{i + 1}
              </div>
              <h3 className="mt-0 md:mt-4 font-display text-2xl uppercase tracking-tightest">
                {t(`steps.${s}.title`)}
              </h3>
              <p className="mt-3 body-muted">{t(`steps.${s}.body`)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
