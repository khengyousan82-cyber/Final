import { useState, useEffect, useRef } from "react";

// ---------------------------------------------------------------------------
// Animation hook – triggers when element enters viewport
// ---------------------------------------------------------------------------
function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

// ---------------------------------------------------------------------------
// Decorative book stack SVG
// ---------------------------------------------------------------------------
const BookStackSVG = () => (
  <svg viewBox="0 0 200 220" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Book 1 – bottom, dark green */}
    <rect x="20" y="175" width="160" height="32" rx="4" fill="#064e3b" />
    <rect x="20" y="175" width="16" height="32" rx="2" fill="#065f46" />
    <rect x="36" y="178" width="1.5" height="26" fill="#047857" opacity="0.5" />
    {/* Book 2 – medium emerald */}
    <rect x="28" y="140" width="148" height="38" rx="4" fill="#059669" />
    <rect x="28" y="140" width="16" height="38" rx="2" fill="#10b981" />
    <rect x="44" y="143" width="1.5" height="32" fill="#34d399" opacity="0.5" />
    <text x="62" y="163" fontFamily="Georgia, serif" fontSize="10" fill="white" opacity="0.8">Stories & Wonder</text>
    {/* Book 3 – light mint */}
    <rect x="16" y="105" width="155" height="38" rx="4" fill="#6ee7b7" />
    <rect x="16" y="105" width="16" height="38" rx="2" fill="#a7f3d0" />
    <rect x="32" y="108" width="1.5" height="32" fill="white" opacity="0.4" />
    <text x="46" y="128" fontFamily="Georgia, serif" fontSize="10" fill="#064e3b" opacity="0.9">Knowledge & Art</text>
    {/* Book 4 – cream/white */}
    <rect x="24" y="68" width="145" height="40" rx="4" fill="#f0fdf4" stroke="#a7f3d0" strokeWidth="1.5" />
    <rect x="24" y="68" width="16" height="40" rx="2" fill="#d1fae5" />
    <rect x="40" y="71" width="1.5" height="34" fill="#6ee7b7" opacity="0.6" />
    <text x="54" y="91" fontFamily="Georgia, serif" fontSize="10" fill="#065f46">The Green Chapter</text>
    {/* Bookmark ribbon on top book */}
    <rect x="140" y="55" width="8" height="30" rx="1" fill="#ef4444" />
    <polygon points="140,85 144,92 148,85" fill="#ef4444" />
    {/* Open book on top */}
    <ellipse cx="100" cy="52" rx="70" ry="16" fill="#f0fdf4" stroke="#6ee7b7" strokeWidth="1.5" />
    <path d="M30 52 Q100 36 170 52" stroke="#a7f3d0" strokeWidth="1" fill="none" />
    <line x1="100" y1="36" x2="100" y2="68" stroke="#a7f3d0" strokeWidth="1.5" />
    {/* Tiny stars/sparkles */}
    <circle cx="60" cy="22" r="2.5" fill="#fbbf24" />
    <circle cx="145" cy="18" r="1.5" fill="#fbbf24" />
    <circle cx="30" cy="35" r="1.5" fill="#fbbf24" />
    <path d="M170 30 L172 24 L174 30 L180 30 L175 34 L177 40 L172 36 L167 40 L169 34 L164 30 Z" fill="#fbbf24" />
  </svg>
);

// ---------------------------------------------------------------------------
// Stat card
// ---------------------------------------------------------------------------
const StatCard = ({ number, label, icon, delay }) => {
  const [ref, visible] = useInView();
  return (
    <div
      ref={ref}
      className="flex flex-col items-center p-5 sm:p-6 bg-white rounded-2xl shadow-sm border border-emerald-100
                 hover:shadow-md hover:-translate-y-1 transition-all duration-300"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(24px)",
        transition: `opacity 0.6s ease ${delay}ms, transform 0.6s ease ${delay}ms`,
      }}
    >
      <span className="text-3xl mb-1">{icon}</span>
      <span className="text-2xl sm:text-3xl font-bold text-emerald-800 mt-1">{number}</span>
      <span className="text-xs sm:text-sm text-emerald-600 text-center mt-1 font-medium">{label}</span>
    </div>
  );
};

