"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Search, Menu, ChevronRight } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { CATEGORIES } from "@/lib/rahal-data";
import SearchModal from "@/components/ui/search-modal";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Use real categories from data
  const menuItems = [
    ...CATEGORIES.map((cat) => ({
      label: cat.name.toUpperCase(),
      labelAr: cat.nameAr,
      href: `/collections/${cat.slug}`,
    })),
    {
      label: "ALL COLLECTIONS",
      labelAr: "جميع الفئات",
      href: "/collections",
    },
  ];

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 w-full z-50 transition-all duration-500 ease-in-out flex items-center px-6 lg:px-12",
          isScrolled ? "bg-white border-b border-[#e5e5e5] h-[80px] shadow-sm" : "bg-transparent h-[90px]"
        )}
      >
        <div className="flex items-center justify-between w-full h-full relative">

          {/* LEFT: Burger Menu */}
          <div className="flex items-center flex-1 justify-start">
            <Sheet>
              <SheetTrigger asChild>
                <button
                  className="flex items-center justify-center w-10 h-10 transition-opacity hover:opacity-70 group"
                  aria-label="Open Menu"
                >
                  <Menu
                    strokeWidth={1}
                    className={cn(
                      "w-6 h-6 transition-colors duration-300 text-black"
                    )}
                  />
                  <span className="hidden lg:block ml-3 text-[11px] font-bold tracking-[0.2em] text-black">
                    MENU
                  </span>
                </button>
              </SheetTrigger>
              <SheetContent side="left" className="w-[350px] sm:w-[400px] p-0 border-r-[#e5e5e5]">
                <SheetHeader className="p-6 border-b border-[#e5e5e5]">
                  <Image src="/rahal-logo.png" alt="Rahal Fragrances Logo" width={120} height={40} className="mx-auto" />
                </SheetHeader>
                <nav className="flex flex-col py-4">
                  {menuItems.map((item, idx) => (
                    <Link
                      key={idx}
                      href={item.href}
                      className="group flex items-center justify-between px-8 py-4 hover:bg-[#f8f8f8] transition-colors"
                    >
                      <div>
                        <span className="block text-[13px] font-bold tracking-[0.15em] text-black">
                          {item.label}
                        </span>
                        <span className="block text-[11px] text-gray-500 font-light mt-0.5">
                          {item.labelAr}
                        </span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </Link>
                  ))}
                </nav>

                {/* Contact Info in Menu */}
                <div className="absolute bottom-0 left-0 right-0 p-6 border-t border-[#e5e5e5] bg-[#faf9f7]">
                  <p className="text-[11px] text-gray-500 mb-2">Contact Us</p>
                  <a
                    href="https://wa.me/966539999510"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[13px] text-black hover:text-[#25D366] transition-colors"
                  >
                    +966 53 999 9510
                  </a>
                </div>
              </SheetContent>
            </Sheet>
          </div>

          {/* CENTER: Rahal Logo */}
          <div className="flex items-center justify-center flex-1 h-full">
            <Link href="/" className="relative h-full w-40" aria-label="Rahal Fragrances Homepage">
              <Image
                src="/rahal-logo.png"
                alt="Rahal Fragrances Logo"
                fill
                className="object-contain"
                priority
              />
            </Link>
          </div>

          {/* RIGHT: Search Button */}
          <div className="flex items-center flex-1 justify-end">
            <button
              onClick={() => setIsSearchOpen(true)}
              className="flex items-center gap-2 transition-opacity hover:opacity-70"
              aria-label="Search Products"
            >
              <Search strokeWidth={1} className="w-5 h-5 text-black" />
              <span className="hidden lg:block text-[11px] font-bold tracking-[0.15em] text-black">
                SEARCH
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Search Modal */}
      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </>
  );
}