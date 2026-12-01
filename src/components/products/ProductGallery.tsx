"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { m, AnimatePresence, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import { ProductImagePlaceholder } from "./ProductImagePlaceholder";
import { useLanguage } from "@/lib/i18n/LanguageContext";

interface ProductGalleryProps {
  images: string[];
  /** Optional video clip — when provided, appended after images in the slideshow loop. */
  video?: string;
  /** Poster image used for the video thumbnail and as a fallback while the clip loads. */
  videoPoster?: string;
  alt: string;
}

type Slide =
  | { type: "image"; src: string }
  | { type: "video"; src: string; poster?: string };

const isLocalImage = (src: string) => src.startsWith("/");

export function ProductGallery({
  images,
  video,
  videoPoster,
  alt,
}: ProductGalleryProps) {
  const { t } = useLanguage();
  // Images first so the page opens on the primary product photo;
  // video appended at the end so the slideshow cycles through all photos
  // before playing the video and looping back to photo 0.
  const slides: Slide[] = [];
  for (const src of images) slides.push({ type: "image", src });
  if (video) slides.push({ type: "video", src: video, poster: videoPoster ?? images[0] });
  const slidesLength = slides.length;

  const [active, setActive] = useState(0);
  // Read as a primitive (not the `slides` array itself, which is a fresh
  // reference every render) so effects below only re-run when the active
  // slide's actual type changes, not on every unrelated re-render.
  const activeSlideType = slides[active]?.type;
  // Pulse the placeholder background until the first image paints. Cleared
  // by next/image's onLoad — avoids the flat-grey "is this loading?" beat.
  const [firstImageLoaded, setFirstImageLoaded] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPaused, setIsPaused] = useState(false);
  const reducedMotion = useReducedMotion();

  const SLIDE_MS = 3500;
  // Remaining time on the current slide's countdown, in ms. Reset whenever
  // the slide changes or a thumbnail is explicitly selected — pausing on main
  // viewer hover only suspends the tick without losing progress.
  const remainingRef = useRef(SLIDE_MS);
  useEffect(() => {
    remainingRef.current = SLIDE_MS;
  }, [active]);

  const selectSlide = (index: number) => {
    remainingRef.current = SLIDE_MS;
    setActive(index);
  };

  // Auto-advancing photo slideshow. Paused on main-viewer hover, honors
  // prefers-reduced-motion, and waits on the video slide until `onEnded`
  // advances back to slide 0.
  useEffect(() => {
    if (slidesLength <= 1 || isPaused || reducedMotion) return;
    if (activeSlideType === "video") return;
    const tickMs = 200;
    const id = setInterval(() => {
      remainingRef.current -= tickMs;
      if (remainingRef.current <= 0) {
        setActive((prev) => (prev + 1) % slidesLength);
      }
    }, tickMs);
    return () => clearInterval(id);
  }, [active, isPaused, reducedMotion, slidesLength, activeSlideType]);

  // Trigger muted-inline autoplay as soon as the video node mounts (after
  // AnimatePresence mode="wait" completes the outgoing slide's exit).
  const handleVideoRef = (el: HTMLVideoElement | null) => {
    videoRef.current = el;
    if (!el) return;
    // React doesn't reflect `muted` to the DOM attribute; some mobile Safari
    // builds need the property/`defaultMuted` set for muted-inline autoplay.
    el.muted = true;
    el.defaultMuted = true;
    el.play().catch(() => {});
  };

  // Empty → placeholder.
  if (slides.length === 0) {
    return (
      <div className="sticky top-14 lg:top-16">
        <div className="aspect-square rounded-[var(--radius-lg)] overflow-hidden shadow-border relative bg-stone-100">
          <ProductImagePlaceholder />
        </div>
      </div>
    );
  }

  const current = slides[active];

  return (
    <div className="sticky top-14 lg:top-16">
      {/* Main slide with hover-zoom for images */}
      <div
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        className={cn(
          "aspect-square rounded-[var(--radius-lg)] overflow-hidden shadow-border relative group bg-stone-100",
          !firstImageLoaded && "animate-pulse",
        )}
      >
        <AnimatePresence mode="wait">
          <m.div
            key={`${current.type}-${active}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="absolute inset-0"
          >
            {current.type === "image" ? (
              <Image
                src={current.src}
                alt={alt}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                unoptimized={!isLocalImage(current.src)}
                preload={active === 0}
                onLoad={() => setFirstImageLoaded(true)}
              />
            ) : (
              <video
                ref={handleVideoRef}
                src={current.src}
                poster={current.poster}
                muted
                playsInline
                autoPlay
                preload="auto"
                onEnded={() => {
                  if (slidesLength > 1) {
                    setActive(0);
                  } else if (videoRef.current) {
                    videoRef.current.currentTime = 0;
                    videoRef.current.play().catch(() => {});
                  }
                }}
                className="absolute inset-0 w-full h-full object-cover bg-black"
              />
            )}
          </m.div>
        </AnimatePresence>
        {current.type === "image" && (
          <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent pointer-events-none" />
        )}

        {/* Slide counter */}
        {slides.length > 1 && (
          <div className="absolute bottom-4 end-4 px-3 py-1.5 rounded-full bg-ink/60 backdrop-blur-sm text-white text-xs font-medium tracking-wider pointer-events-none">
            {active + 1} / {slides.length}
          </div>
        )}
      </div>

      {/* Thumbnails */}
      {slides.length > 1 && (
        <div className="mt-4 grid grid-cols-3 sm:grid-cols-4 gap-3">
          {slides.map((slide, i) => (
            <button
              key={i}
              type="button"
              onClick={() => selectSlide(i)}
              onMouseEnter={() => selectSlide(i)}
              aria-label={
                slide.type === "video"
                  ? t.gallery.viewVideo
                  : `${t.gallery.viewImage} ${i + 1}`
              }
              aria-current={i === active}
              className={cn(
                "aspect-square rounded-[var(--radius-sm)] overflow-hidden relative transition-all duration-200 cursor-pointer bg-stone-100",
                "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold",
                "active:scale-95",
                i === active
                  ? "ring-2 ring-gold ring-offset-2 ring-offset-stone"
                  : "opacity-70 hover:opacity-100",
              )}
            >
              <Image
                src={slide.type === "video" ? slide.poster ?? "" : slide.src}
                alt=""
                fill
                sizes="120px"
                className="object-cover"
                unoptimized={
                  slide.type === "image" && !isLocalImage(slide.src)
                }
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
