import { useState, useRef, useEffect } from "react";

const EM = {
  150: "#b8f5d8",
  400: "#34d399",
  600: "#059669",
  glow: "rgba(52,211,153,0.22)",
  focusBorder: "rgba(52,211,153,0.8)",
  focusShadow: "rgba(52,211,153,0.15)",
};

const SUGGESTIONS = [
  { icon: "🔥", label: "Trending: React 19 features" },
  { icon: "🌿", label: "Tailwind CSS v4 release" },
  { icon: "🚀", label: "Next.js App Router guide" },
  { icon: "💡", label: "TypeScript best practices" },
  { icon: "🎨", label: "UI design systems 2025" },
  { icon: "⚡", label: "Vite vs Webpack comparison" },
  { icon: "🔐", label: "Authentication with JWT" },
  { icon: "📦", label: "State management libraries" },
];

const TAGS = ["React", "Tailwind", "Next.js", "TypeScript", "Node.js", "GraphQL", "Prisma", "Bun"];

const SearchIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
);

const CloseIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

const MicIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
    <path d="M19 10v2a7 7 0 0 1-14 0v-2" /><line x1="12" y1="19" x2="12" y2="23" /><line x1="8" y1="23" x2="16" y2="23" />
  </svg>
);

const FilterIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="4" y1="6" x2="20" y2="6" /><line x1="8" y1="12" x2="16" y2="12" /><line x1="11" y1="18" x2="13" y2="18" />
  </svg>
);

