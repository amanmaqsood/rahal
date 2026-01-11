"use client";

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import FadeIn from "@/components/ui/fade-in";

const AdventCalendar = () => {
  return (
    <section className="relative w-full h-[60vh] md:h-[80vh] min-h-[500px] overflow-hidden flex items-center justify-center bg-black">

      {/* 1. Cinematic Background Video */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover opacity-90"
          poster="https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=1600&q=80"
        >
          <source
            src="https://cdn.coverr.co/videos/coverr-gold-glitter-falling-down-5666/1080p.mp4"
            type="video/mp4"
          />
          {/* Fallback Image if video fails */}
          <Image
            src="https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=1600&q=80"
            alt="Luxury golden texture background"
            fill
            className="object-cover object-center"
          />
        </video>

        {/* Cinematic Overlay (Gradient) to make text readable */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/20" />
      </div>

      {/* 2. Floating Text Content */}
      <div className="relative z-10 container mx-auto px-6 flex flex-col items-center text-center text-white">

        <FadeIn direction="up" delay={0.2}>
          <span className="font-functional text-[10px] md:text-[12px] font-bold uppercase tracking-[0.25em] mb-6 block text-white/90">
            مصنع رحال الدولية • Est. 1999
          </span>
        </FadeIn>

        <FadeIn direction="up" delay={0.4}>
          <h2 className="font-display text-[32px] md:text-[52px] font-light leading-[1.1] tracking-[0.02em] max-w-[700px] mb-8 drop-shadow-md">
            Crafting Beauty <br /> Since 1999
          </h2>
        </FadeIn>

        <FadeIn direction="up" delay={0.5}>
          <p className="text-white/80 text-[14px] md:text-[16px] max-w-[500px] font-light mb-8">
            Premium fragrances, body care, and traditional Moroccan beauty rituals crafted with expertise in Riyadh, Saudi Arabia.
          </p>
        </FadeIn>

        <FadeIn direction="up" delay={0.6}>
          <Link
            href="/collections/fragrance"
            className="inline-block border border-white text-white px-10 py-4 text-[11px] font-bold uppercase tracking-[0.2em] transition-all duration-300 hover:bg-white hover:text-black"
          >
            Explore Our Collections
          </Link>
        </FadeIn>

      </div>
    </section>
  );
};

export default AdventCalendar;