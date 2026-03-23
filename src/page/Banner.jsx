import { useState, useRef, useEffect, useCallback } from "react";

// ---------------------------------------------------------------------------
// Slide data – replace `bg` gradient with a real <img> src in production
// ---------------------------------------------------------------------------
const slides = [
  {
    id: 1,
    image: "https://img.freepik.com/free-vector/horizontal-sale-banner-template-world-book-day-celebration_23-2150184563.jpg?semt=ais_hybrid&w=740&q=80",
    badge: "B11.HOME",
    title: "Your Modern\nHomeBook Essentials",
    cta: "SHOP NOW",
    accent: "#e8ddd0",
  },
  {
    id: 2,
    image: "https://static.vecteezy.com/system/resources/thumbnails/021/916/224/small/promo-banner-with-stack-of-books-globe-inkwell-quill-plant-lantern-ebook-world-book-day-bookstore-bookshop-library-book-lover-bibliophile-education-for-poster-cover-advertising-vector.jpg",
    badge: "B11.STUDY",
    title: "Premium Book\nCollection",
    cta: "EXPLORE",
    accent: "#d6e4df",
  },
  {
    id: 3,
    image: "https://simages.ecampus.com/images/FAST/media/6575/Middlebury-Welcome-Hero-202495135613.png",
    badge: "B11.DECOR",
    title: "Refresh Your\nReading Space",
    cta: "DISCOVER",
    accent: "#dde0e8",
  },
];

// ---------------------------------------------------------------------------
// Arrow icons
// ---------------------------------------------------------------------------
const ChevronLeft = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
    strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
    <polyline points="15 18 9 12 15 6" />
  </svg>
);
const ChevronRight = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
    strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
    <polyline points="9 18 15 12 9 6" />
  </svg>
);

// Decorative cursor/arrow SVG (matches original)
const CursorDeco = () => (
  <svg viewBox="0 0 40 40" className="w-8 h-8 ml-1 opacity-70" fill="none">
    <path d="M8 8 L32 20 L18 22 L14 34 Z" fill="#555" />
  </svg>
);

