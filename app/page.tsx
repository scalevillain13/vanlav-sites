import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Marquee from '@/components/Marquee';
import Author from '@/components/Author';
import Business from '@/components/Business';
import Catalog from '@/components/Catalog';
import Process from '@/components/Process';
import Benefits from '@/components/Benefits';
import Pricing from '@/components/Pricing';
import CustomBlock from '@/components/CustomBlock';
import Services from '@/components/Services';
import Automation from '@/components/Automation';
import CTA from '@/components/CTA';
import Footer from '@/components/Footer';
import HomeEffects from '@/components/HomeEffects';
import Faq from '@/components/Faq';
import Anatomy from '@/components/Anatomy';
import Speed from '@/components/Speed';
import Shots from '@/components/Shots';
import Solutions from '@/components/Solutions';
import Growth from '@/components/Growth';
import { Divider } from '@/components/Glow';
import JsonLd from '@/components/JsonLd';
import { Suspense } from 'react';
import { HOME_FAQ } from '@/lib/services-content';
import { homeLd } from '@/lib/seo';
import { NICHES } from '@/lib/niche-content';

export default function Home() {
  return (
    <div style={{ position: 'relative', minHeight: '100vh' }}>
      <JsonLd data={homeLd()} />
      <HomeEffects />
      <Header />
      <main>
        <Hero />
        <Marquee />
        <Suspense><Growth /></Suspense>
        <Solutions />
        <Divider />
        <Suspense><Author /></Suspense>
        <Suspense><div data-reveal=""><Catalog niches={NICHES.map((n) => ({ slug: n.slug, name: n.name }))} /></div></Suspense>
        <Suspense><Shots /></Suspense>
        <Divider mark="diamond" />
        <Suspense><div data-reveal=""><Process /></div></Suspense>
        <Suspense><div data-reveal=""><Benefits /></div></Suspense>
        <Suspense><div data-reveal=""><Pricing /></div></Suspense>
        <Suspense><div data-reveal=""><CustomBlock /></div></Suspense>
        <Suspense><Anatomy /></Suspense>
        <Divider mark="arrows" />
        <Suspense><Speed /></Suspense>
        <Suspense><div data-reveal=""><Services /></div></Suspense>
        <Suspense><Automation /></Suspense>
        <Divider />
        <Suspense><div data-reveal=""><Business /></div></Suspense>
        <Suspense><div data-reveal=""><Faq items={HOME_FAQ} title="Частые вопросы" label="Вопросы и ответы" /></div></Suspense>
        <Suspense><div data-reveal=""><CTA /></div></Suspense>
      </main>
      <Footer />
    </div>
  );
}
