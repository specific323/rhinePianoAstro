"use client";

import { useState, useEffect, useCallback } from "react";

const IMAGES: { src: string; alt: string; position?: string }[] = [
  { src: "/images/recital/gallery-01.webp", alt: "萊茵音樂會花絮 1" },
  { src: "/images/recital/gallery-02.webp", alt: "萊茵音樂會花絮 2" },
  { src: "/images/recital/gallery-03.webp", alt: "萊茵音樂會花絮 3" },
  { src: "/images/recital/gallery-04.webp", alt: "萊茵音樂會花絮 4" },
  { src: "/images/recital/gallery-05.webp", alt: "萊茵音樂會花絮 5", position: "top" },
  { src: "/images/recital/gallery-06.webp", alt: "萊茵音樂會花絮 6" },
  { src: "/images/recital/gallery-07.webp", alt: "萊茵音樂會花絮 7" },
  { src: "/images/recital/gallery-08.webp", alt: "萊茵音樂會花絮 8" },
  { src: "/images/recital/gallery-09.webp", alt: "萊茵音樂會花絮 9" },
  { src: "/images/recital/gallery-10.webp", alt: "萊茵音樂會花絮 10" },
];

export function RecitalCarousel() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  const prev = useCallback(() => setCurrent((c) => (c - 1 + IMAGES.length) % IMAGES.length), []);
  const next = useCallback(() => setCurrent((c) => (c + 1) % IMAGES.length), []);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(next, 4000);
    return () => clearInterval(id);
  }, [paused, next]);

  return (
    <div
      className="flex flex-col gap-3"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="flex items-center gap-3">
        <button
          onClick={prev}
          aria-label="上一張"
          className="flex h-10 w-10 shrink-0 items-center justify-center border border-wood/30 text-deep transition hover:border-wood hover:bg-sand"
        >
          ←
        </button>

        <div className="relative min-w-0 flex-1 overflow-hidden">
          <div
            className="flex transition-transform duration-700 ease-in-out"
            style={{ transform: `translateX(-${current * 100}%)` }}
          >
            {IMAGES.map((img) => (
              <div key={img.src} className="relative aspect-[4/3] w-full shrink-0">
                <img
                  src={img.src}
                  alt={img.alt}
                  className="absolute inset-0 h-full w-full object-cover"
                  style={{ objectPosition: img.position ?? "center" }}
                  draggable={false}
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>

        <button
          onClick={next}
          aria-label="下一張"
          className="flex h-10 w-10 shrink-0 items-center justify-center border border-wood/30 text-deep transition hover:border-wood hover:bg-sand"
        >
          →
        </button>
      </div>

      <div className="flex justify-center gap-2">
        {IMAGES.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            aria-label={`第 ${i + 1} 張`}
            className={[
              "h-1.5 rounded-full transition-all duration-300",
              i === current ? "w-6 bg-deep" : "w-1.5 bg-deep/25",
            ].join(" ")}
          />
        ))}
      </div>
    </div>
  );
}