// ---------------------------------------------------------------------------
// Main component
// ---------------------------------------------------------------------------
export default function Banner() {
  const [current, setCurrent] = useState(0);
  const [animDir, setAnimDir] = useState(null); // 'left' | 'right'
  const [isAnimating, setIsAnimating] = useState(false);
  const touchStartX = useRef(null);
  const touchStartY = useRef(null);
  const autoplayRef = useRef(null);
  const total = slides.length;

  const goTo = useCallback(
    (index, dir = "right") => {
      if (isAnimating) return;
      setAnimDir(dir);
      setIsAnimating(true);
      setTimeout(() => {
        setCurrent((index + total) % total);
        setIsAnimating(false);
        setAnimDir(null);
      }, 420);
    },
    [isAnimating, total]
  );

  const prev = () => goTo(current - 1, "left");
  const next = () => goTo(current + 1, "right");

  // Autoplay
  useEffect(() => {
    autoplayRef.current = setInterval(() => goTo(current + 1, "right"), 5000);
    return () => clearInterval(autoplayRef.current);
  }, [current, goTo]);

  // Touch / swipe
  const onTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  };
  const onTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    const dy = e.changedTouches[0].clientY - touchStartY.current;
    if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 40) {
      dx < 0 ? next() : prev();
    }
    touchStartX.current = null;
  };

  const slide = slides[current];

  return (
    <>
      {/* Google Fonts */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800&family=DM+Sans:wght@400;500;600&display=swap');

        .zando-slider * { box-sizing: border-box; }

        .slide-enter-right { animation: slideEnterRight 0.42s cubic-bezier(0.25,0.46,0.45,0.94) forwards; }
        .slide-enter-left  { animation: slideEnterLeft  0.42s cubic-bezier(0.25,0.46,0.45,0.94) forwards; }
        .slide-exit-right  { animation: slideExitRight  0.42s cubic-bezier(0.25,0.46,0.45,0.94) forwards; }
        .slide-exit-left   { animation: slideExitLeft   0.42s cubic-bezier(0.25,0.46,0.45,0.94) forwards; }

        @keyframes slideEnterRight {
          from { opacity:0; transform: translateX(6%); }
          to   { opacity:1; transform: translateX(0);  }
        }
        @keyframes slideEnterLeft {
          from { opacity:0; transform: translateX(-6%); }
          to   { opacity:1; transform: translateX(0);   }
        }
        @keyframes slideExitRight {
          from { opacity:1; transform: translateX(0);   }
          to   { opacity:0; transform: translateX(-6%); }
        }
        @keyframes slideExitLeft {
          from { opacity:1; transform: translateX(0);  }
          to   { opacity:0; transform: translateX(6%); }
        }

        .card-float {
          animation: cardFloat 0.5s cubic-bezier(0.34,1.56,0.64,1) forwards;
        }
        @keyframes cardFloat {
          from { opacity:0; transform: translateY(14px) scale(0.97); }
          to   { opacity:1; transform: translateY(0)    scale(1);    }
        }

        .dot-active { transition: width 0.35s ease; }

        .cta-btn {
          position: relative;
          overflow: hidden;
        }
        .cta-btn::after {
          content: '';
          position: absolute;
          inset: 0;
          background: rgba(0,0,0,0.06);
          opacity: 0;
          transition: opacity 0.2s;
        }
        .cta-btn:hover::after { opacity: 1; }
        .cta-btn:active { transform: scale(0.97); }
      `}</style>

      <section
        className="zando-slider relative w-full select-none"
        style={{ fontFamily: "'DM Sans', sans-serif" }}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        {/* ------------------------------------------------------------------ */}
        {/* Slide wrapper – fixed aspect ratio, full-width                      */}
        {/* ------------------------------------------------------------------ */}
        <div
          className="relative w-full overflow-hidden bg-[#c8b89a]"
          style={{ aspectRatio: "1200 / 360", maxHeight: "480px", minHeight: "180px" }}
        >
          {/* Background image */}
          <div
            key={`img-${current}`}
            className={`absolute inset-0 ${isAnimating ? (animDir === "right" ? "slide-exit-right" : "slide-exit-left") : ""}`}
          >
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover object-center"
              draggable={false}
            />
            {/* Subtle right-side vignette for card readability */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-black/20" />
          </div>

          {/* New slide entering */}
          {isAnimating && (
            <div
              className={`absolute inset-0 ${animDir === "right" ? "slide-enter-right" : "slide-enter-left"}`}
            >
              <img
                src={slides[(current + (animDir === "right" ? 1 : -1) + total) % total].image}
                alt=""
                className="w-full h-full object-cover object-center"
                draggable={false}
              />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-black/20" />
            </div>
          )}

          {/* ---------------------------------------------------------------- */}
          {/* Info card – bottom-right on desktop, bottom-center on mobile     */}
          {/* ---------------------------------------------------------------- */}
          <div
            key={`card-${current}`}
            className="card-float absolute bottom-4 right-4 sm:bottom-6 sm:right-8 md:bottom-8 md:right-10
                       w-[min(220px,52vw)] sm:w-64 md:w-72
                       rounded-xl sm:rounded-2xl shadow-2xl overflow-hidden"
            style={{ background: slide.accent }}
          >
            {/* Card inner */}
            <div className="px-4 py-3 sm:px-5 sm:py-4 md:px-6 md:py-5">
              {/* Badge */}
              <p
                className="text-[10px] sm:text-[11px] font-semibold tracking-[0.18em] text-gray-500 uppercase mb-1.5"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                {slide.badge.split(".").map((part, i) => (
                  <span key={i}>
                    {i === 0 ? <strong className="text-gray-800">{part}.</strong> : part}
                  </span>
                ))}
              </p>

              {/* Title */}
              <h2
                className="text-lg sm:text-xl md:text-2xl font-bold leading-tight text-gray-900 mb-3 sm:mb-4 whitespace-pre-line"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {slide.title}
              </h2>

              {/* CTA button */}
              <button
                className="cta-btn flex items-center gap-1 bg-white text-gray-900
                           text-[11px] sm:text-xs font-bold tracking-[0.15em] uppercase
                           px-4 py-2 sm:px-5 sm:py-2.5 rounded-lg shadow-sm
                           transition-transform duration-150 cursor-pointer"
              >
                {slide.cta}
                <CursorDeco />
              </button>
            </div>
          </div>

          {/* ---------------------------------------------------------------- */}
          {/* Arrow buttons – hidden on very small screens                     */}
          {/* ---------------------------------------------------------------- */}
          <button
            onClick={prev}
            aria-label="Previous"
            className="hidden sm:flex absolute left-3 md:left-5 top-1/2 -translate-y-1/2
                       w-9 h-9 md:w-10 md:h-10 items-center justify-center
                       rounded-full bg-white/80 hover:bg-white text-gray-800
                       shadow-lg transition-all duration-200 hover:scale-110 active:scale-95 z-10"
          >
            <ChevronLeft />
          </button>
          <button
            onClick={next}
            aria-label="Next"
            className="hidden sm:flex absolute right-3 md:right-5 top-1/2 -translate-y-1/2
                       w-9 h-9 md:w-10 md:h-10 items-center justify-center
                       rounded-full bg-white/80 hover:bg-white text-gray-800
                       shadow-lg transition-all duration-200 hover:scale-110 active:scale-95 z-10"
          >
            <ChevronRight />
          </button>
        </div>

        {/* ------------------------------------------------------------------ */}
        {/* Dot indicators + mobile arrows                                      */}
        {/* ------------------------------------------------------------------ */}
        <div className="flex items-center justify-center gap-3 mt-3 sm:mt-4">
          {/* Mobile prev */}
          <button
            onClick={prev}
            className="sm:hidden flex items-center justify-center w-7 h-7 rounded-full
                       bg-gray-100 text-gray-600 hover:bg-gray-200 transition-colors"
            aria-label="Previous"
          >
            <ChevronLeft />
          </button>

          {/* Dots */}
          <div className="flex items-center gap-1.5">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i, i > current ? "right" : "left")}
                aria-label={`Go to slide ${i + 1}`}
                className={`dot-active h-2 rounded-full transition-all duration-300
                  ${i === current
                    ? "w-6 bg-gray-800"
                    : "w-2 bg-gray-300 hover:bg-gray-400"
                  }`}
              />
            ))}
          </div>

          {/* Mobile next */}
          <button
            onClick={next}
            className="sm:flex hidden sm:items-center justify-center w-7 h-7 rounded-full
                       bg-gray-100 text-gray-600 hover:bg-gray-200 transition-colors sm:hidden"
            aria-label="Next"
          >
            <ChevronRight />
          </button>
          <button
            onClick={next}
            className="sm:hidden flex items-center justify-center w-7 h-7 rounded-full
                       bg-gray-100 text-gray-600 hover:bg-gray-200 transition-colors"
            aria-label="Next"
          >
            <ChevronRight />
          </button>
        </div>
      </section>
    </>
  );
}