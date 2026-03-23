import React, { useState, useEffect } from "react";

const slides = [
  {
    badge: "World-Class Education",
    titleStart: "Shaping the",
    titleHighlight: "Leaders",
    titleEnd: "of Tomorrow",
    subtitle:
      "Experience a world-class education system designed to foster innovation, creativity, and academic excellence.",
    image:
      "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80",
  },
  {
    badge: "Future-Ready Skills",
    titleStart: "Building the",
    titleHighlight: "Innovators",
    titleEnd: "of the Future",
    subtitle:
      "Unlock your potential with cutting-edge programs crafted to prepare you for the challenges of tomorrow.",
    image:
      "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1200&q=80",
  },
  {
    badge: "Excellence in Learning",
    titleStart: "Empowering",
    titleHighlight: "Minds",
    titleEnd: "Across the Globe",
    subtitle:
      "Join a vibrant community of learners and educators committed to making a lasting impact on the world.",
    image:
      "https://images.unsplash.com/photo-1546410531-bb4caa6b424d?auto=format&fit=crop&w=1200&q=80",
  },
];

function Hero() {
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      goTo((current + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [current]);

  function goTo(idx) {
    if (animating || idx === current) return;
    setAnimating(true);

    setTimeout(() => {
      setCurrent(idx);
      setAnimating(false);
    }, 400);
  }

  const slide = slides[current];

  return (
    <section className="relative w-full min-h-screen overflow-hidden font-sans">
      <div
        className={`absolute inset-0 bg-cover bg-center transition-opacity duration-700 ${
          animating ? "opacity-0" : "opacity-100"
        }`}
        style={{ backgroundImage: `url(${slide.image})` }}
      />

      <div className="absolute inset-0 bg-gradient-to-r from-gray-900/90 via-gray-900/60 to-gray-900/20" />

      <div className="relative z-10 flex flex-col justify-center min-h-screen max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-24">
        <div
          className={`max-w-xl transition-all duration-500 ${
            animating
              ? "opacity-0 translate-y-4"
              : "opacity-100 translate-y-0"
          }`}
        >
          <span className="inline-block mb-4 px-3 py-1 text-xs font-semibold tracking-widest uppercase rounded-full bg-blue-600/20 text-blue-400 border border-blue-500/30">
            {slide.badge}
          </span>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight text-white mb-5">
            {slide.titleStart}{" "}
            <span className="text-blue-500">{slide.titleHighlight}</span>
            <br />
            {slide.titleEnd}
          </h1>

          <p className="text-gray-300 text-sm sm:text-base leading-relaxed mb-8 max-w-md">
            {slide.subtitle}
          </p>

          <div className="flex flex-wrap gap-4">
            <button className="flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 active:scale-95 text-white text-sm font-semibold rounded-md transition-all duration-200 shadow-lg shadow-blue-700/30">
              Join Now
            </button>
            <button className="px-6 py-3 bg-white/10 hover:bg-white/20 active:scale-95 text-white text-sm font-semibold rounded-md border border-white/30 backdrop-blur-sm transition-all duration-200">
              Learn More
            </button>
          </div>
        </div>

        <div className="absolute bottom-10 left-6 sm:left-10 lg:left-16 flex items-center gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              className={`transition-all duration-300 rounded-full ${
                i === current
                  ? "w-8 h-2 bg-blue-500"
                  : "w-2 h-2 bg-white/40 hover:bg-white/70"
              }`}
            />
          ))}
        </div>

        <div className="absolute bottom-10 right-6 sm:right-10 lg:right-16 text-white/40 text-xs font-mono tracking-widest select-none">
          {String(current + 1).padStart(2, "0")} / {String(
            slides.length
          ).padStart(2, "0")}
        </div>
      </div>
    </section>
    
  );
}export default Hero


