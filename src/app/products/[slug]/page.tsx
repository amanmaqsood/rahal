"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ChevronLeft, ChevronRight, Share2, Heart } from "lucide-react";
import Header from "@/components/sections/header";
import { WhatsAppIcon } from "@/components/ui/floating-whatsapp";
import {
    getProductBySlug,
    getCategoryById,
    getProductsByCategory,
    getWhatsAppUrl,
    type Product,
} from "@/lib/rahal-data";

export default function ProductPage() {
    const params = useParams();
    const slug = params.slug as string;
    const product = getProductBySlug(slug);

    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const [isWishlisted, setIsWishlisted] = useState(false);

    // If product not found
    if (!product) {
        return (
            <main className="min-h-screen bg-white">
                <Header />
                <div className="pt-32 pb-20 text-center">
                    <h1 className="text-[32px] font-display font-light mb-4">Product Not Found</h1>
                    <p className="text-gray-600 mb-8">The product you're looking for doesn't exist.</p>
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

    const category = getCategoryById(product.categoryId);
    const relatedProducts = category
        ? getProductsByCategory(category.id).filter((p) => p.id !== product.id).slice(0, 4)
        : [];

    const productUrl = typeof window !== "undefined"
        ? `${window.location.origin}/products/${product.slug}`
        : "";

    const whatsappUrl = getWhatsAppUrl(product.name, productUrl);

    const nextImage = () => {
        setCurrentImageIndex((prev) =>
            prev === product.images.length - 1 ? 0 : prev + 1
        );
    };

    const prevImage = () => {
        setCurrentImageIndex((prev) =>
            prev === 0 ? product.images.length - 1 : prev - 1
        );
    };

    const handleShare = async () => {
        if (navigator.share) {
            try {
                await navigator.share({
                    title: product.name,
                    text: product.description,
                    url: productUrl,
                });
            } catch (err) {
                console.log("Share cancelled");
            }
        } else {
            // Fallback: copy to clipboard
            navigator.clipboard.writeText(productUrl);
            alert("Link copied to clipboard!");
        }
    };

    return (
        <main className="min-h-screen bg-white">
            <Header />

            {/* Breadcrumb */}
            <div className="pt-24 pb-4 bg-[#faf9f7] border-b border-gray-200">
                <div className="container max-w-[1440px] mx-auto px-6">
                    <div className="flex items-center gap-2 text-[11px] text-gray-500">
                        <Link href="/" className="hover:text-black transition-colors">Home</Link>
                        <span>/</span>
                        {category && (
                            <>
                                <Link href={`/collections/${category.slug}`} className="hover:text-black transition-colors">
                                    {category.name}
                                </Link>
                                <span>/</span>
                            </>
                        )}
                        <span className="text-black">{product.name}</span>
                    </div>
                </div>
            </div>

            {/* Product Section */}
            <section className="py-12 md:py-20">
                <div className="container max-w-[1440px] mx-auto px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">

                        {/* Left: Image Gallery */}
                        <div className="relative">
                            {/* Main Image */}
                            <div className="relative aspect-[3/4] bg-[#f5f5f5] rounded-sm overflow-hidden mb-4">
                                <AnimatePresence mode="wait">
                                    <motion.div
                                        key={currentImageIndex}
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        transition={{ duration: 0.3 }}
                                        className="absolute inset-0"
                                    >
                                        <Image
                                            src={product.images[currentImageIndex]}
                                            alt={product.name}
                                            fill
                                            className="object-cover"
                                            priority
                                            sizes="(max-width: 1024px) 100vw, 50vw"
                                        />
                                    </motion.div>
                                </AnimatePresence>

                                {/* Navigation Arrows */}
                                {product.images.length > 1 && (
                                    <>
                                        <button
                                            onClick={prevImage}
                                            className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-colors shadow-md"
                                        >
                                            <ChevronLeft className="w-5 h-5" />
                                        </button>
                                        <button
                                            onClick={nextImage}
                                            className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-colors shadow-md"
                                        >
                                            <ChevronRight className="w-5 h-5" />
                                        </button>
                                    </>
                                )}

                                {/* Image Counter */}
                                {product.images.length > 1 && (
                                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/60 text-white px-3 py-1 rounded-full text-[11px]">
                                        {currentImageIndex + 1} / {product.images.length}
                                    </div>
                                )}
                            </div>

                            {/* Thumbnail Strip */}
                            {product.images.length > 1 && (
                                <div className="flex gap-3 overflow-x-auto no-scrollbar">
                                    {product.images.map((img, idx) => (
                                        <button
                                            key={idx}
                                            onClick={() => setCurrentImageIndex(idx)}
                                            className={`relative w-20 h-24 flex-shrink-0 rounded-sm overflow-hidden transition-all duration-300 ${idx === currentImageIndex
                                                ? "ring-2 ring-black ring-offset-2"
                                                : "opacity-60 hover:opacity-100"
                                                }`}
                                        >
                                            <Image
                                                src={img}
                                                alt={`${product.name} ${idx + 1}`}
                                                fill
                                                className="object-cover"
                                                sizes="80px"
                                            />
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Right: Product Details */}
                        <div className="lg:sticky lg:top-32 lg:self-start">
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6 }}
                            >
                                {/* Category Badge */}
                                {category && (
                                    <Link
                                        href={`/collections/${category.slug}`}
                                        className="inline-block text-[10px] font-bold uppercase tracking-[0.2em] text-[#c4a470] hover:text-[#b09160] transition-colors mb-4"
                                    >
                                        {category.name}
                                    </Link>
                                )}

                                {/* Product Name */}
                                <h1 className="text-[28px] md:text-[36px] font-display font-light tracking-[0.02em] text-black mb-2">
                                    {product.name}
                                </h1>

                                {/* Arabic Name */}
                                <p className="text-[16px] md:text-[18px] text-gray-600 font-light mb-6">
                                    {product.nameAr}
                                </p>

                                {/* Divider */}
                                <div className="w-16 h-[1px] bg-[#c4a470] mb-6" />

                                {/* Description */}
                                <div className="mb-8">
                                    <h3 className="text-[11px] font-bold uppercase tracking-[0.15em] text-gray-500 mb-3">
                                        Description
                                    </h3>
                                    <p className="text-[14px] md:text-[15px] text-gray-700 leading-relaxed mb-4">
                                        {product.description}
                                    </p>
                                    <p className="text-[14px] md:text-[15px] text-gray-600 leading-relaxed" dir="rtl">
                                        {product.descriptionAr}
                                    </p>
                                </div>

                                {/* Tags */}
                                {product.tags.length > 0 && (
                                    <div className="mb-8">
                                        <h3 className="text-[11px] font-bold uppercase tracking-[0.15em] text-gray-500 mb-3">
                                            Features
                                        </h3>
                                        <div className="flex flex-wrap gap-2">
                                            {product.tags.map((tag) => (
                                                <span
                                                    key={tag}
                                                    className="px-3 py-1.5 bg-[#faf9f7] text-[11px] font-medium uppercase tracking-[0.1em] text-gray-600 rounded-full"
                                                >
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {/* Price / Contact */}
                                <div className="bg-[#faf9f7] rounded-sm p-6 mb-6">
                                    <p className="text-[12px] text-gray-500 uppercase tracking-[0.1em] mb-1">Price</p>
                                    <p className="text-[20px] font-medium text-black">Contact for Price</p>
                                    <p className="text-[12px] text-gray-500 mt-1">تواصل معنا للسعر</p>
                                </div>

                                {/* WhatsApp Order Button */}
                                <a
                                    href={whatsappUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center justify-center gap-3 w-full bg-[#25D366] hover:bg-[#22c55e] text-white py-4 px-6 rounded-sm text-[13px] font-bold uppercase tracking-[0.15em] transition-all duration-300 hover:shadow-lg mb-4"
                                >
                                    <WhatsAppIcon className="w-5 h-5 text-white" />
                                    Order via WhatsApp
                                </a>

                                {/* Secondary Actions */}
                                <div className="flex gap-3">
                                    <button
                                        onClick={() => setIsWishlisted(!isWishlisted)}
                                        className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 border rounded-sm text-[11px] font-bold uppercase tracking-[0.1em] transition-all duration-300 ${isWishlisted
                                            ? "border-red-500 text-red-500 bg-red-50"
                                            : "border-gray-300 text-gray-600 hover:border-black hover:text-black"
                                            }`}
                                    >
                                        <Heart className={`w-4 h-4 ${isWishlisted ? "fill-red-500" : ""}`} />
                                        {isWishlisted ? "Saved" : "Save"}
                                    </button>
                                    <button
                                        onClick={handleShare}
                                        className="flex-1 flex items-center justify-center gap-2 py-3 px-4 border border-gray-300 rounded-sm text-[11px] font-bold uppercase tracking-[0.1em] text-gray-600 hover:border-black hover:text-black transition-all duration-300"
                                    >
                                        <Share2 className="w-4 h-4" />
                                        Share
                                    </button>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Related Products */}
            {relatedProducts.length > 0 && (
                <section className="py-16 md:py-24 bg-[#faf9f7]">
                    <div className="container max-w-[1440px] mx-auto px-6">
                        <h2 className="text-[24px] md:text-[28px] font-display font-light text-center mb-12">
                            You May Also Like
                        </h2>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                            {relatedProducts.map((relatedProduct, index) => (
                                <RelatedProductCard key={relatedProduct.id} product={relatedProduct} index={index} />
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* Floating WhatsApp Button (Mobile) */}
            <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="fixed bottom-6 right-6 w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center shadow-xl z-50 lg:hidden hover:scale-110 transition-transform"
            >
                <WhatsAppIcon className="w-7 h-7 text-white" />
            </a>

            {/* Footer */}
            <footer className="bg-white border-t border-gray-200 py-12">
                <div className="container max-w-[1440px] mx-auto px-6 text-center">
                    <p className="text-[24px] tracking-[0.2em] font-light text-black mb-4">RAHAL</p>
                    <p className="text-[11px] text-gray-500">
                        © 2025 Rahal Factory. All rights reserved.
                    </p>
                </div>
            </footer>
        </main>
    );
}

// Related Product Card Component
function RelatedProductCard({ product, index }: { product: Product; index: number }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true }}
        >
            <Link href={`/products/${product.slug}`} className="group block">
                <div className="relative aspect-[3/4] bg-[#f5f5f5] mb-3 overflow-hidden rounded-sm">
                    <Image
                        src={product.images[0]}
                        alt={product.name}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        sizes="(max-width: 768px) 50vw, 25vw"
                    />
                </div>
                <h3 className="text-[12px] md:text-[13px] font-medium text-black text-center line-clamp-2 group-hover:text-[#c4a470] transition-colors">
                    {product.name}
                </h3>
                <p className="text-[11px] text-gray-500 text-center mt-1">
                    {product.nameAr}
                </p>
            </Link>
        </motion.div>
    );
}
