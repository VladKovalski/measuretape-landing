import { setRequestLocale } from 'next-intl/server';
import { Hero } from '@/components/sections/Hero';
import { SocialProof } from '@/components/sections/SocialProof';
import { Features } from '@/components/sections/Features';
import { UseCases } from '@/components/sections/UseCases';
import { Compare } from '@/components/sections/Compare';
import { HowItWorks } from '@/components/sections/HowItWorks';
import { TwoApps } from '@/components/sections/TwoApps';
import { Testimonials } from '@/components/sections/Testimonials';
import { Faq } from '@/components/sections/Faq';
import { FinalCta } from '@/components/sections/FinalCta';

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <>
      <Hero />
      <SocialProof />
      <Features />
      <HowItWorks />
      <TwoApps />
      <UseCases />
      <Compare />
      <Testimonials />
      <Faq />
      <FinalCta />
    </>
  );
}
