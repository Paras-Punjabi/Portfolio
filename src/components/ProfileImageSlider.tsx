"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";

interface ProfileImageSliderProps {
  images?: string[];
  intervalMs?: number;
}

const DEFAULT_IMAGES = ["/me.jpg", "/My_Photo.jpg"];

export default function ProfileImageSlider({
  images = DEFAULT_IMAGES,
  intervalMs = 3500,
}: ProfileImageSliderProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused || images.length <= 1) return;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, intervalMs);

    return () => clearInterval(timer);
  }, [images.length, intervalMs, isPaused]);

  return (
    <div
      className="relative group w-44 h-44 sm:w-52 sm:h-52 md:w-56 md:h-56 rounded-3xl overflow-hidden shadow-2xl ring-4 ring-cyan-500/30 group-hover:ring-cyan-400/60 transition-all duration-300 flex-shrink-0"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Sliding / Cross-fading Images */}
      {images.map((src, idx) => (
        <div
          key={src}
          className={`absolute inset-0 transition-all duration-700 ease-in-out ${
            idx === currentIndex
              ? "opacity-100 scale-100 z-10"
              : "opacity-0 scale-105 pointer-events-none z-0"
          }`}
        >
          <Image
            src={src}
            alt={`Paras Punjabi - Photo ${idx + 1}`}
            fill
            sizes="(max-width: 640px) 176px, (max-width: 768px) 208px, 224px"
            className="object-cover"
            priority={idx === 0}
          />
        </div>
      ))}

      {/* Interactive indicator dots at bottom */}
      <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/50 backdrop-blur-md border border-white/10 shadow-lg">
        {images.map((_, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => setCurrentIndex(idx)}
            aria-label={`Go to photo ${idx + 1}`}
            className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
              idx === currentIndex
                ? "bg-cyan-400 w-5"
                : "bg-white/40 hover:bg-white/70 w-1.5"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
