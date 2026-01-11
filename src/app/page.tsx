"use client";

import Header from "@/components/sections/header";
import AdventCalendar from "@/components/sections/advent-calendar";
import SpectacularMakeup from "@/components/sections/spectacular-makeup";
import LaCollectionPrivee from "@/components/sections/la-collection-privee";
import RahalServices from "@/components/sections/rahal-services";

import HeroVideoSection from "@/components/sections/hero-video-section";
import CategoriesSection from "@/components/sections/categories-section";
import FloatingWhatsApp from "@/components/ui/floating-whatsapp";


export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Header />

      {/* The NEW Animated Hero and Scroll Section */}
      <HeroVideoSection />

      {/* Shop by Category Section */}
      <CategoriesSection />

      {/* The rest of the page remains below */}
      <AdventCalendar />
      <SpectacularMakeup />
      <LaCollectionPrivee />
      <RahalServices />

      <footer className="bg-[#faf9f7] border-t border-border py-16">
        <div className="container max-w-[1200px] mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12 text-center md:text-left justify-items-center md:justify-items-start">
            {/* Categories */}
            <div>
              <h4 className="font-functional text-[11px] mb-6 text-left uppercase tracking-[0.1em]">Categories</h4>
              <ul className="space-y-3">
                <li><a href="/collections/hair-care" className="text-[13px] text-muted-foreground hover:text-black transition-colors">Hair Care</a></li>
                <li><a href="/collections/body-care" className="text-[13px] text-muted-foreground hover:text-black transition-colors">Body Care</a></li>
                <li><a href="/collections/fragrance" className="text-[13px] text-muted-foreground hover:text-black transition-colors">Fragrance</a></li>
                <li><a href="/collections/heritage-beauty" className="text-[13px] text-muted-foreground hover:text-black transition-colors">Heritage Beauty</a></li>
              </ul>
            </div>
            {/* More Categories */}
            <div>
              <h4 className="font-functional text-[11px] mb-6 text-left uppercase tracking-[0.1em]">More</h4>
              <ul className="space-y-3">
                <li><a href="/collections/skin-treatments" className="text-[13px] text-muted-foreground hover:text-black transition-colors">Skin Treatments</a></li>
                <li><a href="/collections/scrubs-cleansing" className="text-[13px] text-muted-foreground hover:text-black transition-colors">Scrubs & Cleansing</a></li>
                <li><a href="/collections/lip-care" className="text-[13px] text-muted-foreground hover:text-black transition-colors">Lip Care</a></li>
              </ul>
            </div>
            {/* About */}
            <div>
              <h4 className="font-functional text-[11px] mb-6 text-left uppercase tracking-[0.1em]">About Rahal</h4>
              <ul className="space-y-3">
                <li><span className="text-[13px] text-muted-foreground">Est. 1999</span></li>
                <li><span className="text-[13px] text-muted-foreground">Riyadh, Saudi Arabia</span></li>
                <li><a href="https://wa.me/966539999510" target="_blank" rel="noopener noreferrer" className="text-[13px] text-muted-foreground hover:text-black transition-colors">+966 53 999 9510</a></li>
                <li><a href="mailto:rahal.queries@gmail.com" className="text-[13px] text-muted-foreground hover:text-black transition-colors">rahal.queries@gmail.com</a></li>
              </ul>
            </div>
            {/* Social */}
            <div>
              <h4 className="font-functional text-[11px] mb-6 text-left uppercase tracking-[0.1em]">Follow Us</h4>
              <ul className="space-y-3">
                <li><a href="#" className="text-[13px] text-muted-foreground hover:text-black transition-colors">Instagram</a></li>
                <li><a href="#" className="text-[13px] text-muted-foreground hover:text-black transition-colors">Snapchat</a></li>
                <li><a href="#" className="text-[13px] text-muted-foreground hover:text-black transition-colors">TikTok</a></li>
                <li><a href="https://wa.me/966539999510" target="_blank" rel="noopener noreferrer" className="text-[13px] text-muted-foreground hover:text-black transition-colors">WhatsApp</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-border pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <div>
              <span className="text-[28px] tracking-[0.2em] font-light text-black">RAHAL</span>
              <span className="text-[14px] text-gray-500 ml-3 font-light">رحـــال</span>
            </div>
            <p className="text-[11px] text-muted-foreground text-center md:text-right">
              © 2025 Rahal Factory. All rights reserved. | مصنع رحال الدولية
            </p>
          </div>
        </div>
      </footer>


      <FloatingWhatsApp />
    </main>
  );
}