"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Filter, X } from "lucide-react";
import Header from "@/components/sections/header";
import FloatingWhatsApp, { WhatsAppIcon } from "@/components/ui/floating-whatsapp";
import {
    getCategoryBySlug,
    getProductsByCategory,
    CATEGORIES,
    FILTER_TAGS,
    getWhatsAppUrl,
    type Product,
} from "@/lib/rahal-data";

export default function CollectionPage() {
    const params = useParams();
    const slug = params.slug as string;
    const category = getCategoryBySlug(slug);
    const allProducts = category ? getProductsByCategory(category.id) : [];

    // Filter state
    const [selectedTags, setSelectedTags] = useState<string[]>([]);
    const [showFilters, setShowFilters] = useState(false);

    // Filter products based on selected tags
    const products = useMemo(() => {
        if (selectedTags.length === 0) return allProducts;
        return allProducts.filter(product =>
            selectedTags.some(tag => product.tags.includes(tag))
        );
    }, [allProducts, selectedTags]);

    // Toggle tag selection
    const toggleTag = (tagId: string) => {
        setSelectedTags(prev =>
            prev.includes(tagId)
                ? prev.filter(t => t !== tagId)
                : [...prev, tagId]
        );
    };

    // Clear all filters
    const clearFilters = () => {
        setSelectedTags([]);
    };

    // If category not found
    if (!category) {
        return (
            <main className="min-h-screen bg-white">
                <Header />
                <div className="pt-32 pb-20 text-center">
                    <h1 className="text-[32px] font-display font-light mb-4">Category Not Found</h1>
                    <p className="text-gray-600 mb-8">The category you're looking for doesn't exist.</p>
                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.15em] hover:opacity-70 transition-opacity"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        Back to Home
                    </Link>
                </div>
            </main>
        );
    }

    return (
        <main className="min-h-screen bg-white">
            <Header />

            {/* Hero Banner */}
            <section className="relative h-[40vh] md:h-[50vh] min-h-[300px] overflow-hidden">
                <Image
                    src={category.image}
                    alt={category.name}
                    fill
                    className="object-cover"
                    priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-black/10" />

                <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <span className="text-white/80 text-[12px] md:text-[14px] font-light mb-2 block tracking-wide">
                            {category.nameAr}
                        </span>
                        <h1 className="text-white text-[36px] md:text-[52px] font-display font-light tracking-[0.02em] mb-4">
                            {category.name}
                        </h1>
                        <p className="text-white/80 text-[14px] md:text-[16px] max-w-[500px] font-light">
                            {category.description}
                        </p>
                    </motion.div>
                </div>

                {/* Back Button */}
                <Link
                    href="/"
                    className="absolute top-24 left-6 md:left-12 flex items-center gap-2 text-white/90 hover:text-white transition-colors"
                >
                    <ArrowLeft className="w-4 h-4" />
                    <span className="text-[11px] font-bold uppercase tracking-[0.15em]">Back</span>
                </Link>
            </section>

            {/* Category Navigation Pills */}
            <section className="bg-[#faf9f7] py-6 border-b border-gray-200">
                <div className="container max-w-[1440px] mx-auto px-6">
                    <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2">
                        {CATEGORIES.map((cat) => (
                            <Link
                                key={cat.id}
                                href={`/collections/${cat.slug}`}
                                className={`flex-shrink-0 px-5 py-2.5 rounded-full text-[11px] font-bold uppercase tracking-[0.1em] transition-all duration-300 ${cat.slug === slug
                                    ? "bg-black text-white"
                                    : "bg-white text-gray-700 hover:bg-gray-100 border border-gray-200"
                                    }`}
                            >
                                {cat.name}
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* Filter Section */}
            <section className="bg-white py-4 border-b border-gray-100">
                <div className="container max-w-[1440px] mx-auto px-6">
                    <div className="flex items-center justify-between">
                        {/* Filter Toggle Button */}
                        <button
                            onClick={() => setShowFilters(!showFilters)}
                            className={`flex items-center gap-2 px-4 py-2 rounded-full text-[11px] font-bold uppercase tracking-[0.1em] transition-all ${showFilters || selectedTags.length > 0
                                ? "bg-black text-white"
                                : "bg-[#f5f5f5] text-gray-700 hover:bg-gray-200"
                                }`}
                        >
                            <Filter className="w-4 h-4" />
                            Filters
                            {selectedTags.length > 0 && (
                                <span className="ml-1 bg-white text-black w-5 h-5 rounded-full flex items-center justify-center text-[10px]">
                                    {selectedTags.length}
                                </span>
                            )}
                        </button>

                        {/* Clear Filters */}
                        {selectedTags.length > 0 && (
                            <button
                                onClick={clearFilters}
                                className="flex items-center gap-1 text-[11px] text-gray-500 hover:text-black transition-colors"
                            >
                                <X className="w-3 h-3" />
                                Clear all
                            </button>
                        )}
                    </div>

                    {/* Filter Tags */}
                    <AnimatePresence>
                        {showFilters && (
                            <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.2 }}
                                className="overflow-hidden"
                            >
                                <div className="pt-4 flex flex-wrap gap-2">
                                    {FILTER_TAGS.map((tag) => (
                                        <button
                                            key={tag.id}
                                            onClick={() => toggleTag(tag.id)}
                                            className={`flex items-center gap-2 px-4 py-2 rounded-full text-[12px] transition-all ${selectedTags.includes(tag.id)
                                                ? "bg-[#c4a470] text-white"
                                                : "bg-[#f5f5f5] text-gray-700 hover:bg-gray-200"
                                                }`}
                                        >
                                            <span>{tag.icon}</span>
                                            <span>{tag.name}</span>
                                            <span className="text-[10px] opacity-70">({tag.nameAr})</span>
                                        </button>
                                    ))}
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </section>

            {/* Products Grid */}
            <section className="py-16 md:py-24">
                <div className="container max-w-[1440px] mx-auto px-6">
                    {/* Results Count */}
                    <div className="mb-10">
                        <p className="text-[13px] text-gray-500">
                            {products.length} {products.length === 1 ? "product" : "products"}
                            {selectedTags.length > 0 && ` (filtered)`} • {category.nameAr}
                        </p>
                    </div>

                    {/* Products Grid */}
                    {products.length > 0 ? (
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
                            {products.map((product, index) => (
                                <motion.div
                                    key={product.id}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.5, delay: index * 0.05 }}
                                    viewport={{ once: true }}
                                    layout
                                >
                                    <Link href={`/products/${product.slug}`} className="group block">
                                        {/* Product Image */}
                                        <div className="relative aspect-[3/4] bg-[#f5f5f5] mb-4 overflow-hidden rounded-sm">
                                            <Image
                                                src={product.images[0]}
                                                alt={product.name}
                                                fill
                                                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                                                sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
                                            />

                                            {/* Quick Actions Overlay */}
                                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />

                                            {/* WhatsApp Quick Button */}
                                            <a
                                                href={getWhatsAppUrl(
                                                    product.name,
                                                    typeof window !== "undefined" ? `${window.location.origin}/products/${product.slug}` : ""
                                                )}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                onClick={(e) => e.stopPropagation()}
                                                className="absolute bottom-4 right-4 w-10 h-10 bg-[#25D366] rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-110 shadow-lg"
                                            >
                                                <WhatsAppIcon className="w-5 h-5 text-white" />
                                            </a>

                                            {/* Featured Badge */}
                                            {product.featured && (
                                                <div className="absolute top-4 left-4 bg-[#c4a470] text-white px-3 py-1 text-[9px] font-bold uppercase tracking-[0.1em]">
                                                    Featured
                                                </div>
                                            )}

                                            {/* Tag Badges */}
                                            {product.tags.length > 0 && (
                                                <div className="absolute top-4 right-4 flex flex-col gap-1">
                                                    {product.tags.slice(0, 2).map(tagId => {
                                                        const tag = FILTER_TAGS.find(t => t.id === tagId);
                                                        return tag ? (
                                                            <span key={tagId} className="bg-white/90 backdrop-blur-sm px-2 py-0.5 text-[9px] rounded-full">
                                                                {tag.icon}
                                                            </span>
                                                        ) : null;
                                                    })}
                                                </div>
                                            )}
                                        </div>

                                        {/* Product Info */}
                                        <div className="text-center">
                                            <h3 className="text-[13px] md:text-[14px] font-medium text-black mb-1 line-clamp-2 min-h-[40px] transition-colors group-hover:text-[#c4a470]">
                                                {product.name}
                                            </h3>
                                            <p className="text-[12px] text-gray-500 font-light">
                                                {product.nameAr}
                                            </p>
                                            <p className="text-[11px] text-[#c4a470] font-medium mt-2 uppercase tracking-[0.1em]">
                                                Contact for Price
                                            </p>
                                        </div>
                                    </Link>
                                </motion.div>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-16">
                            <p className="text-gray-500 text-[16px] mb-4">
                                No products match your filters.
                            </p>
                            <button
                                onClick={clearFilters}
                                className="inline-flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.15em] text-[#c4a470] hover:opacity-70 transition-opacity"
                            >
                                Clear Filters
                            </button>
                        </div>
                    )}
                </div>
            </section>

            {/* Simple Footer */}
            <footer className="bg-[#faf9f7] border-t border-gray-200 py-12">
                <div className="container max-w-[1440px] mx-auto px-6 text-center">
                    <Link href="/" className="inline-block mb-4">
                        <span className="text-[24px] tracking-[0.2em] font-light text-black">RAHAL</span>
                        <span className="text-[12px] text-gray-500 ml-2">رحـــال</span>
                    </Link>
                    <p className="text-[11px] text-gray-500">
                        © 2025 Rahal Factory. All rights reserved.
                    </p>
                </div>
            </footer>

            <FloatingWhatsApp />
        </main>
    );
}
