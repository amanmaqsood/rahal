"use client";

import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { GiftsSelection } from './gifts-selection'; // Ensure this is a named import

export default function HeroVideoSection() {
  const targetRef = React.useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ['start start', 'end start'], // Track scroll from the top to the bottom of the section
  });

  // --- ANIMATION MAPPINGS ---

  // Animate the width of the video pane from 100% down to 50%
  // This animation happens between 5% and 30% of the total scroll distance.
  const videoPaneWidth = useTransform(scrollYProgress, [0.05, 0.3], ['100%', '50%']);

  // Fade out the main hero text as scrolling begins.
  const heroTextOpacity = useTransform(scrollYProgress, [0, 0.05], [1, 0]);

  // Cross-fade between the horizontal and vertical videos as the pane shrinks.
  const horizontalVideoOpacity = useTransform(scrollYProgress, [0.18, 0.23], [1, 0]);
  const verticalVideoOpacity = useTransform(scrollYProgress, [0.18, 0.23], [0, 1]);

  // Fade in the right-side content pane as it is revealed.
  const contentPaneOpacity = useTransform(scrollYProgress, [0.25, 0.3], [0, 1]);

  return (
    // A tall container (250vh) provides the scroll distance needed for the animation.
    <section ref={targetRef} className="relative h-[250vh] bg-white">
      <div className="sticky top-0 h-screen flex items-start justify-start overflow-hidden">

        {/* --- RIGHT PANE (CONTENT) --- */}
        {/* This pane is positioned on the right, underneath the video (z-10). */}
        <motion.div
          className="absolute right-0 w-[50%] h-screen overflow-y-auto z-10 no-scrollbar"
          style={{ opacity: contentPaneOpacity } as any}
        >
          <div className="pt-24 pb-12">
            <GiftsSelection />
          </div>
        </motion.div>

        {/* --- LEFT PANE (VIDEO) --- */}
        {/* This pane is on top (z-20) and shrinks to reveal the content pane. */}
        <motion.div
          className="relative h-full z-20"
          style={{ width: videoPaneWidth } as any}
        >
          <motion.video
            autoPlay loop muted playsInline
            className="absolute w-full h-full object-cover"
            style={{ opacity: horizontalVideoOpacity } as any}
          >
            <source src="/videos/dior-hero-horizontal.mp4" type="video/mp4" />
          </motion.video>
          <motion.video
            autoPlay loop muted playsInline
            className="absolute w-full h-full object-cover"
            style={{ opacity: verticalVideoOpacity } as any}
          >
            <source src="/videos/dior-hero-vertical.mp4" type="video/mp4" />
          </motion.video>
        </motion.div>

        {/* --- HERO TEXT (OVERLAY) --- */}
        {/* Sits on the very top (z-30) and fades out first. */}
        <motion.div
          className="absolute inset-0 z-30 flex flex-col items-center justify-center text-center px-6 pointer-events-none"
          style={{ opacity: heroTextOpacity } as any}
        >
          <div className="absolute inset-0 bg-black/30"></div>
          <div className="relative">
            <span className="font-functional text-[10px] md:text-[12px] text-white/90 mb-4 tracking-[0.3em] block drop-shadow-md">
              مصنع رحال الدولية • RAHAL FACTORY
            </span>
            <h1 className="text-white text-[42px] md:text-[64px] font-display font-light tracking-[0.05em] leading-[1.1] mb-6 drop-shadow-lg">
              Premium Beauty <br className="hidden md:block" /> & Fragrances
            </h1>
            <p className="text-white/90 text-[14px] md:text-[16px] max-w-[500px] font-light drop-shadow-md mx-auto">
              Discover our luxurious collection of body care, hair care, and traditional beauty products
            </p>
          </div>
        </motion.div>

      </div>
    </section>
  );
}