// ---------------------------------------------------------------------------
// Team member card
// ---------------------------------------------------------------------------
const TeamCard = ({ name, role, emoji, bio, delay }) => {
  const [ref, visible] = useInView();
  return (
    <div
      ref={ref}
      className="bg-white rounded-2xl p-5 sm:p-6 border border-emerald-100 shadow-sm
                 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 text-center"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(30px)",
        transition: `opacity 0.6s ease ${delay}ms, transform 0.6s ease ${delay}ms`,
      }}
    >
      <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-emerald-100 flex items-center justify-center
                      text-3xl sm:text-4xl mx-auto mb-3 border-2 border-emerald-200">
        {emoji}
      </div>
      <h4 className="font-bold text-emerald-900 text-base sm:text-lg">{name}</h4>
      <p className="text-emerald-500 text-xs sm:text-sm font-semibold tracking-wide uppercase mt-0.5 mb-2">{role}</p>
      <p className="text-gray-500 text-xs sm:text-sm leading-relaxed">{bio}</p>
    </div>
  );
};

// ---------------------------------------------------------------------------
// Value card
// ---------------------------------------------------------------------------
const ValueCard = ({ icon, title, desc, delay }) => {
  const [ref, visible] = useInView();
  return (
    <div
      ref={ref}
      className="flex gap-4 p-4 sm:p-5 bg-emerald-50 rounded-xl border border-emerald-100
                 hover:bg-white hover:shadow-md transition-all duration-300"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateX(0)" : "translateX(-20px)",
        transition: `opacity 0.5s ease ${delay}ms, transform 0.5s ease ${delay}ms`,
      }}
    >
      <span className="text-2xl flex-shrink-0 mt-0.5">{icon}</span>
      <div>
        <h4 className="font-bold text-emerald-800 text-sm sm:text-base mb-1">{title}</h4>
        <p className="text-gray-500 text-xs sm:text-sm leading-relaxed">{desc}</p>
      </div>
    </div>
  );
};

