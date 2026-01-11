"use client";

import React from 'react';
import Link from 'next/link';
import FadeIn from "@/components/ui/fade-in";

const LaCollectionPrivee = () => {
  return (
    <section className="relative w-full h-[70vh] min-h-[600px] overflow-hidden flex items-center justify-center bg-black">

      {/* Background Video */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover opacity-80"
          src="/videos/dior-hero-horizontal.mp4"
        />
        <div className="absolute inset-0 bg-black/30" />
      </div>

      {/* Centered Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl text-white">
        <FadeIn direction="up" delay={0.2}>
          <span className="block font-functional text-[11px] md:text-[13px] tracking-[0.3em] mb-6 uppercase text-white/90">
            العطور ومنتجات التعطير
          </span>
        </FadeIn>
        <FadeIn direction="up" delay={0.4}>
          <h2 className="font-display text-[36px] md:text-[56px] font-light tracking-[0.05em] leading-[1.1] mb-4 drop-shadow-lg">
            Fragrance Collection
          </h2>
        </FadeIn>
        <FadeIn direction="up" delay={0.5}>
          <p className="text-white/80 text-[14px] md:text-[16px] max-w-[500px] mx-auto font-light mb-8">
            Exquisite perfumes for body, hair, home and clothes. Discover our signature scents crafted with oriental mastery.
          </p>
        </FadeIn>
        <FadeIn direction="up" delay={0.6}>
          <Link
            href="/collections/fragrance"
            className="group relative inline-flex items-center gap-2 px-8 py-3 bg-white text-black text-[11px] font-bold uppercase tracking-[0.2em] transition-all hover:bg-[#c4a470] hover:text-white"
          >
            Explore Fragrances
          </Link>
        </FadeIn>
      </div>
    </section>
  );
};

export default LaCollectionPrivee;