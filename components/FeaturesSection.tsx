"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { huayraData } from "@/data/carData";

export default function FeaturesSection() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  
  // Set trigger once to keep layout stable after rendering
  const isInView = useInView(containerRef, { once: true, margin: "-10%" });

  return (
    <section
      id="features"
      className="relative bg-white py-24 md:py-32 px-6 md:px-12 z-20 border-b border-border-gray"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col space-y-3 mb-16 md:mb-20 text-left">
          {/* Decorative lines */}
          <div className="flex items-center space-x-2">
            <div className="w-8 h-[1px] bg-pagani-red" />
            <span
              className="text-pagani-red text-xs font-bold tracking-[0.2em]"
              style={{ fontFamily: "var(--font-orbitron)" }}
            >
              ENGINEERING EXCELLENCE
            </span>
          </div>

          <h2
            className="text-3xl md:text-5xl font-black text-near-black tracking-tight"
            style={{ fontFamily: "var(--font-orbitron)" }}
          >
            DEFINING <span className="text-pagani-red">FEATURES</span>
          </h2>
        </div>

        {/* 2-Column Grid */}
        <div
          ref={containerRef}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8"
        >
          {huayraData.features.map((feature, index) => {
            // Alternating sliding direction: even index from left, odd index from right
            const isLeft = index % 2 === 0;

            const cardVariants = {
              hidden: { 
                opacity: 0, 
                x: isLeft ? -80 : 80, 
                filter: "blur(6px)" 
              },
              visible: {
                opacity: 1,
                x: 0,
                filter: "blur(0px)",
                transition: {
                  duration: 0.9,
                  delay: index * 0.1,
                  ease: [0.16, 1, 0.3, 1] as const, // Custom Awwwards-grade easing
                },
              },
            };

            return (
              <motion.div
                key={feature.number}
                variants={cardVariants}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
                className="group bg-white border border-border-gray border-l-[3px] border-l-pagani-red p-8 md:p-10 flex flex-col justify-between min-h-60 transition-all duration-500 hover:bg-[#FFF5F5] hover:border-border-gray hover:border-l-pagani-red cursor-default"
              >
                {/* Number & Headline */}
                <div className="flex flex-col space-y-4">
                  <div className="flex items-center justify-between">
                    {/* Index Number */}
                    <span
                      className="text-pagani-red font-black text-base md:text-lg tracking-widest"
                      style={{ fontFamily: "var(--font-orbitron)" }}
                    >
                      {feature.number}
                    </span>
                    {/* Decorative Corner Bracket */}
                    <div className="w-2 h-2 border-t border-r border-border-gray group-hover:border-pagani-red transition-colors duration-300" />
                  </div>

                  <h3
                    className="text-xl md:text-2xl font-bold text-near-black tracking-wide group-hover:text-pagani-red transition-colors duration-300"
                    style={{ fontFamily: "var(--font-orbitron)" }}
                  >
                    {feature.title}
                  </h3>
                </div>

                {/* Description Text */}
                <p
                  className="text-mid-gray text-sm md:text-base leading-relaxed tracking-wider mt-6 group-hover:text-near-black transition-colors duration-300"
                  style={{ fontFamily: "var(--font-rajdhani)" }}
                >
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
