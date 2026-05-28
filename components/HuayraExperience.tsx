"use client";

import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence, useTransform } from "framer-motion";
import { MotionValue } from "framer-motion";
import { huayraData } from "@/data/carData";
import { getPhaseProgress } from "@/lib/utils";

interface HuayraExperienceProps {
  scrollYProgress: MotionValue<number>;
}

export default function HuayraExperience({ scrollYProgress }: HuayraExperienceProps) {
  const [activePhaseIndex, setActivePhaseIndex] = useState(0);
  const [showScrollHint, setShowScrollHint] = useState(true);

  // Create ref to gullwing door angle text element to update its content directly in DOM during scroll, avoiding React re-renders
  const doorAngleRef = useRef<HTMLSpanElement | null>(null);

  // Directly transform scrollYProgress to percentage width for progress bar
  const widthTransform = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  // Directly transform scrollYProgress to gullwing door angle (rotate 0 to -73 deg)
  const doorAngleValue = useTransform(scrollYProgress, [0.50, 0.75], [0, -73], { clamp: true });

  useEffect(() => {
    const unsubscribe = scrollYProgress.on("change", (latest) => {
      // Identify which phase is active based on range
      let phaseIndex = 0;
      if (latest >= 0.25 && latest < 0.5) {
        phaseIndex = 1;
      } else if (latest >= 0.5 && latest < 0.75) {
        phaseIndex = 2;
      } else if (latest >= 0.75) {
        phaseIndex = 3;
      }
      
      // Change guards: only update state if value actually changed to prevent high-frequency re-renders
      setActivePhaseIndex((prev) => (prev !== phaseIndex ? phaseIndex : prev));

      const shouldShowHint = latest < 0.05;
      setShowScrollHint((prev) => (prev !== shouldShowHint ? shouldShowHint : prev));

      // Direct DOM update for door angle text if Phase 3 is active
      if (phaseIndex === 2 && doorAngleRef.current) {
        const doorLocalProgress = getPhaseProgress(latest, 0.50, 0.75);
        const doorAngle = Math.round(doorLocalProgress * 73);
        doorAngleRef.current.textContent = `${doorAngle}°`;
      }
    });

    return () => unsubscribe();
  }, [scrollYProgress]);

  const activePhase = huayraData.phases[activePhaseIndex];

  // Timing constants for premium feel
  const transitionTiming = {
    duration: 0.7,
    ease: [0.16, 1, 0.3, 1] as const, // Custom Awwwards-grade easing
  };

  const handleDotClick = (index: number) => {
    // Determine the target scroll value
    const targetProgress = index === 0 ? 0 : index === 1 ? 0.28 : index === 2 ? 0.53 : 0.78;
    const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
    const targetScrollY = targetProgress * scrollHeight;
    
    window.scrollTo({
      top: targetScrollY,
      behavior: "smooth",
    });
  };

  return (
    <div className="absolute inset-0 w-full h-full pointer-events-none z-10 select-none">
      {/* Scroll Progress Bar at the top of screen */}
      <div className="absolute top-0 left-0 w-full h-[3px] bg-border-gray/30 z-30">
        <motion.div
          className="h-full bg-pagani-red"
          style={{ width: widthTransform }}
        />
      </div>

      {/* Persistent HUD Element: Left Branding */}
      <div className="absolute top-20 left-6 md:left-12 flex items-center space-x-3 pointer-events-none">
        <div className="w-6 h-6 flex items-center justify-center border border-pagani-red bg-transparent">
          <span
            className="text-near-black font-extrabold text-[10px]"
            style={{ fontFamily: "var(--font-orbitron)" }}
          >
            P
          </span>
        </div>
        <span
          className="text-near-black tracking-widest text-[10px] font-black"
          style={{ fontFamily: "var(--font-orbitron)" }}
        >
          PAGANI / HUAYRA BC
        </span>
      </div>

      {/* Persistent HUD Element: Right Phase Pagination Dots */}
      <div className="absolute top-20 right-6 md:right-12 flex flex-col items-center space-y-4 pointer-events-auto">
        {huayraData.phases.map((phase, index) => {
          const isActive = index === activePhaseIndex;
          return (
            <button
              key={phase.id}
              onClick={() => handleDotClick(index)}
              className="group flex items-center space-x-3 focus:outline-none cursor-pointer"
            >
              {/* Dot Label (visible on hover) */}
              <span
                className="text-[10px] font-bold tracking-widest text-near-black opacity-0 group-hover:opacity-100 transition-opacity duration-300 uppercase mr-1"
                style={{ fontFamily: "var(--font-orbitron)" }}
              >
                {phase.id}
              </span>
              {/* Telemetry Dot */}
              <div
                className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center transition-all duration-300 ${
                  isActive ? "border-pagani-red bg-pagani-red" : "border-near-black bg-transparent"
                }`}
              >
                {isActive && <div className="w-1 h-1 rounded-full bg-white animate-ping" />}
              </div>
            </button>
          );
        })}
      </div>

      {/* Persistent HUD Element: Bottom Right Italian Origin Signature */}
      <div className="absolute bottom-10 right-6 md:right-12 hidden md:block">
        <span
          className="text-mid-gray font-bold tracking-widest text-xs uppercase"
          style={{ fontFamily: "var(--font-rajdhani)" }}
        >
          MODENA, ITALY · 2017
        </span>
      </div>

      {/* HUD Phase Content Overlay */}
      <div className="absolute inset-0 flex items-center justify-between px-6 md:px-12 py-24">
        <AnimatePresence mode="wait">
          <motion.div
            key={activePhaseIndex}
            initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -20, filter: "blur(4px)" }}
            transition={transitionTiming}
            className="w-full h-full flex flex-col justify-between pointer-events-none"
          >
            {/* Top Sector: Narrative Section Labels & Accents */}
            <div className="flex justify-between items-start mt-12">
              <div className="flex flex-col space-y-1">
                {/* Thin Accent line */}
                <div className="w-8 h-[1px] bg-pagani-red mb-1" />
                <span
                  className="text-pagani-red text-xs font-bold tracking-widest uppercase"
                  style={{ fontFamily: "var(--font-orbitron)" }}
                >
                  {activePhase.label}
                </span>
              </div>
            </div>

            {/* Middle/Bottom Sector: Split layout */}
            <div className="flex flex-col md:flex-row justify-between items-end mb-8 w-full">
              {/* Left Column: Narrative Titles, Subtitles, Descriptions */}
              <div className="flex flex-col max-w-lg mb-8 md:mb-0">
                <h1
                  className="text-5xl md:text-7xl font-black text-near-black tracking-tight leading-none mb-2"
                  style={{ fontFamily: "var(--font-orbitron)" }}
                >
                  {activePhase.title}
                </h1>
                <h2
                  className="text-lg md:text-xl font-bold text-pagani-red tracking-widest uppercase mb-4"
                  style={{ fontFamily: "var(--font-rajdhani)" }}
                >
                  {activePhase.subtitle}
                </h2>
                <p
                  className="text-mid-gray text-sm md:text-base leading-relaxed tracking-wider mb-6"
                  style={{ fontFamily: "var(--font-rajdhani)" }}
                >
                  {activePhase.description}
                </p>

                {/* Specific Layout Elements for Phase 1 (Buttons) */}
                {activePhaseIndex === 0 && (
                  <div className="flex space-x-4 pointer-events-auto">
                    <button
                      onClick={() => handleDotClick(1)}
                      className="px-6 py-3 bg-pagani-red hover:bg-pagani-red-bright text-white text-xs font-bold tracking-widest transition-all duration-300 cursor-pointer border border-transparent"
                      style={{ fontFamily: "var(--font-orbitron)" }}
                    >
                      SCROLL TO EXPLORE
                    </button>
                    <button
                      onClick={() => {
                        document.getElementById("specs")?.scrollIntoView({ behavior: "smooth" });
                      }}
                      className="px-6 py-3 border border-near-black hover:border-pagani-red hover:text-pagani-red text-near-black text-xs font-bold tracking-widest bg-transparent transition-all duration-300 cursor-pointer"
                      style={{ fontFamily: "var(--font-orbitron)" }}
                    >
                      SPECIFICATIONS
                    </button>
                  </div>
                )}
              </div>

              {/* Right Column: Dynamic Phase-Specific Telemetry HUD widgets */}
              <div className="flex flex-col items-start md:items-end w-full md:w-auto">
                {/* Phase 1 Hero Telemetry Widget */}
                {activePhaseIndex === 0 && (
                  <div className="flex flex-col items-start md:items-end text-left md:text-right border-l-2 md:border-l-0 md:border-r-2 border-pagani-red pl-4 md:pl-0 md:pr-4 py-1">
                    <span
                      className="text-3xl md:text-4xl font-extrabold text-near-black"
                      style={{ fontFamily: "var(--font-orbitron)" }}
                    >
                      {huayraData.price}
                    </span>
                    <span
                      className="text-pagani-red font-bold text-xs tracking-widest uppercase mt-1"
                      style={{ fontFamily: "var(--font-orbitron)" }}
                    >
                      {activePhase.accent}
                    </span>
                  </div>
                )}

                {/* Phase 2 Carbon sculpture badge */}
                {activePhaseIndex === 1 && (
                  <div className="corner-bracket px-6 py-4 flex flex-col items-start md:items-end">
                    <span
                      className="text-near-black font-extrabold text-lg tracking-widest"
                      style={{ fontFamily: "var(--font-orbitron)" }}
                    >
                      CARBOTANIUM™
                    </span>
                    <span
                      className="text-pagani-red text-xs font-bold tracking-widest uppercase mt-1"
                      style={{ fontFamily: "var(--font-rajdhani)" }}
                    >
                      MONOCOQUE STRUCTURE
                    </span>
                  </div>
                )}

                {/* Phase 3 Door Angle dynamic visualization */}
                {activePhaseIndex === 2 && (
                  <div className="flex flex-col items-center bg-white border border-border-gray px-6 py-4 shadow-sm w-44">
                    <span
                      className="text-[10px] text-mid-gray tracking-widest uppercase mb-3 font-bold"
                      style={{ fontFamily: "var(--font-orbitron)" }}
                    >
                      DOOR ELEVATION
                    </span>
                    {/* SVG Rotation indicator */}
                    <div className="w-16 h-16 relative flex items-center justify-center mb-2">
                      <svg width="60" height="60" viewBox="0 0 60 60">
                        {/* Static baseline */}
                        <line x1="10" y1="50" x2="50" y2="50" stroke="#E0E0E0" strokeWidth="2" />
                        {/* Static pivot dot */}
                        <circle cx="30" cy="50" r="3" fill="#111111" />
                        {/* Rotating door arm */}
                        <motion.line
                          x1="30"
                          y1="50"
                          x2="30"
                          y2="15"
                          stroke="#CC0000"
                          strokeWidth="3"
                          style={{ originX: "30px", originY: "50px", rotate: doorAngleValue }}
                        />
                        {/* Hinge brackets */}
                        <circle cx="30" cy="50" r="6" stroke="#CC0000" strokeWidth="1.5" fill="none" />
                      </svg>
                      {/* Telemetry text label */}
                      <span
                        ref={doorAngleRef}
                        className="absolute bottom-5 text-[10px] font-bold text-pagani-red"
                        style={{ fontFamily: "var(--font-orbitron)" }}
                      >
                        {Math.round(getPhaseProgress(scrollYProgress.get(), 0.5, 0.75) * 73)}°
                      </span>
                    </div>
                    <span
                      className="text-pagani-red text-xs font-black tracking-widest"
                      style={{ fontFamily: "var(--font-orbitron)" }}
                    >
                      GULLWING ACTIVE
                    </span>
                  </div>
                )}

                {/* Phase 4 AMG V12 mechanics lists */}
                {activePhaseIndex === 3 && (
                  <div className="flex flex-col space-y-4 w-60">
                    <div className="flex flex-col border-b border-border-gray pb-2">
                      <span
                        className="text-[10px] text-mid-gray tracking-widest font-bold uppercase"
                        style={{ fontFamily: "var(--font-orbitron)" }}
                      >
                        POWER OUTPUT
                      </span>
                      <span
                        className="text-xl font-extrabold text-near-black"
                        style={{ fontFamily: "var(--font-orbitron)" }}
                      >
                        745 HP
                      </span>
                      <div className="w-12 h-[2px] bg-pagani-red mt-1" />
                    </div>
                    <div className="flex flex-col border-b border-border-gray pb-2">
                      <span
                        className="text-[10px] text-mid-gray tracking-widest font-bold uppercase"
                        style={{ fontFamily: "var(--font-orbitron)" }}
                      >
                        PEAK TORQUE
                      </span>
                      <span
                        className="text-xl font-extrabold text-near-black"
                        style={{ fontFamily: "var(--font-orbitron)" }}
                      >
                        1,000 NM
                      </span>
                      <div className="w-12 h-[2px] bg-pagani-red mt-1" />
                    </div>
                    <div className="flex flex-col">
                      <span
                        className="text-[10px] text-mid-gray tracking-widest font-bold uppercase"
                        style={{ fontFamily: "var(--font-orbitron)" }}
                      >
                        ACCELERATION 0-100
                      </span>
                      <span
                        className="text-xl font-extrabold text-near-black"
                        style={{ fontFamily: "var(--font-orbitron)" }}
                      >
                        2.8 SEC
                      </span>
                      <div className="w-12 h-[2px] bg-pagani-red mt-1" />
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Pulsing Scroll Indicator for Phase 1 (Hero) */}
      <AnimatePresence>
        {showScrollHint && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center space-y-2 pointer-events-none"
          >
            {/* Pulsing red line */}
            <div className="w-[1.5px] h-10 bg-border-gray overflow-hidden relative">
              <motion.div
                className="absolute top-0 left-0 w-full h-1/2 bg-pagani-red"
                animate={{
                  y: ["0%", "200%"],
                }}
                transition={{
                  duration: 1.8,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            </div>
            <span
              className="text-[9px] font-black tracking-[0.3em] text-pagani-red uppercase"
              style={{ fontFamily: "var(--font-orbitron)" }}
            >
              SCROLL TO EXPLORE
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
