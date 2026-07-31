"use client";

import { useState } from "react";
import Image from "next/image";
import { urlFor } from "@/lib/sanity";

interface ImageCarouselProps {
  images: any[];
  title: string;
}

export default function ImageCarousel({ images, title }: ImageCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  if (!images || images.length === 0) {
    return (
      <div className="w-full h-80 bg-neutral-900 flex items-center justify-center text-neutral-600 rounded">
        Tidak ada gambar diarsipkan.
      </div>
    );
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="relative w-full max-w-4xl mx-auto my-8 group">
      {/* Container Gambar Utama */}
      <div className="relative h-[60vh] w-full bg-neutral-950 overflow-hidden rounded border border-neutral-800 flex items-center justify-center">
        <Image
          src={urlFor(images[currentIndex]).url()}
          alt={`${title} - Slide ${currentIndex + 1}`}
          fill
          className="object-contain transition-all duration-500 ease-in-out"
          priority
        />
      </div>

      {/* Tombol Navigasi Carousel (Hanya Muncul Jika Gambar > 1) */}
      {images.length > 1 && (
        <>
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/60 hover:bg-black/90 text-white p-3 rounded-full opacity-0 group-hover:opacity-100 transition duration-300"
            aria-label="Previous Image"
          >
            ←
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/60 hover:bg-black/90 text-white p-3 rounded-full opacity-0 group-hover:opacity-100 transition duration-300"
            aria-label="Next Image"
          >
            →
          </button>

          {/* Indikator Posisi Slide */}
          <div className="flex justify-center space-x-2 mt-4">
            {images.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`h-1.5 transition-all duration-300 rounded-full ${
                  idx === currentIndex ? "w-8 bg-white" : "w-2 bg-neutral-700"
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
