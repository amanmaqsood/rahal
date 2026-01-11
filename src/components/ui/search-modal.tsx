"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { Search, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { PRODUCTS, CATEGORIES, type Product } from "@/lib/rahal-data";

interface SearchModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function SearchModal({ isOpen, onClose }: SearchModalProps) {
    const [query, setQuery] = useState("");
    const [results, setResults] = useState<Product[]>([]);
    const inputRef = useRef<HTMLInputElement>(null);

    // Focus input when modal opens
    useEffect(() => {
        if (isOpen && inputRef.current) {
            setTimeout(() => inputRef.current?.focus(), 100);
        }
    }, [isOpen]);

    // Close on escape key
    useEffect(() => {
        const handleEscape = (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose();
        };
        window.addEventListener("keydown", handleEscape);
        return () => window.removeEventListener("keydown", handleEscape);
    }, [onClose]);

    // Search products
    useEffect(() => {
        if (query.trim().length < 2) {
            setResults([]);
            return;
        }

        const searchQuery = query.toLowerCase().trim();
        const filtered = PRODUCTS.filter(
            (product) =>
                product.name.toLowerCase().includes(searchQuery) ||
                product.nameAr.includes(query) ||
                product.description.toLowerCase().includes(searchQuery) ||
                product.descriptionAr.includes(query)
        );
        setResults(filtered.slice(0, 8)); // Limit to 8 results
    }, [query]);

    const getCategoryName = (categoryId: string) => {
        return CATEGORIES.find((c) => c.id === categoryId)?.name || "";
    };

    const handleResultClick = () => {
        setQuery("");
        onClose();
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]"
                        onClick={onClose}
                    />

                    {/* Modal */}
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.3 }}
                        className="fixed top-0 left-0 right-0 bg-white z-[101] shadow-2xl max-h-[80vh] overflow-hidden"
                    >
                        {/* Search Input Area */}
                        <div className="border-b border-gray-200">
                            <div className="container max-w-[900px] mx-auto px-6 py-6">
                                <div className="flex items-center gap-4">
                                    <Search className="w-5 h-5 text-gray-400 flex-shrink-0" />
                                    <input
                                        ref={inputRef}
                                        type="text"
                                        value={query}
                                        onChange={(e) => setQuery(e.target.value)}
                                        placeholder="Search products... | ابحث عن المنتجات"
                                        className="flex-1 text-[16px] md:text-[18px] font-light placeholder:text-gray-400 focus:outline-none"
                                    />
                                    <button
                                        onClick={onClose}
                                        className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                                    >
                                        <X className="w-5 h-5 text-gray-600" />
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Results Area */}
                        <div className="overflow-y-auto max-h-[calc(80vh-100px)]">
                            <div className="container max-w-[900px] mx-auto px-6 py-6">
                                {query.length < 2 ? (
                                    // Popular Categories when no search
                                    <div>
                                        <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-gray-500 mb-4">
                                            Popular Categories
                                        </p>
                                        <div className="flex flex-wrap gap-2">
                                            {CATEGORIES.slice(0, 5).map((category) => (
                                                <Link
                                                    key={category.id}
                                                    href={`/collections/${category.slug}`}
                                                    onClick={handleResultClick}
                                                    className="px-4 py-2 bg-[#faf9f7] hover:bg-[#f0ece6] text-[13px] text-gray-700 rounded-full transition-colors"
                                                >
                                                    {category.name}
                                                </Link>
                                            ))}
                                        </div>
                                    </div>
                                ) : results.length > 0 ? (
                                    // Search Results
                                    <div>
                                        <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-gray-500 mb-4">
                                            {results.length} {results.length === 1 ? "Result" : "Results"}
                                        </p>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            {results.map((product) => (
                                                <Link
                                                    key={product.id}
                                                    href={`/products/${product.slug}`}
                                                    onClick={handleResultClick}
                                                    className="flex gap-4 p-3 rounded-lg hover:bg-[#faf9f7] transition-colors group"
                                                >
                                                    {/* Product Image */}
                                                    <div className="relative w-20 h-20 bg-[#f5f5f5] rounded-sm overflow-hidden flex-shrink-0">
                                                        <Image
                                                            src={product.images[0]}
                                                            alt={product.name}
                                                            fill
                                                            className="object-cover group-hover:scale-105 transition-transform"
                                                            sizes="80px"
                                                        />
                                                    </div>

                                                    {/* Product Info */}
                                                    <div className="flex-1 min-w-0">
                                                        <p className="text-[10px] text-[#c4a470] uppercase tracking-[0.1em] mb-1">
                                                            {getCategoryName(product.categoryId)}
                                                        </p>
                                                        <h3 className="text-[14px] font-medium text-black mb-1 line-clamp-1 group-hover:text-[#c4a470] transition-colors">
                                                            {product.name}
                                                        </h3>
                                                        <p className="text-[12px] text-gray-500 line-clamp-1">
                                                            {product.nameAr}
                                                        </p>
                                                    </div>
                                                </Link>
                                            ))}
                                        </div>

                                        {/* View All Results Link */}
                                        {results.length === 8 && (
                                            <div className="mt-6 text-center">
                                                <p className="text-[13px] text-gray-500">
                                                    Showing top 8 results. Try a more specific search.
                                                </p>
                                            </div>
                                        )}
                                    </div>
                                ) : (
                                    // No Results
                                    <div className="text-center py-12">
                                        <p className="text-gray-500 text-[16px] mb-2">
                                            No products found for "{query}"
                                        </p>
                                        <p className="text-gray-400 text-[13px]">
                                            لم يتم العثور على منتجات
                                        </p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