// ---------------------------------------------------------------------------
// Main About Us Page
// ---------------------------------------------------------------------------
export default function AboutUs() {
  const [heroRef, heroVisible] = useInView(0.1);
  const [missionRef, missionVisible] = useInView(0.1);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,400;0,600;0,700;1,400&family=DM+Sans:wght@300;400;500;600&display=swap');

        .about-root { font-family: 'DM Sans', sans-serif; }
        .font-display { font-family: 'Lora', Georgia, serif; }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(30px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes floatBook {
          0%, 100% { transform: translateY(0px) rotate(-1deg); }
          50%       { transform: translateY(-10px) rotate(1deg); }
        }
        @keyframes shimmer {
          0%   { background-position: -200% center; }
          100% { background-position:  200% center; }
        }

        .animate-fadeup { animation: fadeUp 0.8s cubic-bezier(0.22,1,0.36,1) forwards; }
        .animate-fadeup-d1 { animation: fadeUp 0.8s 0.15s cubic-bezier(0.22,1,0.36,1) both; }
        .animate-fadeup-d2 { animation: fadeUp 0.8s 0.3s  cubic-bezier(0.22,1,0.36,1) both; }
        .animate-fadeup-d3 { animation: fadeUp 0.8s 0.45s cubic-bezier(0.22,1,0.36,1) both; }
        .float-book { animation: floatBook 5s ease-in-out infinite; }

        .gradient-text {
          background: linear-gradient(135deg, #065f46 0%, #059669 50%, #34d399 100%);
          background-size: 200% auto;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .leaf-bg {
          background-image: radial-gradient(circle at 10% 20%, rgba(167,243,208,0.3) 0%, transparent 50%),
                            radial-gradient(circle at 90% 80%, rgba(110,231,183,0.2) 0%, transparent 50%),
                            radial-gradient(circle at 50% 50%, rgba(209,250,229,0.15) 0%, transparent 70%);
        }

        .hero-bg {
          background: linear-gradient(135deg, #ecfdf5 0%, #d1fae5 40%, #a7f3d0 100%);
        }

        .timeline-dot::before {
          content: '';
          position: absolute;
          left: -5px;
          top: 6px;
          width: 10px;
          height: 10px;
          border-radius: 50%;
          background: #059669;
          border: 2px solid white;
          box-shadow: 0 0 0 2px #059669;
        }
      `}</style>

      <div className="about-root min-h-screen bg-white">

        {/* ================================================================ */}
        {/* HERO SECTION                                                      */}
        {/* ================================================================ */}
        <section className="hero-bg leaf-bg relative overflow-hidden">
          {/* Decorative circles */}
          <div className="absolute -top-16 -right-16 w-64 h-64 rounded-full bg-emerald-200/40 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-12 -left-12 w-48 h-48 rounded-full bg-emerald-300/30 blur-2xl pointer-events-none" />

          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-28">
            <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
              {/* Left – text */}
              <div ref={heroRef}>
                <span
                  className="inline-block text-xs font-semibold tracking-[0.2em] uppercase text-emerald-600
                             bg-emerald-100 px-3 py-1.5 rounded-full mb-4 animate-fadeup"
                >
                  Since 2008 · Phnom Penh, Cambodia
                </span>

                <h1
                  className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-5 animate-fadeup-d1"
                  style={{ opacity: 0 }}
                >
                  <span className="gradient-text">Every Page</span>
                  <br />
                  <span className="text-emerald-900">Holds a World</span>
                </h1>

                <p
                  className="text-base sm:text-lg text-gray-600 leading-relaxed mb-8 max-w-lg animate-fadeup-d2"
                  style={{ opacity: 0 }}
                >
                  Green Chapter Bookstore is a sanctuary for curious minds — a place where the smell
                  of paper mingles with the aroma of fresh coffee, and where every shelf holds an
                  adventure waiting to begin.
                </p>

                <div className="flex flex-wrap gap-3 animate-fadeup-d3" style={{ opacity: 0 }}>
                  <button
                    className="bg-emerald-700 hover:bg-emerald-800 text-white font-semibold
                               px-6 py-3 rounded-xl transition-all duration-200 hover:-translate-y-0.5
                               shadow-lg shadow-emerald-200 text-sm sm:text-base"
                  >
                    Browse Our Collection
                  </button>
                  <button
                    className="border-2 border-emerald-300 text-emerald-700 font-semibold
                               px-6 py-3 rounded-xl hover:bg-emerald-50 transition-all duration-200
                               text-sm sm:text-base"
                  >
                    Find Us
                  </button>
                </div>
              </div>

              {/* Right – floating book illustration */}
              <div className="flex justify-center lg:justify-end">
                <div className="float-book w-48 h-52 sm:w-64 sm:h-72 lg:w-80 lg:h-88">
                  <BookStackSVG />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================ */}
        {/* STATS                                                             */}
        {/* ================================================================ */}
        <section className="bg-white py-10 sm:py-14 border-b border-emerald-50">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
              <StatCard number="50,000+" label="Books in Store" icon="📚" delay={0} />
              <StatCard number="15+"     label="Years of Stories" icon="🕰️" delay={100} />
              <StatCard number="120+"    label="Happy Regulars Daily" icon="☕" delay={200} />
              <StatCard number="8"       label="Expert Curators" icon="🌿" delay={300} />
            </div>
          </div>
        </section>

        {/* ================================================================ */}
        {/* OUR STORY                                                         */}
        {/* ================================================================ */}
        <section className="py-14 sm:py-20 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">

              {/* Timeline */}
              <div>
                <span className="text-xs font-semibold tracking-[0.18em] uppercase text-emerald-500 mb-2 block">
                  Our Journey
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-emerald-900 mb-8">
                  A Story Written<br />in Chapters
                </h2>

                <div className="space-y-7 border-l-2 border-emerald-200 pl-6">
                  {[
                    { year: "2008", title: "The First Page", desc: "Founded in a tiny shophouse on Street 240, with just 800 books, a reading nook, and a dream." },
                    { year: "2013", title: "A New Chapter", desc: "Moved to our current three-floor home in BKK1 and added a café corner serving locally sourced Cambodian coffee." },
                    { year: "2018", title: "Community Blooms", desc: "Launched weekly author talks, children's storytelling hours, and a book club that now has over 400 active members." },
                    { year: "2024", title: "Growing Greener", desc: "Expanded to include an online store and began a book-recycling programme to give every story a second life." },
                  ].map((item, i) => (
                    <div key={i} className="relative timeline-dot">
                      <p className="text-xs font-bold text-emerald-400 tracking-widest mb-0.5">{item.year}</p>
                      <h4 className="font-display font-semibold text-emerald-800 text-base sm:text-lg mb-1">{item.title}</h4>
                      <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Mission text + image */}
              <div ref={missionRef}>
                {/* Store photo placeholder */}
                <div
                  className="w-full rounded-2xl overflow-hidden mb-8 shadow-lg"
                  style={{ aspectRatio: "4/3" }}
                >
                  <img
                    src="https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=800&q=80"
                    alt="Inside Green Chapter Bookstore"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>

                {/* Pull quote */}
                <blockquote
                  className="border-l-4 border-emerald-400 pl-5 py-1 mb-6"
                  style={{
                    opacity: missionVisible ? 1 : 0,
                    transform: missionVisible ? "translateX(0)" : "translateX(20px)",
                    transition: "opacity 0.7s ease 0.2s, transform 0.7s ease 0.2s",
                  }}
                >
                  <p className="font-display italic text-lg sm:text-xl text-emerald-800 leading-relaxed">
                    "We don't just sell books — we cultivate the habit of wondering."
                  </p>
                  <cite className="text-sm text-emerald-500 mt-2 block not-italic font-semibold">
                    — Sophea Nhem, Founder
                  </cite>
                </blockquote>

                <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                  Green Chapter was born from a simple belief: that books are seeds. Plant the right one
                  in the right reader, and something extraordinary grows. Our curators handpick every
                  title, from Nobel Prize literature to the best local Khmer voices, so your next
                  great read is always one shelf away.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================ */}
        {/* VALUES                                                            */}
        {/* ================================================================ */}
        <section className="py-14 sm:py-20 bg-emerald-50/60 leaf-bg">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10 sm:mb-14">
              <span className="text-xs font-semibold tracking-[0.18em] uppercase text-emerald-500 mb-2 block">
                What We Stand For
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-emerald-900">
                Our Core Values
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 gap-4 sm:gap-5 max-w-3xl mx-auto">
              <ValueCard
                icon="🌱"
                title="Curiosity First"
                desc="We believe the best bookstore is one that makes you reach for a book you'd never considered before."
                delay={0}
              />
              <ValueCard
                icon="🤝"
                title="Community Rooted"
                desc="From school reading drives to local author events, we invest deeply in the readers around us."
                delay={100}
              />
              <ValueCard
                icon="♻️"
                title="Sustainably Bound"
                desc="Our book-swap programme and eco-packaging mean every purchase treads a little lighter on the earth."
                delay={200}
              />
              <ValueCard
                icon="✨"
                title="Joy in Discovery"
                desc="Every visit should feel like a treasure hunt. Our curators rearrange shelves weekly to spark new finds."
                delay={300}
              />
            </div>
          </div>
        </section>

        {/* ================================================================ */}
        {/* TEAM                                                              */}
        {/* ================================================================ */}
        <section className="py-14 sm:py-20 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10 sm:mb-14">
              <span className="text-xs font-semibold tracking-[0.18em] uppercase text-emerald-500 mb-2 block">
                The People Behind the Pages
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-emerald-900">
                Meet Our Team
              </h2>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
              <TeamCard
                name="Sophea Nhem"
                role="Founder & Curator"
                emoji="📖"
                bio="Literature graduate who traded a corporate life for the smell of old paper and hasn't looked back since."
                delay={0}
              />
              <TeamCard
                name="Dara Chea"
                role="Head of Fiction"
                emoji="🖊️"
                bio="Aspiring novelist by night, relentless recommender of underrated debuts by day."
                delay={100}
              />
              <TeamCard
                name="Maly Pov"
                role="Children's Section"
                emoji="🌈"
                bio="Former primary school teacher with a gift for matching every young reader with their perfect first chapter book."
                delay={200}
              />
              <TeamCard
                name="Vichea Ros"
                role="Café & Events"
                emoji="☕"
                bio="Barista, event planner, and the reason our author nights always sell out within the hour."
                delay={300}
              />
            </div>
          </div>
        </section>

        {/* ================================================================ */}
        {/* VISIT US CTA                                                      */}
        {/* ================================================================ */}
        <section className="py-14 sm:py-20 bg-gradient-to-br from-emerald-700 to-emerald-900 relative overflow-hidden">
          {/* Decorative blobs */}
          <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-emerald-600/40 blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-48 h-48 rounded-full bg-emerald-800/50 blur-2xl pointer-events-none" />

          <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center relative z-10">
            <span className="text-emerald-300 text-xs font-semibold tracking-[0.2em] uppercase mb-3 block">
              You're Always Welcome
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight mb-5">
              Come Find Your<br />Next Favourite Book
            </h2>
            <p className="text-emerald-200 text-base sm:text-lg mb-8 leading-relaxed">
              Visit us in BKK1, Phnom Penh — Monday to Sunday, 9 am to 9 pm.
              Bring a friend, or just bring your curiosity.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button
                className="bg-white text-emerald-800 font-bold px-7 py-3.5 rounded-xl
                           hover:bg-emerald-50 transition-all duration-200 hover:-translate-y-0.5
                           shadow-xl text-sm sm:text-base"
              >
                📍 Get Directions
              </button>
              <button
                className="border-2 border-emerald-400 text-white font-semibold px-7 py-3.5 rounded-xl
                           hover:bg-emerald-700/50 transition-all duration-200
                           text-sm sm:text-base"
              >
                📅 Upcoming Events
              </button>
            </div>
          </div>
        </section>

        {/* ================================================================ */}
        {/* FOOTER STRIP                                                      */}
        {/* ================================================================ */}
        <footer className="bg-emerald-950 py-6 px-4 text-center">
          <p className="font-display text-emerald-400 text-sm italic">
            "A reader lives a thousand lives before he dies." — George R.R. Martin
          </p>
          <p className="text-emerald-700 text-xs mt-2">
            © {new Date().getFullYear()} Green Chapter Bookstore · Phnom Penh, Cambodia
          </p>
        </footer>

      </div>
    </>
  );
}