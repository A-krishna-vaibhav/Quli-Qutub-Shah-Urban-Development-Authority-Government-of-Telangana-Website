import { useEffect } from 'react';

import { initLenis } from './lib/lenis';
import { gsap, ScrollTrigger } from './lib/gsap';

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
    <>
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
    </>
  );
}
