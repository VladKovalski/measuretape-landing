import { useTranslations } from 'next-intl';

const ORDER = ['cameraMeasure', 'lidarRoom', 'manualRoom', 'angleSquare', 'bubbleLevel', 'export'] as const;

export function Features() {
  const t = useTranslations('features');

  return (
    <section id="features" className="section">
      <div className="container-x md:pl-12">
        <h2 className="title-xl max-w-3xl">{t('title')}</h2>
        <p className="mt-5 max-w-2xl body-muted text-lg">{t('intro')}</p>
        <div className="mt-9 grid gap-x-8 gap-y-7 md:grid-cols-2 lg:grid-cols-3 lg:gap-y-12">
          {ORDER.map((key, i) => (
            <article key={key} className="border-t border-line pt-5">
              <p className="flex items-baseline gap-3 text-sm text-ink/75">
                <span className="shrink-0 font-mono text-amber">0{i + 1} </span>
                {t(`items.${key}.subtitle`)}
              </p>
              <h3 className="mt-3 text-2xl leading-tight">{t(`items.${key}.title`)}</h3>
              <p className="mt-3 body-muted">{t(`items.${key}.body`)}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
