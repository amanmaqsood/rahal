"use client";

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import FadeIn from "@/components/ui/fade-in";
import { getFeaturedProducts } from "@/lib/rahal-data";

const SpectacularMakeup: React.FC = () => {
  // Get real featured products from data
  const featuredProducts = getFeaturedProducts().slice(0, 4);

  return (
    <section className="bg-white overflow-hidden">
      <div className="flex flex-col md:flex-row items-stretch min-h-[700px]">

        {/* LEFT SIDE: Portrait Model Image */}
        <div className="w-full md:w-1/2 relative min-h-[500px] md:min-h-auto bg-[#f0f0f0]">
          <FadeIn className="w-full h-full" delay={0.2} direction="none">
            <Image
              src="https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=1600&q=80"
              alt="Luxury beauty products showcase"
              fill
              className="object-cover object-center hover:scale-105 transition-transform duration-[1.5s] ease-out"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </FadeIn>
        </div>

        {/* RIGHT SIDE: Content & Product Slider */}
        <div className="w-full md:w-1/2 flex flex-col justify-center bg-white p-8 md:p-12 lg:p-16">

          <div className="mb-12 text-center md:text-left">
            <FadeIn direction="up" delay={0.3}>
              <span className="block font-functional text-[10px] text-[#c4a470] mb-4 uppercase tracking-[0.2em]">
                منتجات مميزة • Featured Products
              </span>
            </FadeIn>
            <FadeIn direction="up" delay={0.4}>
              <h2 className="text-[32px] md:text-[48px] font-display font-light leading-[1.1] mb-6 text-black">
                Best Sellers
              </h2>
            </FadeIn>
            <FadeIn direction="up" delay={0.5}>
              <p className="text-[14px] text-[#33383C] leading-[1.6] max-w-[400px] mb-8 font-light mx-auto md:mx-0">
                Discover our most loved products, carefully crafted with premium ingredients for exceptional results.
              </p>
            </FadeIn>
            <FadeIn direction="up" delay={0.6}>
              <Link
                href="/collections/fragrance"
                className="cta-underline font-functional text-[12px] tracking-widest uppercase hover:opacity-70 transition-opacity text-black pb-1 border-b border-black"
              >
                View All Products
              </Link>
            </FadeIn>
          </div>

          {/* Product Carousel */}
          <FadeIn direction="up" delay={0.7} fullWidth>
            <div className="relative w-full">
              <Carousel
                opts={{ align: "start", loop: true }}
                className="w-full"
              >
                <CarouselContent className="-ml-4">
                  {featuredProducts.map((product) => (
                    <CarouselItem key={product.id} className="pl-4 basis-1/2">
                      <Link href={`/products/${product.slug}`} className="group cursor-pointer flex flex-col items-center text-center block">
                        <div className="bg-[#f9f9f9] w-full aspect-square relative mb-4 flex items-center justify-center p-4 overflow-hidden rounded-sm">
                          <Image
                            src={product.images[0]}
                            alt={product.name}
                            fill
                            className="object-cover transition-transform duration-500 group-hover:scale-110"
                          />
                        </div>
                        <h3 className="font-display text-[14px] text-black leading-tight mb-1 group-hover:text-[#c4a470] transition-colors">
                          {product.name}
                        </h3>
                        <p className="text-[11px] text-[#737373]">
                          {product.nameAr}
                        </p>
                      </Link>
                    </CarouselItem>
                  ))}
                </CarouselContent>

                {/* Navigation Arrows */}
                <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 flex gap-3">
                  <CarouselPrevious className="static translate-y-0 h-9 w-9 rounded-full border border-[#e5e5e5] hover:bg-black hover:text-white transition-colors" />
                  <CarouselNext className="static translate-y-0 h-9 w-9 rounded-full border border-[#e5e5e5] hover:bg-black hover:text-white transition-colors" />
                </div>
              </Carousel>
            </div>
          </FadeIn>

        </div>
      </div>
    </section>
  );
};

export default SpectacularMakeup;