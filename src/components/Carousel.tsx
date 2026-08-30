"use client";

import Image from "next/image";
import { useState, useEffect } from "react";

interface CarouselProps {
  slides: string[];
  autoSlide?: boolean;
  autoSlideInterval?: number;
  imageClassName?: string;
  placeholder?: string;
}

export default function Carousel({
  slides,
  autoSlide = false,
  autoSlideInterval = 5000,
  imageClassName = "object-cover",
  placeholder = "blur",
}) {
  const [curr, setCurr] = useState(0);

  const next = () =>
    setCurr((curr) => (curr == slides.length - 1 ? 0 : curr + 1));

  useEffect(() => {
    if (!autoSlide) return;
    const slideInterval = setInterval(next, autoSlideInterval);
    return () => clearInterval(slideInterval);
  }, [autoSlide, autoSlideInterval]);

  return (
    <div className="w-full h-full overflow-hidden relative">
      <div
        className="flex h-full transition-transform ease-out duration-500"
        style={{ transform: `translateX(-${curr * 100}%)` }}>
        {slides.map((slide, index) => (
          <div
            key={index}
            className="object-cover min-w-full h-full relative transition-all ease-out duration-500">
            <Image
              src={slide}
              alt="Carousel Image"
              fill
              className={imageClassName}
              placeholder={placeholder}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
