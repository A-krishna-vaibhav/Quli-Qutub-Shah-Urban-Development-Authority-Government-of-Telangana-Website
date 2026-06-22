import { useEffect, useState } from 'react';

import { initLenis } from './lib/lenis';
import { gsap, ScrollTrigger } from './lib/gsap';

import { ContentProvider } from './content';
import { createLocalContentRepository } from './content/LocalContentRepository';

import ArchMask from './components/ornament/ArchMask';
import TopBar from './components/layout/TopBar';
import LeftRail from './components/layout/LeftRail';
import Footer from './components/layout/Footer';

import Hero from './sections/Hero';
import StatBand from './sections/StatBand';
import About from './sections/About';
import Heritage from './sections/Heritage';
import Projects from './sections/Projects';
import Tourist from './sections/Tourist';
import Properties from './sections/Properties';
import Contact from './sections/Contact';

export default function App() {
  // Static site: content comes from the localStorage-backed repository, seeded from
  // the baked-in defaults (the code / published.json). Any edits made in /admin on
  // THIS browser show here too; other visitors see the committed content.
  const [repository] = useState(createLocalContentRepository);

  // Smooth scroll, driven off GSAP's ticker so Lenis and ScrollTrigger share one
  // clock (Design Plan §3.6).
  useEffect(() => {
    const lenis = initLenis();

    const onScroll = () => ScrollTrigger.update();
    lenis.on('scroll', onScroll);

    const onTick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.off('scroll', onScroll);
      gsap.ticker.remove(onTick);
      lenis.destroy();
    };
  }, []);

  return (
    <ContentProvider repository={repository}>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <ArchMask />
      <TopBar />
      <LeftRail />

      <main id="main" className="app-main" tabIndex={-1}>
        <Hero />
        <StatBand />
        <About />
        <Heritage />
        <Projects />
        <Tourist />
        <Properties />
        <Contact />
      </main>

      <Footer />
    </ContentProvider>
  );
}
