'use client';

import { useTranslations } from 'next-intl';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { APPS } from '@/lib/config';

export function MobileStickyCta() {
  const t = useTranslations('nav');
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const links = Array.from(document.querySelectorAll('main [data-event="app_store_click"]'));
    const update = () => {
      if (window.innerWidth >= 768 || window.scrollY <= window.innerHeight * 0.6) {
        setVisible(false);
        return;
      }
      const banner = document.getElementById('cookie-consent');
      const bottomEdge = banner?.getBoundingClientRect().top ?? window.innerHeight;
      const inView = links.some((link) => {
        const { top, bottom } = link.getBoundingClientRect();
        return top < bottomEdge && bottom > 56;
      });
      setVisible(!inView);
    };
    const onConsentChange = () => requestAnimationFrame(update);
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    window.addEventListener('mt-consent-changed', onConsentChange);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
      window.removeEventListener('mt-consent-changed', onConsentChange);
    };
  }, [pathname]);

  if (!visible) return null;

  return (
    <a
      href={APPS.free.appStoreUrl}
      target="_blank"
      rel="noopener"
      className="rounded-full bg-amber px-3 py-2.5 text-center text-sm font-semibold text-black md:hidden"
      data-event="app_store_click"
      data-source="mobile_sticky_bar"
    >
      {t('getApp')}
    </a>
  );
}
