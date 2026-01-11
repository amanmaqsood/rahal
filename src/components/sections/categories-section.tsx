"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { CATEGORIES } from "@/lib/rahal-data";
import { ArrowRight } from "lucide-react";

const CategoriesSection = () => {
    return (
        <section className="py-20 md:py-28 bg-[#faf9f7]">
            <div className="container max-w-[1440px] mx-auto px-6">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <span className="font-functional text-[10px] md:text-[12px] text-[#c4a470] uppercase tracking-[0.3em] mb-4 block">
                        Explore Our World
                    </span>
                    <h2 className="font-display text-[32px] md:text-[42px] font-light tracking-[0.02em] text-black mb-4">
                        Shop by Category
                    </h2>
                    <p className="text-[14px] md:text-[16px] text-gray-600 max-w-[600px] mx-auto font-light">
                        تسوق حسب الفئة • Discover our premium collections crafted with care
                    </p>
                </motion.div>

                {/* Categories Grid - Bento Style */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
                    {CATEGORIES.map((category, index) => {
                        // Custom sizing for balanced grid layout:
                        // Row 1: Hair Care (1 col) + Heritage Beauty (1 col) + Body Care (2 cols) = 4 cols
                        // Row 2: Skin Treatments + Scrubs + Lip Care + Fragrance = 4 cols
                        // Making Body Care and Fragrance span 2 columns for visual interest
                        const isLarge = index === 1 || index === 5; // Body Care and Fragrance Collection

                        // Reorder: Move Heritage Beauty (index 6) to position after Hair Care
                        // New order: Hair, Heritage, Body, Skin, Scrubs, Lip, Fragrance
                        const reorderedCategories = [
                            CATEGORIES[0], // Hair Care
                            CATEGORIES[6], // Heritage Beauty
                            CATEGORIES[1], // Body Care
                            CATEGORIES[2], // Skin Treatments
                            CATEGORIES[3], // Scrubs & Cleansing
                            CATEGORIES[4], // Lip Care
                            CATEGORIES[5], // Fragrance
                        ];
                        const cat = reorderedCategories[index];
                        if (!cat) return null;

                        // Only Body Care (index 2) spans 2 cols to fill row 1
                        // Row 2 has 4 items: Skin, Scrubs, Lip, Fragrance (all 1 col each)
                        const shouldSpan2 = index === 2;

                        return (
                            <motion.div
                                key={cat.id}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                viewport={{ once: true }}
                                className={`${shouldSpan2 ? "md:col-span-2" : ""}`}
                            >
                                <Link href={`/collections/${cat.slug}`} className="block group">
                                    <div
                                        className={`relative overflow-hidden bg-white rounded-sm ${shouldSpan2 ? "aspect-[2/1]" : "aspect-square"
                                            }`}
                                    >
                                        {/* Background Image */}
                                        <Image
                                            src={cat.image}
                                            alt={cat.name}
                                            fill
                                            className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                                            sizes={shouldSpan2 ? "(max-width: 768px) 100vw, 50vw" : "(max-width: 768px) 50vw, 25vw"}
                                        />

                                        {/* Gradient Overlay */}
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent transition-opacity duration-500" />

                                        {/* Content */}
                                        <div className="absolute inset-0 flex flex-col justify-end p-4 md:p-6">
                                            <div className="transform transition-transform duration-500 group-hover:translate-y-[-8px]">
                                                {/* Arabic Name */}
                                                <span className="block text-white/80 text-[11px] md:text-[12px] font-light mb-1 tracking-wide">
                                                    {cat.nameAr}
                                                </span>

                                                {/* English Name */}
                                                <h3 className="text-white text-[16px] md:text-[20px] font-medium tracking-wide mb-2">
                                                    {cat.name}
                                                </h3>

                                                {/* Explore Link - Appears on Hover */}
                                                <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                                    <span className="text-[11px] text-white/90 uppercase tracking-[0.15em] font-medium">
                                                        Explore
                                                    </span>
                                                    <ArrowRight className="w-4 h-4 text-white/90" strokeWidth={1.5} />
                                                </div>
                                            </div>
                                        </div>

                                        {/* Decorative Border on Hover */}
                                        <div className="absolute inset-0 border border-white/0 group-hover:border-white/30 transition-all duration-500 rounded-sm pointer-events-none" />
                                    </div>
                                </Link>
                            </motion.div>
                        );
                    })}
                </div>

                {/* View All Button */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    viewport={{ once: true }}
                    className="flex justify-center mt-12"
                >
                    <Link
                        href="/collections"
                        className="inline-flex items-center gap-3 border border-black text-black px-8 py-4 text-[11px] font-bold uppercase tracking-[0.2em] transition-all duration-300 hover:bg-black hover:text-white group"
                    >
                        View All Categories
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" strokeWidth={1.5} />
                    </Link>
                </motion.div>
            </div>
        </section>
    );
};

export default CategoriesSection;
