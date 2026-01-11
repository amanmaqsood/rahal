"use client";

import React, { useState, useEffect } from "react";
import { X } from "lucide-react";

const LocationModal = () => {
  const [isOpen, setIsOpen] = useState(false);

  // Automatically open modal on mount for demonstration based on instructions
  useEffect(() => {
    const timer = setTimeout(() => setIsOpen(true), 1500);
    return () => clearTimeout(timer);
  }, []);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/40 backdrop-blur-[2px]" 
        onClick={() => setIsOpen(false)}
      />
      
      {/* Modal Content */}
      <div className="relative w-[90%] max-w-[512px] bg-white p-0 shadow-2xl animate-in fade-in zoom-in duration-300">
        {/* Close Button */}
        <button 
          onClick={() => setIsOpen(false)}
          className="absolute right-4 top-4 text-[#33383C] hover:opacity-70 transition-opacity"
          aria-label="Close"
        >
          <X size={20} strokeWidth={1.5} />
        </button>

        <div className="flex flex-col items-center px-10 py-12 text-center">
          {/* Logo */}
          <div className="mb-6">
            <h1 className="text-[32px] tracking-[0.2em] font-light leading-none">DIOR</h1>
          </div>

          <h2 className="font-functional text-[14px] font-bold tracking-[0.1em] uppercase mb-4 text-[#000000]">
            Welcome To Dior.Com
          </h2>

          <p className="text-[13px] leading-[1.6] text-[#33383C] max-w-[340px] mb-8 font-body">
            It seems you are visiting us from United States, would you like to go to our United States website?
          </p>

          <div className="flex flex-col w-full gap-3">
            <button 
              onClick={() => setIsOpen(false)}
              className="w-full bg-[#33383C] text-white py-[14px] text-[11px] font-bold uppercase tracking-[0.2em] transition-colors hover:bg-black"
            >
              No, stay on the International version website.
            </button>
            
            <button 
              onClick={() => setIsOpen(false)}
              className="w-full bg-[#33383C] text-white py-[14px] text-[11px] font-bold uppercase tracking-[0.2em] transition-colors hover:bg-black"
            >
              Yes, continue.
            </button>
          </div>

          <a 
            href="#" 
            className="mt-6 text-[11px] font-bold uppercase tracking-[0.15em] text-[#000000] underline underline-offset-4 decoration-1 hover:opacity-70 transition-opacity"
          >
            Other countries/regions
          </a>
        </div>
      </div>
    </div>
  );
};

export default LocationModal;