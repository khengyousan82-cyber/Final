import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { Search, ShoppingCart, User, Menu, X, BookOpen, ChevronDown } from "lucide-react";

export default function Header() {
  const [menuOpen, setMenuOpen]     = useState(false);
  const [scrolled, setScrolled]     = useState(false);
  const [scrollDir, setScrollDir]   = useState("up");
  const [searchOpen, setSearchOpen] = useState(false);
  const [cartCount]                 = useState(3);
  const [cartPulse, setCartPulse]   = useState(false);
  const lastScrollY                 = useRef(0);
  const searchRef                   = useRef(null);
  const location                    = useLocation();

  // ── Scroll direction + shrink effect ──────────────────────────────────────
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 20);
      setScrollDir(y > lastScrollY.current && y > 80 ? "down" : "up");
      lastScrollY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // ── Close menu on desktop resize ──────────────────────────────────────────
  useEffect(() => {
    const onResize = () => { if (window.innerWidth >= 1024) setMenuOpen(false); };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // ── Lock body scroll when mobile menu is open ─────────────────────────────
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  // ── Close menu when route changes ─────────────────────────────────────────
  useEffect(() => { setMenuOpen(false); }, [location.pathname]);

  // ── Auto-focus search input ───────────────────────────────────────────────
  useEffect(() => {
    if (searchOpen) searchRef.current?.focus();
  }, [searchOpen]);

  // ── Cart pulse animation trigger ──────────────────────────────────────────
  useEffect(() => {
    setCartPulse(true);
    const t = setTimeout(() => setCartPulse(false), 600);
    return () => clearTimeout(t);
  }, [cartCount]);

  const navLinks = [
    { to: "/",           label: "Home" },
    { to: "/best-seller",label: "Best Seller" },
    { to: "/categories", label: "Categories" },
    { to: "/contact-us", label: "Contact Us" },
    { to: "/about-us",   label: "About Us" },
  ];

  const isActive = (to) =>
    to === "/" ? location.pathname === "/" : location.pathname.startsWith(to);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Lora:wght@600;700&family=DM+Sans:wght@400;500;600&display=swap');

        /* ── Scroll-hide ── */
        .header-root { font-family: 'DM Sans', sans-serif; }

        /* ── Header slide-up when scrolling down ── */
        .header-hide  { transform: translateY(-100%); }
        .header-show  { transform: translateY(0); }

        /* ── Glassmorphism when scrolled ── */
        .header-glass {
          background: rgba(236,253,245,0.85) !important;
          backdrop-filter: blur(18px);
          -webkit-backdrop-filter: blur(18px);
          box-shadow: 0 4px 24px rgba(5,150,105,0.10), 0 1px 0 rgba(5,150,105,0.08);
        }
        .header-solid {
          background: #d1fae5;
          box-shadow: 0 2px 0 rgba(5,150,105,0.08);
        }

        /* ── Logo spin on hover ── */
        .logo-wrap:hover .logo-icon { transform: rotate(12deg) scale(1.08); }
        .logo-icon { transition: transform .35s cubic-bezier(.34,1.56,.64,1); }

        /* ── Nav underline ── */
        .nav-link { position: relative; }
        .nav-link::after {
          content: '';
          position: absolute;
          bottom: -3px; left: 0; right: 0;
          height: 2px;
          background: #059669;
          border-radius: 2px;
          transform: scaleX(0);
          transform-origin: center;
          transition: transform .25s ease;
        }
        .nav-link:hover::after,
        .nav-link.active::after { transform: scaleX(1); }

        /* ── Search expand ── */
        .search-expand {
          width: 0; padding: 0; border-color: transparent;
          transition: width .35s cubic-bezier(.4,0,.2,1), padding .25s, border-color .25s;
        }
        .search-expand.open {
          width: 160px; padding: 0 12px;
          border-color: #6ee7b7;
        }
        @media (min-width: 1024px) {
          .search-expand.open { width: 200px; }
        }

        /* ── Cart badge ── */
        @keyframes cartBounce {
          0%,100% { transform: scale(1); }
          40%      { transform: scale(1.35); }
          70%      { transform: scale(0.9); }
        }
        .cart-pulse { animation: cartBounce .6s ease; }

        /* ── Mobile menu ── */
        .mobile-drawer {
          transition: transform .32s cubic-bezier(.4,0,.2,1), opacity .32s;
        }
        .mobile-drawer.open  { transform: translateY(0); opacity: 1; pointer-events: auto; }
        .mobile-drawer.closed { transform: translateY(-8px); opacity: 0; pointer-events: none; }

        .mobile-link {
          position: relative;
          overflow: hidden;
        }
        .mobile-link::before {
          content:'';
          position:absolute;
          inset:0;
          background: linear-gradient(90deg,#d1fae5,transparent);
          transform: translateX(-100%);
          transition: transform .25s ease;
        }
        .mobile-link:hover::before,
        .mobile-link.active::before { transform: translateX(0); }

        /* ── Ripple button ── */
        .icon-btn {
          position: relative; overflow: hidden;
          transition: background .2s, transform .15s;
        }
        .icon-btn:active { transform: scale(.9); }
        .icon-btn::after {
          content:'';
          position:absolute;
          inset:0;
          background: radial-gradient(circle, rgba(5,150,105,.18) 0%, transparent 70%);
          opacity:0;
          transition: opacity .3s;
        }
        .icon-btn:hover::after { opacity:1; }

        /* ── Staggered mobile nav items ── */
        @keyframes slideInLeft {
          from { opacity:0; transform: translateX(-18px); }
          to   { opacity:1; transform: none; }
        }
        .nav-stagger { opacity:0; animation: slideInLeft .3s ease forwards; }

        /* ── Progress bar ── */
        @keyframes progressGrow {
          from { transform: scaleX(0); }
        }
        .scroll-progress {
          position: fixed;
          bottom: 0; left: 0;
          height: 2px;
          background: linear-gradient(90deg, #059669, #34d399);
          transform-origin: left;
          transition: transform .1s linear;
          z-index: 9999;
        }
      `}</style>

      {/* ── Scroll Progress Bar ────────────────────────────────────────────── */}
      <ScrollProgress />

      {/* ══════════════════════════════════════════════════════════════════════
          HEADER
      ══════════════════════════════════════════════════════════════════════ */}
      <header
        className={`header-root fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out
          ${scrollDir === "down" && scrolled ? "header-hide" : "header-show"}
          ${scrolled ? "header-glass h-14" : "header-solid h-16"}
        `}
      >
        <div className="max-w-7xl mx-auto h-full flex items-center justify-between px-4 sm:px-6 lg:px-10">

          {/* ── Logo ─────────────────────────────────────────────────────── */}
          <Link to="/" className="logo-wrap flex items-center gap-2.5 flex-shrink-0 group" aria-label="Green Chapter Home">
            <div className="logo-icon relative w-9 h-9 sm:w-10 sm:h-10 rounded-xl overflow-hidden
                            border-2 border-emerald-300 shadow-md shadow-emerald-100 bg-white flex items-center justify-center">
              <BookOpen className="w-5 h-5 text-emerald-700" strokeWidth={2.5} />
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-100/60 to-transparent pointer-events-none" />
            </div>
            <div className="hidden sm:block">
              <p className="text-sm font-bold text-emerald-900 leading-none" style={{ fontFamily: "'Lora', serif" }}>
                B11
              </p>
              <p className="text-[10px] text-emerald-500 font-medium tracking-widest uppercase leading-none mt-0.5">
                Bookstore
              </p>
            </div>
          </Link>

          {/* ── Desktop Nav ───────────────────────────────────────────────── */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.map(({ to, label }) => (
              <Link
                key={to}
                to={to}
                className={`nav-link px-3 py-1.5 text-sm font-semibold rounded-lg transition-colors duration-200
                  ${isActive(to)
                    ? "active text-emerald-700 bg-emerald-100"
                    : "text-gray-700 hover:text-emerald-700 hover:bg-emerald-50"
                  }`}
              >
                {label}
              </Link>
            ))}
          </nav>

          {/* ── Right Actions ─────────────────────────────────────────────── */}
          <div className="flex items-center gap-1 sm:gap-2">

            {/* Expanding search */}
            <div className="hidden sm:flex items-center h-9 rounded-xl border overflow-hidden bg-white/70
                            transition-all duration-300 focus-within:shadow-md focus-within:shadow-emerald-100">
              <Link to="/search"
                ref={searchRef}
                type="text"
                placeholder="Search books…"
                onFocus={() => setSearchOpen(true)}
                onBlur={() => setSearchOpen(false)}
                className={`search-expand h-full bg-transparent outline-none text-sm text-gray-700
                            placeholder-gray-400 ${searchOpen ? "open" : ""}`}
              />
              <button className="flex-shrink-0 w-9 h-9 flex items-center justify-center text-emerald-600
                                 hover:text-emerald-800 transition-colors">
                <Search className="w-4 h-4" />
              </button>
            </div>

            {/* Cart */}
            <button className="icon-btn relative flex items-center justify-center h-9 w-9 rounded-xl
                               hover:bg-emerald-100 transition-colors duration-200">
              <ShoppingCart className={`w-5 h-5 text-gray-700 ${cartPulse ? "cart-pulse" : ""}`} />
              {cartCount > 0 && (
                <span className="absolute top-1 right-1 bg-red-500 text-white text-[9px] font-extrabold
                                 rounded-full w-4 h-4 flex items-center justify-center leading-none shadow">
                  {cartCount}
                </span>
              )}
            </button>

            {/* User */}
            <Link to="/login" className="icon-btn hidden sm:flex items-center justify-center h-9 w-9 rounded-xl
                               hover:bg-emerald-100 transition-colors duration-200">
              <User className="w-5 h-5 text-gray-700" />
            </Link>

            {/* Hamburger */}
            <button
              onClick={() => setMenuOpen(prev => !prev)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              className="icon-btn lg:hidden flex items-center justify-center h-9 w-9 rounded-xl
                         hover:bg-emerald-100 transition-colors duration-200"
            >
              <span className={`transition-transform duration-300 ${menuOpen ? "rotate-90" : "rotate-0"}`}>
                {menuOpen
                  ? <X className="w-5 h-5 text-emerald-700" />
                  : <Menu className="w-5 h-5 text-gray-700" />
                }
              </span>
            </button>
          </div>
        </div>

        {/* ── Thin bottom accent line ──────────────────────────────────────── */}
        <div className={`absolute bottom-0 left-0 right-0 h-px transition-opacity duration-300
          bg-gradient-to-r from-transparent via-emerald-300 to-transparent
          ${scrolled ? "opacity-80" : "opacity-0"}`} />
      </header>

      {/* ── Spacer so content isn't hidden behind fixed header ─────────────── */}
      <div className="h-16" aria-hidden="true" />

      {/* ══════════════════════════════════════════════════════════════════════
          MOBILE / TABLET MENU
      ══════════════════════════════════════════════════════════════════════ */}
      <div
        className={`lg:hidden fixed z-40 transition-all duration-300
          ${menuOpen ? "inset-0 visible" : "inset-0 invisible"}`}
      >
        {/* Backdrop */}
        <div
          onClick={() => setMenuOpen(false)}
          className={`absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-300
            ${menuOpen ? "opacity-100" : "opacity-0"}`}
        />

        {/* Drawer */}
        <div
          className={`mobile-drawer absolute top-14 sm:top-16 left-0 right-0
                      bg-white/95 backdrop-blur-xl border-b border-emerald-200
                      shadow-xl shadow-emerald-100/50 rounded-b-2xl overflow-hidden
                      ${menuOpen ? "open" : "closed"}`}
        >
          {/* Mobile search */}
          <div className="sm:hidden flex items-center mx-4 mt-4 h-11 rounded-xl border border-emerald-200
                          px-3 gap-2 bg-emerald-50 focus-within:ring-2 focus-within:ring-emerald-300 focus-within:bg-white transition-all">
            <Search className="w-4 h-4 text-emerald-500 flex-shrink-0" />
            <input
              type="text"
              placeholder="Search books…"
              className="flex-1 bg-transparent outline-none text-sm text-gray-700 placeholder-gray-400"
            />
          </div>

          {/* Nav links */}
          <nav className="flex flex-col py-3 px-2">
            {navLinks.map(({ to, label }, i) => (
              <Link
                key={to}
                to={to}
                onClick={() => setMenuOpen(false)}
                className={`mobile-link nav-stagger flex items-center justify-between px-4 py-3.5 rounded-xl
                            text-sm font-semibold transition-colors duration-150 mb-0.5
                            ${isActive(to)
                              ? "active text-emerald-700 bg-emerald-100"
                              : "text-gray-700 hover:text-emerald-700"
                            }`}
                style={{ animationDelay: menuOpen ? `${i * 55}ms` : "0ms" }}
              >
                <span>{label}</span>
                {isActive(to) && (
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 flex-shrink-0" />
                )}
              </Link>
            ))}
          </nav>

          {/* Mobile user row */}
          <div className="sm:hidden flex items-center justify-between mx-4 mb-4 mt-1 pt-3 border-t border-emerald-100">
            <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-700 text-white
                               text-sm font-semibold hover:bg-emerald-800 transition-colors">
              <User className="w-4 h-4" /> Sign In
            </button>
            <div className="text-xs text-gray-400">Green Chapter · RUPP, Phnom Penh</div>
          </div>
        </div>
      </div>
    </>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Scroll progress bar
// ─────────────────────────────────────────────────────────────────────────────
function ScrollProgress() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const update = () => {
      const scrollTop = window.scrollY;
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docH > 0 ? scrollTop / docH : 0);
    };
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return (
    <div
      className="scroll-progress w-full"
      style={{ transform: `scaleX(${progress})` }}
      aria-hidden="true"
    />
  );
}