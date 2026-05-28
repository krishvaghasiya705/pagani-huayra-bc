"use client";

import { useEffect, useRef } from "react";
import { useScroll } from "framer-motion";
import Lenis from "@studio-freight/lenis";

import Navbar from "@/components/Navbar";
import HuayraScrollCanvas from "@/components/HuayraScrollCanvas";
import HuayraExperience from "@/components/HuayraExperience";
import SpecsGrid from "@/components/SpecsGrid";
import FeaturesSection from "@/components/FeaturesSection";
import Footer from "@/components/Footer";

export default function Home() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  // Load CDN URL and file format settings with local PNG fallback
  const imageFolderPath = process.env.NEXT_PUBLIC_IMAGE_SEQUENCE_URL || "/images/huayra-sequence";
  const imageExtension = process.env.NEXT_PUBLIC_IMAGE_SEQUENCE_EXT || "png";

  // Initialize Framer Motion scroll tracker locked to our 600vh container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Initialize Lenis smooth scroll
  useEffect(() => {
    // Premium, weighty scroll settings
    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.8,
    });

    let rafId: number;

    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };

    rafId = requestAnimationFrame(raf);

    // Cleanup Lenis on unmount to prevent memory leaks and duplicate scrolling instances
    return () => {
      lenis.destroy();
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <main className="relative bg-white min-h-screen selection:bg-pagani-red selection:text-white">
      {/* Fixed top navigation layer */}
      <Navbar />

      {/* STICKY CAR SCROLLEFFECT SEQUENCE — Locked to a 600vh scroll container */}
      <section
        ref={containerRef}
        id="story"
        className="relative w-full h-[600vh] bg-white"
      >
        <div className="sticky top-0 left-0 w-full h-screen overflow-hidden">
          {/* Layer 0: High-DPI Lossless Canvas */}
          <HuayraScrollCanvas
            scrollYProgress={scrollYProgress}
            totalFrames={120}
            imageFolderPath={imageFolderPath}
            imageExtension={imageExtension}
          />

          {/* Layer 1: Contrast-enhancing studio vignette */}
          <div className="vignette-overlay" />

          {/* Layer 2: Interactive 4-Phase HUD HUD layout */}
          <HuayraExperience scrollYProgress={scrollYProgress} />
        </div>
      </section>

      {/* STATIC BELOW-THE-FOLD SECTIONS — Scrolls naturally into view */}
      <div className="relative bg-white z-20 shadow-[0_-10px_50px_rgba(0,0,0,0.03)]">
        {/* Specs Grid */}
        <SpecsGrid />

        {/* Engineering features section */}
        <FeaturesSection />

        {/* Brand footer */}
        <Footer />
      </div>
    </main>
  );
}
