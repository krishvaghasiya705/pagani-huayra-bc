"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { huayraData } from "@/data/carData";

export default function SpecsGrid() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  
  // Set trigger once to keep layout stable after rendering
  const isInView = useInView(containerRef, { once: true, margin: "-10%" });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30, filter: "blur(4px)" },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: {
        duration: 0.7,
        ease: [0.16, 1, 0.3, 1] as const,
      },
    },
  };

  return (
    <section
      id="specs"
      className="relative bg-white py-24 md:py-32 px-6 md:px-12 z-20 border-b border-border-gray"
    >
      <div className="max-w-7xl mx-auto">
        {/* Telemetry Header */}
        <div className="flex flex-col space-y-3 mb-16 md:mb-20 text-left">
          {/* Decorative lines */}
          <div className="flex items-center space-x-2">
            <div className="w-8 h-[1px] bg-pagani-red" />
            <span
              className="text-pagani-red text-xs font-bold tracking-[0.2em]"
              style={{ fontFamily: "var(--font-orbitron)" }}
            >
              TECHNICAL DATA
            </span>
          </div>
          
          <h2
            className="text-3xl md:text-5xl font-black text-near-black tracking-tight"
            style={{ fontFamily: "var(--font-orbitron)" }}
          >
            PERFORMANCE <span className="text-pagani-red">SPECIFICATIONS</span>
          </h2>
        </div>

        {/* 8-Card Telemetry Grid */}
        <motion.div
          ref={containerRef}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6"
        >
          {huayraData.specs.map((spec, index) => (
            <motion.div
              key={`${spec.label}-${index}`}
              variants={cardVariants}
              className="group relative bg-white border border-border-gray px-6 py-8 flex flex-col justify-between h-40 md:h-44 transition-all duration-500 hover:border-pagani-red cursor-default overflow-hidden"
            >
              {/* Top Details (Label) */}
              <span
                className="text-mid-gray text-xs md:text-sm font-bold tracking-widest uppercase transition-colors duration-300 group-hover:text-near-black"
                style={{ fontFamily: "var(--font-rajdhani)" }}
              >
                {spec.label}
              </span>

              {/* Bottom Details (Value + Unit) */}
              <div className="flex flex-baseline items-baseline space-x-1.5 mt-auto">
                <span
                  className="text-3xl md:text-4xl font-extrabold text-near-black transition-colors duration-300 group-hover:text-pagani-red"
                  style={{ fontFamily: "var(--font-orbitron)" }}
                >
                  {spec.value}
                </span>
                <span
                  className="text-pagani-red text-xs font-bold tracking-widest uppercase group-hover:text-near-black transition-colors duration-300"
                  style={{ fontFamily: "var(--font-orbitron)" }}
                >
                  {spec.unit}
                </span>
              </div>

              {/* Red border expanding decoration (Bottom line) */}
              <div className="absolute bottom-0 left-0 w-0 h-[2.5px] bg-pagani-red transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:w-full" />
              
              {/* Little corner bracket accent in bottom-right */}
              <div className="absolute bottom-2 right-2 w-1.5 h-1.5 border-r border-b border-border-gray transition-colors duration-300 group-hover:border-pagani-red" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
