"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { huayraData } from "@/data/carData";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("story");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 80);
    };

    window.addEventListener("scroll", handleScroll);

    // Setup intersection observer for sections
    const observerOptions = {
      root: null,
      rootMargin: "-20% 0px -60% 0px", // Focus on middle-top of screen
      threshold: 0,
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    
    // We observe the specs and features sections
    const specsEl = document.getElementById("specs");
    const featuresEl = document.getElementById("features");
    const footerEl = document.getElementById("contact");
    const storyEl = document.getElementById("story");

    if (specsEl) observer.observe(specsEl);
    if (featuresEl) observer.observe(featuresEl);
    if (footerEl) observer.observe(footerEl);
    if (storyEl) observer.observe(storyEl);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      observer.disconnect();
    };
  }, []);

  const handleNavClick = (sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{
        delay: 0.3,
        duration: 1.0,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-white/80 backdrop-blur-xl border-b border-border-gray py-4 shadow-sm"
          : "bg-transparent py-6 border-b border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Left Branding */}
        <div 
          className="flex items-center space-x-3 cursor-pointer group"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          {/* Monogram emblem: Red P monogram box */}
          <div className="w-8 h-8 flex items-center justify-center border-2 border-pagani-red bg-transparent transition-colors duration-300 group-hover:bg-pagani-red">
            <span 
              className="text-near-black font-extrabold text-sm group-hover:text-white transition-colors duration-300"
              style={{ fontFamily: "var(--font-orbitron)" }}
            >
              P
            </span>
          </div>
          {/* PAGANI monogram text */}
          <div className="flex flex-col md:flex-row md:items-baseline md:space-x-2">
            <span
              className="text-near-black font-black tracking-widest text-lg md:text-xl"
              style={{ fontFamily: "var(--font-orbitron)" }}
            >
              PAGANI
            </span>
            <span
              className="text-pagani-red text-xs font-bold tracking-widest uppercase hidden md:inline"
              style={{ fontFamily: "var(--font-rajdhani)" }}
            >
              HUAYRA BC
            </span>
          </div>
        </div>

        {/* Center Links */}
        <div className="hidden md:flex items-center space-x-10">
          {huayraData.navLinks.map((link) => {
            const sectionId = link.toLowerCase() === "story" ? "story" : link.toLowerCase();
            const isActive = activeSection === sectionId;
            return (
              <button
                key={link}
                onClick={() => handleNavClick(sectionId)}
                className="relative py-2 font-bold tracking-widest text-sm transition-colors duration-300 pointer-events-auto cursor-pointer focus:outline-none"
                style={{
                  fontFamily: "var(--font-orbitron)",
                  color: isActive ? "var(--color-pagani-red)" : "var(--color-near-black)",
                }}
              >
                <span className="hover:text-pagani-red transition-colors duration-300">{link}</span>
                {/* Underline */}
                {isActive && (
                  <motion.div
                    layoutId="activeUnderline"
                    className="absolute bottom-0 left-0 w-full h-[2px] bg-pagani-red"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                {/* Hover Underline */}
                {!isActive && (
                  <div className="absolute bottom-0 left-0 w-0 h-[1px] bg-pagani-red transition-all duration-300 hover:w-full group-hover:w-full" />
                )}
              </button>
            );
          })}
        </div>

        {/* Right Button */}
        <div className="pointer-events-auto">
          <button
            onClick={() => handleNavClick("contact")}
            className="px-6 py-2.5 bg-pagani-red hover:bg-pagani-red-bright text-white text-xs font-bold tracking-widest transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] focus:outline-none focus:ring-2 focus:ring-pagani-red focus:ring-offset-2 border border-transparent"
            style={{ fontFamily: "var(--font-orbitron)" }}
          >
            INQUIRE
          </button>
        </div>
      </div>
    </motion.nav>
  );
}