export default function SearchLabel() {
  const [query, setQuery]           = useState("");
  const [focused, setFocused]       = useState(false);
  const [activeTag, setActiveTag]   = useState(null);
  const [submitted, setSubmitted]   = useState(false);
  const [micActive, setMicActive]   = useState(false);
  const inputRef                    = useRef(null);
  const containerRef                = useRef(null);

  const filtered = query.trim()
    ? SUGGESTIONS.filter(s => s.label.toLowerCase().includes(query.toLowerCase()))
    : SUGGESTIONS;

  const showDropdown = focused && (query.length > 0 ? filtered.length > 0 : true);

  const handleSelect = (label) => {
    setQuery(label);
    setFocused(false);
    setSubmitted(false);
    inputRef.current?.blur();
  };

  const handleSubmit = (e) => {
    e?.preventDefault();
    if (!query.trim()) return;
    setSubmitted(true);
    setFocused(false);
  };

  const handleClear = () => {
    setQuery("");
    setSubmitted(false);
    inputRef.current?.focus();
  };

  // Close dropdown on outside click
  useEffect(() => {
    const handler = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setFocused(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-start px-4 pt-16 pb-20 sm:px-6 lg:px-8"
      style={{
        background: "linear-gradient(135deg, #022c22, #064e3b, #052e16)",
        fontFamily: "'DM Sans', sans-serif",
      }}
    >
      {/* Blobs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute rounded-full blur-3xl opacity-20"
          style={{ width: 500, height: 500, top: -150, left: -150, background: "#065f46" }} />
        <div className="absolute rounded-full blur-3xl opacity-15"
          style={{ width: 350, height: 350, bottom: -100, right: -80, background: EM[400] }} />
      </div>

      {/* Header */}
      <div className="relative text-center mb-10 sm:mb-12">
        <div className="flex justify-center mb-4">
          <span
            className="px-3 py-1 rounded-full text-xs font-semibold tracking-widest uppercase"
            style={{ background: "rgba(184,245,216,0.1)", color: EM[150], border: "1px solid rgba(184,245,216,0.2)" }}
          >
            Discover
          </span>
        </div>
        <h1
          className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-tight"
          style={{ letterSpacing: "-1.5px" }}
        >
          Find anything,{" "}
          <span style={{ color: EM[150] }}>instantly.</span>
        </h1>
        <p className="mt-3 text-sm sm:text-base" style={{ color: "rgba(255,255,255,0.4)" }}>
          Search across docs, guides, components & more
        </p>
      </div>

      {/* Search container */}
      <div ref={containerRef} className="relative w-full max-w-2xl">

        {/* Input wrapper */}
        <form onSubmit={handleSubmit}>
          <div
            className="flex items-center gap-3 px-4 sm:px-5 py-3 sm:py-3.5 rounded-2xl transition-all duration-300"
            style={{
              background: "rgba(255,255,255,0.05)",
              backdropFilter: "blur(20px)",
              border: focused
                ? `1.5px solid ${EM.focusBorder}`
                : "1.5px solid rgba(184,245,216,0.12)",
              boxShadow: focused
                ? `0 0 0 4px ${EM.focusShadow}, 0 8px 40px rgba(0,0,0,0.3)`
                : "0 4px 24px rgba(0,0,0,0.2)",
            }}
          >
            {/* Search icon */}
            <span style={{ color: focused ? EM[400] : "rgba(184,245,216,0.35)", transition: "color 0.2s" }}>
              <SearchIcon />
            </span>

            {/* Input */}
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => { setQuery(e.target.value); setSubmitted(false); }}
              onFocus={() => setFocused(true)}
              placeholder="Search components, guides, tags…"
              className="flex-1 bg-transparent outline-none text-sm sm:text-base text-white min-w-0"
              style={{ caretColor: EM[400] }}
            />

            {/* Mic button */}
            <button
              type="button"
              onClick={() => setMicActive(!micActive)}
              className="flex-shrink-0 p-1.5 rounded-lg transition-all duration-200 hover:scale-110 active:scale-95 hidden sm:flex items-center justify-center"
              style={{
                color: micActive ? EM[150] : "rgba(184,245,216,0.35)",
                background: micActive ? "rgba(184,245,216,0.1)" : "transparent",
              }}
              title="Voice search"
            >
              <MicIcon />
              {micActive && (
                <span className="absolute w-2 h-2 rounded-full animate-ping"
                  style={{ background: EM[400], top: 6, right: 6 }} />
              )}
            </button>

            {/* Clear button */}
            {query && (
              <button
                type="button"
                onClick={handleClear}
                className="flex-shrink-0 p-1.5 rounded-lg transition-all duration-200 hover:scale-110 active:scale-95"
                style={{ color: "rgba(184,245,216,0.45)", background: "rgba(184,245,216,0.06)" }}
              >
                <CloseIcon />
              </button>
            )}

            {/* Search button */}
            <button
              type="submit"
              className="flex-shrink-0 flex items-center gap-1.5 px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 hover:scale-[1.03] active:scale-95"
              style={{
                background: `linear-gradient(135deg, ${EM[150]}, ${EM[400]})`,
                color: "#022c22",
                boxShadow: `0 2px 12px ${EM.glow}`,
              }}
            >
              <span className="hidden sm:inline">Search</span>
              <SearchIcon />
            </button>
          </div>
        </form>

        {/* Dropdown */}
        {showDropdown && (
          <div
            className="absolute left-0 right-0 mt-2 rounded-2xl overflow-hidden z-50"
            style={{
              background: "rgba(2,44,34,0.95)",
              backdropFilter: "blur(24px)",
              border: "1px solid rgba(184,245,216,0.12)",
              boxShadow: "0 16px 48px rgba(0,0,0,0.4)",
            }}
          >
            {/* Section label */}
            <div className="px-4 pt-3 pb-1">
              <span className="text-xs font-semibold tracking-widest uppercase"
                style={{ color: "rgba(184,245,216,0.35)" }}>
                {query ? "Results" : "Trending"}
              </span>
            </div>

            {filtered.map((s, i) => (
              <button
                key={i}
                type="button"
                onClick={() => handleSelect(s.label)}
                className="w-full flex items-center gap-3 px-4 py-2.5 text-left text-sm transition-all duration-150"
                style={{ color: "rgba(255,255,255,0.8)" }}
                onMouseEnter={e => e.currentTarget.style.background = "rgba(184,245,216,0.07)"}
                onMouseLeave={e => e.currentTarget.style.background = "transparent"}
              >
                <span className="text-base">{s.icon}</span>
                <span className="flex-1 truncate">{s.label}</span>
                <span style={{ color: "rgba(184,245,216,0.25)", fontSize: 11 }}>↵</span>
              </button>
            ))}

            {query && filtered.length === 0 && (
              <div className="px-4 py-5 text-sm text-center" style={{ color: "rgba(255,255,255,0.35)" }}>
                No results for "<span style={{ color: EM[150] }}>{query}</span>"
              </div>
            )}

            {/* Filter row */}
            <div className="flex items-center gap-2 px-4 py-3 mt-1"
              style={{ borderTop: "1px solid rgba(184,245,216,0.08)" }}>
              <FilterIcon style={{ color: "rgba(184,245,216,0.3)" }} />
              <span className="text-xs" style={{ color: "rgba(184,245,216,0.35)" }}>Filter by:</span>
              {["All", "Docs", "Components", "Guides"].map(f => (
                <button key={f} type="button"
                  className="text-xs px-2.5 py-1 rounded-lg transition-all duration-150"
                  style={{
                    background: f === "All" ? "rgba(184,245,216,0.12)" : "transparent",
                    color: f === "All" ? EM[150] : "rgba(184,245,216,0.4)",
                    border: "1px solid rgba(184,245,216,0.1)",
                  }}>
                  {f}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Tag pills */}
      <div className="relative w-full max-w-2xl mt-5">
        <div className="flex flex-wrap gap-2 justify-center">
          {TAGS.map(tag => (
            <button
              key={tag}
              type="button"
              onClick={() => {
                setActiveTag(activeTag === tag ? null : tag);
                setQuery(activeTag === tag ? "" : tag);
                inputRef.current?.focus();
              }}
              className="px-3 py-1.5 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 hover:scale-105 active:scale-95"
              style={{
                background: activeTag === tag ? `rgba(184,245,216,0.15)` : "rgba(255,255,255,0.04)",
                border: activeTag === tag ? `1px solid ${EM.focusBorder}` : "1px solid rgba(184,245,216,0.1)",
                color: activeTag === tag ? EM[150] : "rgba(255,255,255,0.5)",
                boxShadow: activeTag === tag ? `0 0 12px ${EM.focusShadow}` : "none",
              }}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      {/* Result state */}
      {submitted && query && (
        <div
          className="relative w-full max-w-2xl mt-8 rounded-2xl px-6 py-5"
          style={{
            background: "rgba(184,245,216,0.05)",
            border: "1px solid rgba(184,245,216,0.12)",
            backdropFilter: "blur(16px)",
          }}
        >
          <div className="flex items-center gap-3 mb-1">
            <span className="text-lg">🔍</span>
            <span className="text-sm font-semibold" style={{ color: EM[150] }}>
              Showing results for
            </span>
          </div>
          <p className="text-white text-xl font-bold" style={{ letterSpacing: "-0.3px" }}>"{query}"</p>
          <p className="text-xs mt-2" style={{ color: "rgba(255,255,255,0.35)" }}>
            42 results found · 0.012s
          </p>
        </div>
      )}

      {/* Keyboard hint */}
      <p className="relative mt-8 text-xs text-center hidden sm:block" style={{ color: "rgba(255,255,255,0.2)" }}>
        Press{" "}
        <kbd className="px-1.5 py-0.5 rounded-md text-xs font-mono mx-0.5"
          style={{ background: "rgba(184,245,216,0.08)", border: "1px solid rgba(184,245,216,0.15)", color: "rgba(184,245,216,0.5)" }}>
          ⌘K
        </kbd>{" "}
        to open search anywhere
      </p>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;900&display=swap');
        * { box-sizing: border-box; }
        input::placeholder { color: rgba(184,245,216,0.2); }
      `}</style>
    </div>
  );
}