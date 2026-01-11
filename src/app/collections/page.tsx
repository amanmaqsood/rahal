"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Header from "@/components/sections/header";
import FloatingWhatsApp from "@/components/ui/floating-whatsapp";
import { CATEGORIES, getProductsByCategory } from "@/lib/rahal-data";

export default function CollectionsPage() {
    return (
        <main className="min-h-screen bg-white">
            <Header />

            {/* Hero Banner */}
            <section className="relative h-[40vh] md:h-[50vh] min-h-[300px] bg-[#1a1a1a] overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-black/40" />
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <span className="text-white/70 text-[12px] md:text-[14px] font-light mb-2 block tracking-[0.2em] uppercase">
                            تصفح جميع الفئات
                        </span>
                        <h1 className="text-white text-[36px] md:text-[52px] font-display font-light tracking-[0.02em] mb-4">
                            All Collections
                        </h1>
                        <p className="text-white/70 text-[14px] md:text-[16px] max-w-[500px] font-light">
                            Explore our complete range of premium beauty products
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Categories Grid */}
            <section className="py-16 md:py-24">
                <div className="container max-w-[1440px] mx-auto px-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                        {CATEGORIES.map((category, index) => {
                            const productCount = getProductsByCategory(category.id).length;

                            return (
                                <motion.div
                                    key={category.id}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.5, delay: index * 0.1 }}
                                    viewport={{ once: true }}
                                >
                                    <Link href={`/collections/${category.slug}`} className="group block">
                                        <div className="relative aspect-[4/3] overflow-hidden rounded-sm bg-[#f5f5f5]">
                                            {/* Background Image */}
                                            <Image
                                                src={category.image}
                                                alt={category.name}
                                                fill
                                                className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                                                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                            />

                                            {/* Gradient Overlay */}
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />

                                            {/* Product Count Badge */}
                                            <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
                                                <span className="text-[11px] font-medium text-black">
                                                    {productCount} {productCount === 1 ? 'product' : 'products'}
                                                </span>
                                            </div>

                                            {/* Content */}
                                            <div className="absolute inset-0 flex flex-col justify-end p-6">
                                                <div className="transform transition-transform duration-500 group-hover:translate-y-[-8px]">
                                                    {/* Arabic Name */}
                                                    <span className="block text-white/80 text-[12px] font-light mb-1 tracking-wide">
                                                        {category.nameAr}
                                                    </span>

                                                    {/* English Name */}
                                                    <h2 className="text-white text-[22px] md:text-[26px] font-display font-light tracking-wide mb-2">
                                                        {category.name}
                                                    </h2>

                                                    {/* Description */}
                                                    <p className="text-white/70 text-[13px] font-light mb-4 line-clamp-2">
                                                        {category.description}
                                                    </p>

                                                    {/* Explore Link */}
                                                    <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                                        <span className="text-[11px] text-white uppercase tracking-[0.15em] font-medium">
                                                            Shop Now
                                                        </span>
                                                        <ArrowRight className="w-4 h-4 text-white" strokeWidth={1.5} />
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </Link>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Contact CTA Section */}
            <section className="py-16 md:py-24 bg-[#faf9f7]">
                <div className="container max-w-[1440px] mx-auto px-6 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                    >
                        <span className="text-[#c4a470] text-[11px] font-bold uppercase tracking-[0.2em] mb-4 block">
                            تواصل معنا
                        </span>
                        <h2 className="font-display text-[28px] md:text-[36px] font-light text-black mb-4">
                            Need Help Choosing?
                        </h2>
                        <p className="text-gray-600 text-[14px] md:text-[16px] max-w-[500px] mx-auto mb-8 font-light">
                            Our team is here to help you find the perfect products for your needs. Contact us via WhatsApp for personalized recommendations.
                        </p>
                        <a
                            href="https://wa.me/966539999510"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-3 bg-[#25D366] hover:bg-[#22c55e] text-white px-8 py-4 text-[12px] font-bold uppercase tracking-[0.15em] transition-all duration-300 rounded-sm"
                        >
                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                            </svg>
                            Chat on WhatsApp
                        </a>
                    </motion.div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-white border-t border-gray-200 py-12">
                <div className="container max-w-[1440px] mx-auto px-6 text-center">
                    <Link href="/" className="inline-block mb-4">
                        <span className="text-[28px] tracking-[0.2em] font-light text-black">RAHAL</span>
                        <span className="text-[14px] text-gray-500 ml-3 font-light">رحـــال</span>
                    </Link>
                    <p className="text-[11px] text-gray-500">
                        © 2025 Rahal Factory. All rights reserved. | مصنع رحال الدولية
                    </p>
                </div>
            </footer>

            <FloatingWhatsApp />
        </main>
    );
}
