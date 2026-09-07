import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

/**
 * Generic, reusable image carousel/slider.
 *
 * Fully driven by the `slides` prop, so it can be reused anywhere in the
 * app (hero banners, promo strips, testimonials, etc.) - just pass a new
 * array of slides.
 *
 * Features:
 *  - Auto-advances every `interval` ms
 *  - Pauses auto-advance on mouse hover and on keyboard focus
 *  - Prev / next arrow buttons
 *  - Clickable dot indicators
 *  - Basic touch swipe support for mobile
 *  - Respects prefers-reduced-motion (handled globally in index.css)
 *
 * Props:
 *  - slides: Array<{ id, image, alt, title?, description?, ctaLabel?, ctaHref? }>
 *  - interval: number (ms) - autoplay delay, default 5000
 *  - aspectClassName: string - Tailwind class controlling the frame's aspect ratio
 *  - className: string - extra classes for the outer wrapper
 */
export default function Carousel({
  slides = [],
  interval = 5000,
  aspectClassName = "aspect-[16/9] sm:aspect-[16/7]",
  className = "",
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef(null);
  const slideCount = slides.length;

  const goTo = useCallback(
    (index) => {
      if (slideCount === 0) return;
      setActiveIndex(((index % slideCount) + slideCount) % slideCount);
    },
    [slideCount]
  );

  const goNext = useCallback(() => goTo(activeIndex + 1), [activeIndex, goTo]);
  const goPrev = useCallback(() => goTo(activeIndex - 1), [activeIndex, goTo]);

  // Autoplay
  useEffect(() => {
    if (isPaused || slideCount <= 1) return undefined;
    const timer = setInterval(() => {
      setActiveIndex((current) => (current + 1) % slideCount);
    }, interval);
    return () => clearInterval(timer);
  }, [isPaused, interval, slideCount]);

  if (slideCount === 0) return null;

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartX.current;
    const SWIPE_THRESHOLD = 40;
    if (deltaX > SWIPE_THRESHOLD) goPrev();
    else if (deltaX < -SWIPE_THRESHOLD) goNext();
    touchStartX.current = null;
  };

  return (
    <div
      className={`group relative w-full select-none overflow-hidden rounded-2xl bg-brand-dark shadow-cardLg ${className}`}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      role="region"
      aria-roledescription="carousel"
      aria-label="Promotions"
    >
      {/* Track */}
      <div className={`relative w-full ${aspectClassName}`}>
        <div
          className="flex h-full w-full transition-transform duration-700 ease-in-out"
          style={{ transform: `translateX(-${activeIndex * 100}%)` }}
        >
          {slides.map((slide, index) => (
            <div
              key={slide.id ?? index}
              className="relative h-full w-full flex-shrink-0"
              aria-hidden={index !== activeIndex}
            >
              <img
                src={slide.image}
                alt={slide.alt ?? ""}
                className="h-full w-full object-cover object-center"
                draggable={false}
                loading={index === 0 ? "eager" : "lazy"}
              />

              {(slide.title || slide.description || slide.ctaLabel) && (
                <div className="absolute inset-0 flex items-end bg-gradient-to-t from-brand-dark/80 via-brand-dark/10 to-transparent">
                  <div className="w-full p-4 sm:p-6 md:p-8">
                    {slide.title && (
                      <h3 className="font-display text-lg font-semibold text-brand-bg sm:text-2xl md:text-3xl">
                        {slide.title}
                      </h3>
                    )}
                    {slide.description && (
                      <p className="mt-1 max-w-md text-xs text-brand-bg/80 sm:text-sm md:text-base">
                        {slide.description}
                      </p>
                    )}
                    {slide.ctaLabel && (
                      <a
                        href={slide.ctaHref ?? "#"}
                        className="mt-3 inline-flex items-center justify-center rounded-lg bg-brand-secondary px-4 py-2 text-xs font-semibold text-brand-dark transition-colors hover:opacity-90 sm:text-sm"
                      >
                        {slide.ctaLabel}
                      </a>
                    )}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Prev / Next arrows */}
      {slideCount > 1 && (
        <>
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous slide"
            className="absolute left-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-brand-dark/40 text-brand-bg opacity-0 backdrop-blur-sm transition-opacity duration-200 hover:bg-brand-dark/60 focus-visible:opacity-100 group-hover:opacity-100 sm:h-10 sm:w-10"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next slide"
            className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-brand-dark/40 text-brand-bg opacity-0 backdrop-blur-sm transition-opacity duration-200 hover:bg-brand-dark/60 focus-visible:opacity-100 group-hover:opacity-100 sm:h-10 sm:w-10"
          >
            <ChevronRight size={20} />
          </button>
        </>
      )}

      {/* Dot indicators */}
      {slideCount > 1 && (
        <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-2 sm:bottom-4">
          {slides.map((slide, index) => (
            <button
              key={slide.id ?? index}
              type="button"
              onClick={() => goTo(index)}
              aria-label={`Go to slide ${index + 1}`}
              aria-current={index === activeIndex}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === activeIndex
                  ? "w-6 bg-brand-secondary"
                  : "w-2 bg-brand-bg/50 hover:bg-brand-bg/80"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
