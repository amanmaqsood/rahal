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

const RahalServices = () => {
  const services = [
    {
      title: "Private Label Manufacturing",
      titleAr: "تصنيع للغير",
      description: "Custom formulation and packaging for your brand",
      image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=800&q=80",
      href: "#",
    },
    {
      title: "Wholesale Orders",
      titleAr: "طلبات الجملة",
      description: "Bulk orders for businesses and retailers",
      image: "https://images.unsplash.com/photo-1607006344380-b6775a0824a7?w=800&q=80",
      href: "#",
    },
    {
      title: "Heritage Products",
      titleAr: "منتجات تراثية",
      description: "Authentic Moroccan beauty traditions",
      image: "https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=800&q=80",
      href: "/collections/heritage-beauty",
    },
    {
      title: "Gift Sets",
      titleAr: "مجموعات الهدايا",
      description: "Curated gift collections for every occasion",
      image: "https://images.unsplash.com/photo-1549488344-1f9b8d2bd1f3?w=800&q=80",
      href: "#",
    },
    {
      title: "Fast Delivery",
      titleAr: "توصيل سريع",
      description: "Shipping across Saudi Arabia",
      image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&q=80",
      href: "#",
    }
  ];

  return (
    <section className="relative w-full overflow-hidden bg-white py-[80px] md:py-[120px]">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">

          <div className="w-full lg:w-1/3 text-center lg:text-left">
            <FadeIn direction="up">
              <span className="block font-functional text-[10px] text-[#c4a470] mb-4 uppercase tracking-[0.2em]">
                خدماتنا • Our Services
              </span>
            </FadeIn>
            <FadeIn direction="up" delay={0.1}>
              <h2 className="font-display text-[32px] md:text-[40px] leading-[1.2] font-light mb-6 text-black tracking-[0.05em]">
                Rahal Factory <br className="hidden lg:block" /> Services
              </h2>
            </FadeIn>
            <FadeIn direction="up" delay={0.2}>
              <p className="font-body text-[14px] md:text-[15px] text-[#737373] leading-[1.8] max-w-[400px] mx-auto lg:mx-0 mb-8 font-light">
                From private label manufacturing to wholesale orders, we offer comprehensive services to meet all your beauty product needs.
              </p>
            </FadeIn>
            <FadeIn direction="up" delay={0.3}>
              <a
                href="https://wa.me/966539999510"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block text-[11px] font-bold tracking-[0.2em] uppercase border-b border-black pb-1 hover:opacity-60 transition-opacity"
              >
                Contact Us for Services
              </a>
            </FadeIn>
          </div>

          <div className="w-full lg:w-2/3">
            <FadeIn direction="left" delay={0.4} fullWidth>
              <Carousel opts={{ align: "start", loop: false }} className="w-full">
                <CarouselContent className="-ml-4">
                  {services.map((service, index) => (
                    <CarouselItem key={index} className="pl-4 basis-[80%] md:basis-[45%] lg:basis-[40%]">
                      <Link href={service.href} className="group cursor-pointer block">
                        <div className="relative aspect-[4/5] overflow-hidden bg-[#F8F8F8] mb-6 rounded-sm">
                          <Image
                            src={service.image}
                            alt={service.title}
                            fill
                            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                            sizes="(max-width: 768px) 280px, 380px"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        </div>
                        <div className="text-center">
                          <h3 className="font-display text-[18px] tracking-[0.02em] font-light text-black group-hover:text-[#c4a470] transition-colors mb-1">
                            {service.title}
                          </h3>
                          <p className="text-[12px] text-[#737373]">
                            {service.titleAr}
                          </p>
                        </div>
                      </Link>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <div className="hidden lg:flex absolute -top-16 right-0 gap-2">
                  <CarouselPrevious className="static translate-y-0 h-9 w-9 border border-[#e5e5e5] rounded-full hover:bg-black hover:text-white transition-colors" />
                  <CarouselNext className="static translate-y-0 h-9 w-9 border border-[#e5e5e5] rounded-full hover:bg-black hover:text-white transition-colors" />
                </div>
              </Carousel>
            </FadeIn>
          </div>

        </div>
      </div>
    </section>
  );
};

export default RahalServices;