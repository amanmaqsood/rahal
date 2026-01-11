"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { CATEGORIES, getProductsByCategory, type Product } from "@/lib/rahal-data";

// Get first 4 categories for tabs
const tabCategories = CATEGORIES.slice(0, 4);

export const GiftsSelection: React.FC = () => {
  const [activeTab, setActiveTab] = useState(tabCategories[0].id);
  const products = getProductsByCategory(activeTab);

  return (
    <div className="w-full">
      <h2 className="font-display text-[28px] md:text-[32px] font-light text-center tracking-[0.05em] mb-4 text-black">
        Shop by Category
      </h2>
      <p className="text-center text-[13px] text-gray-500 mb-10">
        تسوق حسب الفئة
      </p>

      {/* Category Tabs */}
      <div className="flex justify-center items-center mb-12 border-b border-[#e5e5e5] w-fit mx-auto overflow-x-auto no-scrollbar">
        {tabCategories.map((category) => (
          <button
            key={category.id}
            onClick={() => setActiveTab(category.id)}
            className={`px-4 md:px-6 py-3 text-[10px] md:text-[11px] font-bold uppercase tracking-[0.1em] transition-colors duration-300 relative whitespace-nowrap ${activeTab === category.id ? 'text-black' : 'text-gray-500'
              }`}
          >
            {category.name}
            {activeTab === category.id && <span className="absolute bottom-[-1px] left-0 w-full h-[1px] bg-black" />}
          </button>
        ))}
      </div>

      {/* Products Carousel */}
      <div className="relative px-6 md:px-12">
        <Carousel opts={{ align: "start" }} className="w-full">
          <CarouselContent className="-ml-4">
            {products.slice(0, 6).map((product) => (
              <CarouselItem key={product.id} className="pl-4 basis-full sm:basis-1/2">
                <Link href={`/products/${product.slug}`} className="group cursor-pointer flex flex-col items-center block">
                  <div className="relative w-full aspect-[4/5] bg-[#f8f8f8] mb-4 overflow-hidden rounded-sm">
                    <div className="relative w-full h-full transition-transform duration-700 ease-out group-hover:scale-105">
                      <Image
                        src={product.images[0]}
                        alt={product.name}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, 50vw"
                      />
                    </div>
                    <div className="absolute inset-0 flex items-end justify-center pb-5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <span className="bg-white/90 backdrop-blur-sm px-4 py-2 text-[10px] uppercase tracking-widest font-bold shadow-sm">
                        View Product
                      </span>
                    </div>
                    {product.featured && (
                      <div className="absolute top-3 left-3 bg-[#c4a470] text-white px-2 py-1 text-[9px] font-bold uppercase tracking-[0.1em]">
                        Featured
                      </div>
                    )}
                  </div>
                  <div className="text-center px-2">
                    <h3 className="font-body text-[14px] text-black tracking-wide leading-snug mb-1 line-clamp-2 min-h-[40px] group-hover:text-[#c4a470] transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-[12px] text-gray-500">
                      {product.nameAr}
                    </p>
                  </div>
                </Link>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="absolute left-0 top-1/2 -translate-y-1/2 border-none shadow-none hover:bg-transparent hover:text-black/60 disabled:opacity-0" />
          <CarouselNext className="absolute right-0 top-1/2 -translate-y-1/2 border-none shadow-none hover:bg-transparent hover:text-black/60 disabled:opacity-0" />
        </Carousel>
      </div>

      {/* View All Button */}
      <div className="flex justify-center mt-12">
        <Link
          href={`/collections/${tabCategories.find(c => c.id === activeTab)?.slug || 'hair-care'}`}
          className="inline-block bg-[#c4a470] text-white px-8 py-3 text-[11px] font-bold uppercase tracking-[0.2em] transition-colors hover:bg-[#b09160]"
        >
          View All {tabCategories.find(c => c.id === activeTab)?.name}
        </Link>
      </div>
    </div>
  );
};