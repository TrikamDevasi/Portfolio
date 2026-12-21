"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
import { playClickSound } from "@/lib/audio";

export interface LightboxImage {
  src: string;
  alt: string;
  caption: string;
  width?: number;
  height?: number;
}

interface HackathonLightboxProps {
  images: LightboxImage[];
  currentIndex: number | null;
  onClose: () => void;
  onNavigate: (newIndex: number) => void;
}

const HackathonLightbox = ({
  images,
  currentIndex,
  onClose,
  onNavigate,
}: HackathonLightboxProps) => {
  const isOpen = currentIndex !== null && currentIndex >= 0 && currentIndex < images.length;
  const currentImg = isOpen ? images[currentIndex] : null;

  const handlePrev = () => {
    if (currentIndex === null) return;
    playClickSound(850, 0.03);
    const newIdx = currentIndex === 0 ? images.length - 1 : currentIndex - 1;
    onNavigate(newIdx);
  };

  const handleNext = () => {
    if (currentIndex === null) return;
    playClickSound(850, 0.03);
    const newIdx = currentIndex === images.length - 1 ? 0 : currentIndex + 1;
    onNavigate(newIdx);
  };

  useEffect(() => {
    if (!isOpen || currentIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        playClickSound(700, 0.03);
      } else if (e.key === "ArrowLeft") {
        playClickSound(850, 0.03);
        onNavigate(currentIndex === 0 ? images.length - 1 : currentIndex - 1);
      } else if (e.key === "ArrowRight") {
        playClickSound(850, 0.03);
        onNavigate(currentIndex === images.length - 1 ? 0 : currentIndex + 1);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, currentIndex, images.length, onClose, onNavigate]);

  if (!isOpen || !currentImg) return null;

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-black/90 backdrop-blur-md"
        onClick={onClose}
      >
        {/* Close Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onClose();
            playClickSound(700, 0.03);
          }}
          className="absolute top-4 right-4 sm:top-6 sm:right-6 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors z-50 active:scale-95"
          aria-label="Close Lightbox"
        >
          <X size={20} />
        </button>

        {/* Counter & Indicator */}
        <div className="absolute top-5 left-5 sm:top-6 sm:left-6 text-xs font-mono text-white/80 bg-black/50 px-3 py-1.5 rounded-full border border-white/15 z-50 select-none">
          {currentIndex + 1} / {images.length}
        </div>

        {/* Left Arrow */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            handlePrev();
          }}
          className="absolute left-2 sm:left-6 p-2.5 sm:p-3 rounded-full bg-black/60 hover:bg-white/20 text-white transition-colors z-50 active:scale-90 border border-white/10"
          aria-label="Previous Image"
        >
          <ChevronLeft size={22} />
        </button>

        {/* Right Arrow */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            handleNext();
          }}
          className="absolute right-2 sm:right-6 p-2.5 sm:p-3 rounded-full bg-black/60 hover:bg-white/20 text-white transition-colors z-50 active:scale-90 border border-white/10"
          aria-label="Next Image"
        >
          <ChevronRight size={22} />
        </button>

        {/* Image Display */}
        <motion.div
          key={currentImg.src}
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.96 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="relative max-w-5xl max-h-[85vh] flex flex-col items-center justify-center"
          onClick={(e) => e.stopPropagation()}
        >
          <img
            src={currentImg.src}
            alt={currentImg.alt}
            className="max-h-[75vh] w-auto max-w-full rounded-lg object-contain shadow-2xl border border-white/10 select-none"
          />

          {/* Caption Box */}
          <div className="mt-3.5 px-4 py-2 rounded-lg bg-black/60 border border-white/10 text-center max-w-xl">
            <p className="text-xs sm:text-sm font-mono text-white/90">
              {currentImg.caption}
            </p>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default HackathonLightbox;
