"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface SlideProps {
  id: number;
  title: string;
  location: string;
  image: string;
}

interface CarouselProps {
  items: SlideProps[];
  autoPlay?: boolean;
  interval?: number;
}

export default function Carousel({
  items,
  autoPlay = false,
  interval = 4000,
}: CarouselProps) {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % items.length);
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + items.length) % items.length);
  };

  // Better autoplay (setInterval instead of chaining timeouts)
  useEffect(() => {
    if (!autoPlay || isPaused) return;

    intervalRef.current = setInterval(nextSlide, interval);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [autoPlay, interval, isPaused]);

  return (
    <div
      className="relative mb-12 w-full overflow-hidden rounded-3xl"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Slides */}
      <div
        className="flex transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {items.map((item) => (
          <div
            key={item.id}
            className="relative h-[22rem] min-w-full flex-shrink-0"
          >
            <Image
              src={item.image}
              alt={item.title}
              fill
              className="object-cover"
              priority={current === item.id}
            />

            {/* gradient overlay instead of flat black */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

            {/* content */}
            <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
              <h3 className="text-xl font-semibold">{item.title}</h3>
              <p className="text-sm text-white/80">{item.location}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Controls */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full
                   bg-white/80 p-2 text-gray-900 shadow-md backdrop-blur
                   transition hover:scale-110"
      >
        ◀
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full
                   bg-white/80 p-2 text-gray-900 shadow-md backdrop-blur
                   transition hover:scale-110"
      >
        ▶
      </button>

      {/* Dots */}
      <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
        {items.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={cn(
              "h-2.5 w-2.5 rounded-full transition-all",
              current === index
                ? "w-6 bg-white"
                : "bg-white/50 hover:bg-white/80"
            )}
          />
        ))}
      </div>
    </div>
  );
}