"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const slides = [
  {
    title: <>Farms feed us.<br />We lift them.</>,
    body: "We support small and family farms with practical knowledge, resources and tools.",
    cta: "About us",
    href: "/about",
    image: "/farmlift-website/images/herd.jpg",
    imageWidth: 736,
    imageHeight: 981,
    alt: "Cattle on a farm",
  },
  {
    title: "Free farming guides",
    body: "Cattle, soil, chickens and pigs, explained in plain language.",
    cta: "Read the guides",
    href: "/resources",
    image: "/farmlift-website/images/cattle-keeper.jpg",
    imageWidth: 736,
    imageHeight: 981,
    alt: "A farm worker carrying water past cattle",
  },
  {
    title: "Roasted Mateera watermelon seeds",
    body: "Farmed in Africa, processed and packed in the United States.",
    cta: "How to order",
    href: "/products",
    image: "/farmlift-website/images/grazing.jpg",
    imageWidth: 736,
    imageHeight: 1104,
    alt: "Cattle grazing",
  },
  {
    title: "Work in farming",
    body: "See how to apply and what to expect before you do.",
    cta: "Careers and recruitment",
    href: "/careers",
    image: "/farmlift-website/images/harvest-boxes.jpg",
    imageWidth: 736,
    imageHeight: 736,
    alt: "Workers packing a harvest in a field",
  },
] as const;

export function HomeSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => {
      setReducedMotion(query.matches);
      if (query.matches) setPlaying(false);
    };
    updatePreference();
    query.addEventListener("change", updatePreference);
    return () => query.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % slides.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [playing, reducedMotion]);

  function chooseSlide(index: number) {
    setActiveIndex((index + slides.length) % slides.length);
    setPlaying(false);
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLElement>) {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      chooseSlide(activeIndex + 1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      chooseSlide(activeIndex - 1);
    } else if (event.key === "Home") {
      event.preventDefault();
      chooseSlide(0);
    } else if (event.key === "End") {
      event.preventDefault();
      chooseSlide(slides.length - 1);
    }
  }

  function handleTouchEnd(event: React.TouchEvent<HTMLElement>) {
    if (!touchStart.current) return;
    const dx = event.changedTouches[0].clientX - touchStart.current.x;
    const dy = event.changedTouches[0].clientY - touchStart.current.y;
    touchStart.current = null;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy)) {
      chooseSlide(activeIndex + (dx < 0 ? 1 : -1));
    }
  }

  const slide = slides[activeIndex];

  return (
    <section
      aria-label="Farm Lift highlights"
      aria-roledescription="carousel"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onTouchStart={(event) => {
        touchStart.current = { x: event.touches[0].clientX, y: event.touches[0].clientY };
      }}
      onTouchEnd={handleTouchEnd}
      className="bg-forest text-background focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-gold focus-visible:ring-inset"
    >
      <div className="mx-auto max-w-[1120px] px-5 py-10 sm:py-14">
        <div className="grid items-center gap-8 lg:grid-cols-[1.05fr_.95fr] lg:gap-12">
          <div key={`copy-${activeIndex}`} className="max-w-2xl">
            <p className="eyebrow mb-4 text-gold-light">Farm Lift International</p>
            {activeIndex === 0 ? (
              <h1 className="mb-5 max-w-2xl text-[clamp(2.5rem,5.8vw,4rem)] leading-[1.02] text-background">{slide.title}</h1>
            ) : (
              <h2 className="mb-5 max-w-2xl text-[clamp(2.5rem,5.8vw,4rem)] leading-[1.02] text-background">{slide.title}</h2>
            )}
            <p className="mb-7 max-w-xl text-lg leading-relaxed text-background/90">{slide.body}</p>
            <Link href={slide.href} className="inline-flex min-h-12 items-center justify-center rounded-md bg-gold px-5 font-semibold text-deep-green transition-colors hover:bg-gold-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-background focus-visible:ring-offset-2 focus-visible:ring-offset-forest">
              {slide.cta}
            </Link>
          </div>

          <figure key={`image-${activeIndex}`} className="m-0 min-w-0 overflow-hidden rounded-lg border border-white/20 bg-deep-green shadow-lg">
            <div className="aspect-[4/3] overflow-hidden">
              <Image
                src={slide.image}
                alt={slide.alt}
                width={slide.imageWidth}
                height={slide.imageHeight}
                priority={activeIndex === 0}
                loading={activeIndex === 0 ? undefined : "lazy"}
                sizes="(max-width: 1023px) 100vw, 48vw"
                className="h-full w-full object-cover"
              />
            </div>
            <figcaption className="border-t border-white/15 px-3 py-2 text-xs leading-relaxed text-background/80">Photos are illustrative.</figcaption>
          </figure>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-2" aria-label="Slide controls">
          {slides.map((item, index) => (
            <button
              key={item.href}
              type="button"
              aria-label={`Show slide ${index + 1}: ${index === 0 ? "Farms feed us. We lift them." : item.title}`}
              aria-current={index === activeIndex ? "true" : undefined}
              onClick={() => chooseSlide(index)}
              className={`inline-flex h-11 min-w-11 items-center justify-center rounded-md border px-3 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-background focus-visible:ring-offset-2 focus-visible:ring-offset-forest ${index === activeIndex ? "border-gold bg-gold text-deep-green" : "border-white/35 text-background hover:bg-white/10"}`}
            >{index + 1}</button>
          ))}
          <button
            type="button"
            onClick={() => setPlaying((value) => !value)}
            aria-label={playing ? "Pause slideshow" : "Play slideshow"}
            className="ml-1 inline-flex min-h-11 items-center justify-center rounded-md border border-white/35 px-4 text-sm font-semibold text-background hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-background focus-visible:ring-offset-2 focus-visible:ring-offset-forest"
          >{playing ? "Pause" : "Play"}</button>
          <span className="sr-only" aria-live={playing ? "off" : "polite"}>Slide {activeIndex + 1} of {slides.length}</span>
          {reducedMotion && <span className="sr-only">Automatic slide changes are off because reduced motion is enabled.</span>}
        </div>
      </div>
    </section>
  );
}
