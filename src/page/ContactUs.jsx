import { useState, useEffect, useRef } from "react";

// ---------------------------------------------------------------------------
// useInView hook
// ---------------------------------------------------------------------------
function useInView(threshold = 0.12) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

// ---------------------------------------------------------------------------
// Animated section wrapper
// ---------------------------------------------------------------------------
const Reveal = ({ children, delay = 0, dir = "up", className = "" }) => {
  const [ref, visible] = useInView();
  const transforms = { up: "translateY(28px)", left: "translateX(-24px)", right: "translateX(24px)" };
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "none" : transforms[dir],
        transition: `opacity 0.65s ease ${delay}ms, transform 0.65s ease ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
};

// ---------------------------------------------------------------------------
// Input / Textarea base styles
// ---------------------------------------------------------------------------
const inputCls =
  "w-full rounded-xl border border-emerald-200 bg-white px-4 py-3 text-sm text-gray-700 " +
  "placeholder-gray-400 outline-none transition-all duration-200 " +
  "focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 hover:border-emerald-300";

// ---------------------------------------------------------------------------
// Info card used in sidebar
// ---------------------------------------------------------------------------
const InfoCard = ({ icon, title, lines, delay }) => (
  <Reveal delay={delay} dir="left">
    <div className="flex gap-4 p-4 sm:p-5 bg-white rounded-2xl border border-emerald-100 shadow-sm hover:shadow-md transition-shadow duration-300">
      <div className="w-11 h-11 flex-shrink-0 rounded-xl bg-emerald-100 flex items-center justify-center text-xl">
        {icon}
      </div>
      <div>
        <p className="font-semibold text-emerald-800 text-sm mb-0.5">{title}</p>
        {lines.map((l, i) => (
          <p key={i} className="text-gray-500 text-xs sm:text-sm leading-relaxed">{l}</p>
        ))}
      </div>
    </div>
  </Reveal>
);

// ---------------------------------------------------------------------------
// Social button
// ---------------------------------------------------------------------------
const SocialBtn = ({ label, icon, color, delay }) => (
  <Reveal delay={delay}>
    <a
      href="#"
      className={`flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-sm font-semibold
                  transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md ${color}`}
    >
      <span className="text-lg">{icon}</span>
      {label}
    </a>
  </Reveal>
);

// ---------------------------------------------------------------------------
// FAQ item
// ---------------------------------------------------------------------------
const FAQ = ({ q, a, delay }) => {
  const [open, setOpen] = useState(false);
  return (
    <Reveal delay={delay}>
      <div className="border border-emerald-100 rounded-xl overflow-hidden">
        <button
          onClick={() => setOpen(!open)}
          className="w-full flex items-center justify-between px-5 py-4 text-left
                     bg-white hover:bg-emerald-50 transition-colors duration-200"
        >
          <span className="font-semibold text-emerald-800 text-sm sm:text-base pr-4">{q}</span>
          <span
            className="text-emerald-500 text-lg flex-shrink-0 transition-transform duration-300"
            style={{ transform: open ? "rotate(45deg)" : "rotate(0deg)" }}
          >
            +
          </span>
        </button>
        <div
          className="overflow-hidden transition-all duration-300 bg-emerald-50/60"
          style={{ maxHeight: open ? "200px" : "0px" }}
        >
          <p className="px-5 py-4 text-gray-500 text-sm leading-relaxed">{a}</p>
        </div>
      </div>
    </Reveal>
  );
};

// ---------------------------------------------------------------------------
// Toast notification
// ---------------------------------------------------------------------------
const Toast = ({ show }) => (
  <div
    className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3
               bg-emerald-700 text-white px-6 py-3.5 rounded-2xl shadow-2xl
               transition-all duration-500"
    style={{ opacity: show ? 1 : 0, transform: `translateX(-50%) translateY(${show ? 0 : 20}px)`, pointerEvents: "none" }}
  >
    <span className="text-lg">✅</span>
    <span className="font-semibold text-sm">Message sent! We'll reply within 24 hours.</span>
  </div>
);

// ---------------------------------------------------------------------------
// Map placeholder SVG
// ---------------------------------------------------------------------------
const MapPlaceholder = () => (
  <div className="w-full h-full bg-emerald-50 flex flex-col items-center justify-center gap-3 relative overflow-hidden">
    {/* Grid lines */}
    <svg className="absolute inset-0 w-full h-full opacity-30" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#6ee7b7" strokeWidth="0.8" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#grid)" />
    </svg>
    {/* Roads */}
    <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 260">
      <rect x="0" y="110" width="400" height="14" fill="#d1fae5" rx="2" />
      <rect x="170" y="0" width="14" height="260" fill="#d1fae5" rx="2" />
      <rect x="60" y="60" width="280" height="10" fill="#a7f3d0" rx="2" opacity="0.7" />
      <rect x="280" y="0" width="10" height="260" fill="#a7f3d0" rx="2" opacity="0.7" />
      <rect x="80" y="0" width="10" height="260" fill="#a7f3d0" rx="2" opacity="0.5" />
      {/* Park block */}
      <rect x="200" y="130" width="70" height="60" fill="#bbf7d0" rx="4" opacity="0.8" />
      <text x="220" y="165" fontSize="9" fill="#065f46" fontFamily="sans-serif">🌳 Park</text>
      {/* Building blocks */}
      <rect x="30" y="130" width="50" height="40" fill="#e2e8f0" rx="3" opacity="0.7" />
      <rect x="90" y="130" width="60" height="40" fill="#e2e8f0" rx="3" opacity="0.7" />
      <rect x="200" y="30" width="70" height="55" fill="#e2e8f0" rx="3" opacity="0.7" />
    </svg>
    {/* Pin */}
    <div className="relative z-10 flex flex-col items-center">
      <div className="w-12 h-12 bg-emerald-600 rounded-full flex items-center justify-center shadow-lg shadow-emerald-300
                      animate-bounce">
        <span className="text-white text-xl">📚</span>
      </div>
      <div className="w-0 h-0 border-l-4 border-r-4 border-t-8 border-transparent border-t-emerald-600 -mt-0.5" />
      <div className="mt-2 bg-white px-3 py-1 rounded-full shadow text-xs font-bold text-emerald-700 border border-emerald-200">
        Green Chapter Bookstore
      </div>
    </div>
    <p className="relative z-10 text-emerald-400 text-xs mt-1">Street 240, BKK1 · Phnom Penh</p>
  </div>
);

// ---------------------------------------------------------------------------
// MAIN PAGE
// ---------------------------------------------------------------------------
export default function ContactUs() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);
  const [toast, setToast] = useState(false);
  const [activeTab, setActiveTab] = useState("message");

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.email.trim()) e.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = "Enter a valid email";
    if (!form.message.trim()) e.message = "Message is required";
    return e;
  };

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    setErrors({});
    setSending(true);
    await new Promise((r) => setTimeout(r, 1400));
    setSending(false);
    setForm({ name: "", email: "", subject: "", message: "" });
    setToast(true);
    setTimeout(() => setToast(false), 3800);
  };

  const field = (key, placeholder, type = "text") => (
    <div>
      <input
        type={type}
        placeholder={placeholder}
        value={form[key]}
        onChange={(e) => setForm({ ...form, [key]: e.target.value })}
        className={`${inputCls} ${errors[key] ? "border-red-300 focus:border-red-400 focus:ring-red-50" : ""}`}
      />
      {errors[key] && <p className="text-red-400 text-xs mt-1 pl-1">{errors[key]}</p>}
    </div>
  );

  const subjects = ["General Inquiry", "Book Order", "Events & Workshops", "Book Donation", "Press & Media", "Other"];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,600;0,700;1,400&family=DM+Sans:wght@300;400;500;600;700&display=swap');
        .contact-root { font-family: 'DM Sans', sans-serif; }
        .font-display { font-family: 'Lora', Georgia, serif; }

        @keyframes heroFade {
          from { opacity:0; transform: translateY(22px); }
          to   { opacity:1; transform: none; }
        }
        .hero-anim-1 { animation: heroFade 0.7s 0.05s both; }
        .hero-anim-2 { animation: heroFade 0.7s 0.2s  both; }
        .hero-anim-3 { animation: heroFade 0.7s 0.35s both; }

        .leaf-pattern {
          background-image:
            radial-gradient(circle at 8%  20%, rgba(167,243,208,0.35) 0%, transparent 45%),
            radial-gradient(circle at 92% 75%, rgba(110,231,183,0.25) 0%, transparent 45%);
        }

        .tab-active { position:relative; }
        .tab-active::after {
          content:'';
          position:absolute;
          bottom:-2px; left:0; right:0; height:2px;
          background:#059669; border-radius:2px;
        }

        @keyframes spin-slow { to { transform: rotate(360deg); } }
        .spin-slow { animation: spin-slow 1.2s linear infinite; }
      `}</style>

      <div className="contact-root min-h-screen bg-white">

        {/* ============================================================== */}
        {/* HERO                                                            */}
        {/* ============================================================== */}
        <section className="bg-gradient-to-br from-emerald-50 via-emerald-100 to-emerald-200 leaf-pattern relative overflow-hidden">
          <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-emerald-200/50 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-10 -left-10 w-52 h-52 rounded-full bg-emerald-300/30 blur-2xl pointer-events-none" />

          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24 relative z-10">
            <div className="max-w-2xl">
              <span className="hero-anim-1 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] uppercase
                               text-emerald-600 bg-emerald-100 border border-emerald-200 px-3 py-1.5 rounded-full mb-4">
                <span>📬</span> Get In Touch
              </span>

              <h1 className="hero-anim-2 font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-emerald-900 leading-tight mb-4">
                We'd Love to
                <br />
                <span className="text-emerald-600 italic">Hear From You</span>
              </h1>

              <p className="hero-anim-3 text-base sm:text-lg text-gray-600 leading-relaxed max-w-xl">
                Whether you're hunting for your next great read, planning a visit, or simply want to
                say hello — our team at Green Chapter is always happy to chat.
              </p>
            </div>

            {/* Quick info pills */}
            <div className="hero-anim-3 flex flex-wrap gap-2 sm:gap-3 mt-7">
              {[
                { icon: "⏰", text: "Mon–Sun  9 am – 9 pm" },
                { icon: "📞", text: "+855 23 456 789" },
                { icon: "📍", text: "BKK1, Phnom Penh" },
              ].map((p) => (
                <span
                  key={p.text}
                  className="flex items-center gap-2 bg-white/80 border border-emerald-200 text-emerald-800
                             text-xs sm:text-sm font-medium px-3 py-1.5 rounded-full shadow-sm"
                >
                  <span>{p.icon}</span>{p.text}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================== */}
        {/* MAIN CONTENT — form + sidebar                                   */}
        {/* ============================================================== */}
        <section className="py-14 sm:py-20 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-5 gap-10 lg:gap-14">

              {/* ---- LEFT: Contact Form ---- */}
              <div className="lg:col-span-3">
                <Reveal dir="up">
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-emerald-900 mb-1">
                    Send Us a Message
                  </h2>
                  <p className="text-gray-500 text-sm mb-6">
                    Fill in the form and we'll get back to you within one business day.
                  </p>

                  {/* Tabs */}
                  <div className="flex gap-6 border-b border-emerald-100 mb-7">
                    {["message", "order"].map((t) => (
                      <button
                        key={t}
                        onClick={() => setActiveTab(t)}
                        className={`pb-3 text-sm font-semibold capitalize transition-colors duration-200
                          ${activeTab === t ? "tab-active text-emerald-700" : "text-gray-400 hover:text-emerald-500"}`}
                      >
                        {t === "message" ? "💬 Send Message" : "📦 Book Order"}
                      </button>
                    ))}
                  </div>
                </Reveal>

                <Reveal delay={100}>
                  <form onSubmit={handleSubmit} noValidate className="space-y-4">
                    <div className="grid sm:grid-cols-2 gap-4">
                      {field("name", "Your full name")}
                      {field("email", "Email address", "email")}
                    </div>

                    {/* Subject select */}
                    <div>
                      <select
                        value={form.subject}
                        onChange={(e) => setForm({ ...form, subject: e.target.value })}
                        className={`${inputCls} appearance-none bg-[url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20' fill='%2310b981'%3E%3Cpath fill-rule='evenodd' d='M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z'/%3E%3C/svg%3E")] bg-no-repeat bg-[right_1rem_center] bg-[length:1.1rem]`}
                      >
                        <option value="">Select a subject…</option>
                        {subjects.map((s) => <option key={s}>{s}</option>)}
                      </select>
                    </div>

                    {/* Extra field for order tab */}
                    {activeTab === "order" && (
                      <input
                        type="text"
                        placeholder="Book title / ISBN (if known)"
                        className={inputCls}
                      />
                    )}

                    {/* Message */}
                    <div>
                      <textarea
                        rows={5}
                        placeholder={activeTab === "order"
                          ? "Tell us about the books you're looking for, quantity, format preferences…"
                          : "Write your message here…"}
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        className={`${inputCls} resize-none ${errors.message ? "border-red-300 focus:border-red-400 focus:ring-red-50" : ""}`}
                      />
                      {errors.message && <p className="text-red-400 text-xs mt-1 pl-1">{errors.message}</p>}
                    </div>

                    {/* File upload hint for orders */}
                    {activeTab === "order" && (
                      <label className="flex items-center gap-3 px-4 py-3 border-2 border-dashed border-emerald-200
                                        rounded-xl cursor-pointer hover:border-emerald-400 hover:bg-emerald-50
                                        transition-all duration-200 text-sm text-gray-400">
                        <span className="text-xl">📎</span>
                        <span>Attach a reading list or wishlist (optional)</span>
                        <input type="file" className="hidden" />
                      </label>
                    )}

                    <button
                      type="submit"
                      disabled={sending}
                      className="w-full sm:w-auto flex items-center justify-center gap-2
                                 bg-emerald-700 hover:bg-emerald-800 disabled:bg-emerald-400
                                 text-white font-bold px-8 py-3.5 rounded-xl
                                 transition-all duration-200 hover:-translate-y-0.5 shadow-lg shadow-emerald-200
                                 text-sm sm:text-base"
                    >
                      {sending ? (
                        <>
                          <svg className="spin-slow w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                            <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
                          </svg>
                          Sending…
                        </>
                      ) : (
                        <><span>✉️</span> Send Message</>
                      )}
                    </button>
                  </form>
                </Reveal>
              </div>

              {/* ---- RIGHT: Sidebar ---- */}
              <div className="lg:col-span-2 space-y-4">
                <Reveal dir="right">
                  <h3 className="font-display text-xl font-bold text-emerald-900 mb-4">
                    Other Ways to Reach Us
                  </h3>
                </Reveal>

                <InfoCard icon="📍" title="Visit the Store" lines={["#42 Street 240, BKK1", "Phnom Penh, Cambodia"]} delay={0} />
                <InfoCard icon="📞" title="Call Us" lines={["+855 23 456 789", "+855 12 345 678 (WhatsApp)"]} delay={80} />
                <InfoCard icon="✉️" title="Email" lines={["hello@greenchapter.com", "orders@greenchapter.com"]} delay={160} />
                <InfoCard icon="⏰" title="Opening Hours" lines={["Monday – Sunday", "9:00 am – 9:00 pm"]} delay={240} />

                {/* Social links */}
                <Reveal delay={300}>
                  <div className="pt-2">
                    <p className="text-xs font-semibold tracking-widest uppercase text-emerald-400 mb-3">Follow Us</p>
                    <div className="flex flex-wrap gap-2">
                      <SocialBtn label="Facebook"  icon="📘" color="bg-blue-50   text-blue-700  hover:bg-blue-100"  delay={0} />
                      <SocialBtn label="Instagram" icon="📸" color="bg-pink-50   text-pink-700  hover:bg-pink-100"  delay={60} />
                      <SocialBtn label="Telegram"  icon="✈️" color="bg-sky-50    text-sky-700   hover:bg-sky-100"   delay={120} />
                    </div>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================== */}
        {/* MAP                                                             */}
        {/* ============================================================== */}
        <section className="bg-emerald-50/50 py-12 sm:py-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 gap-2">
                <div>
                  <span className="text-xs font-semibold tracking-[0.18em] uppercase text-emerald-500 block mb-1">Find Us</span>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-emerald-900">
                    Come Visit Us in BKK1
                  </h2>
                </div>
                <a
                  href="https://maps.google.com"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-600
                             hover:text-emerald-800 transition-colors duration-200"
                >
                  Open in Maps
                  <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                    <path d="M11 3a1 1 0 100 2h2.586l-6.293 6.293a1 1 0 101.414 1.414L15 6.414V9a1 1 0 102 0V4a1 1 0 00-1-1h-5z" />
                    <path d="M5 5a2 2 0 00-2 2v8a2 2 0 002 2h8a2 2 0 002-2v-3a1 1 0 10-2 0v3H5V7h3a1 1 0 000-2H5z" />
                  </svg>
                </a>
              </div>
            </Reveal>

            <Reveal delay={100}>
              <div className="w-full rounded-2xl overflow-hidden border border-emerald-200 shadow-lg" style={{ height: "300px" }}>
                <MapPlaceholder />
              </div>
            </Reveal>

            {/* Nearby landmarks */}
            <Reveal delay={200}>
              <div className="flex flex-wrap gap-3 mt-4">
                {["🏪 Near AEON Mall (5 min)", "🏫 Near Norton University (3 min)", "🚕 Tuk-tuk friendly", "🅿️ Parking available"].map((l) => (
                  <span key={l} className="text-xs text-emerald-700 bg-emerald-100 px-3 py-1.5 rounded-full font-medium">
                    {l}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* ============================================================== */}
        {/* FAQ                                                             */}
        {/* ============================================================== */}
        <section className="py-14 sm:py-20 bg-white">
          <div className="max-w-3xl mx-auto px-4 sm:px-6">
            <Reveal>
              <div className="text-center mb-10">
                <span className="text-xs font-semibold tracking-[0.18em] uppercase text-emerald-500 block mb-2">FAQ</span>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-emerald-900">
                  Frequently Asked Questions
                </h2>
              </div>
            </Reveal>

            <div className="space-y-3">
              {[
                { q: "Do you ship books nationally or internationally?", a: "Yes! We ship anywhere in Cambodia with next-day delivery to Phnom Penh. For international orders, we partner with DHL and expect delivery within 7–14 business days.", delay: 0 },
                { q: "Can I reserve a book before visiting?", a: "Absolutely. Send us a message using the form above or call us directly and we'll hold your chosen title for up to 48 hours.", delay: 80 },
                { q: "Do you accept second-hand book donations?", a: "We love giving books a second life! Drop off your pre-loved books at the store any day between 10 am and 6 pm. Donated books join our swap shelf.", delay: 160 },
                { q: "How can I join your book club?", a: "Our monthly book club meets every last Saturday at 4 pm. Just walk in or message us to get the reading list in advance — it's completely free.", delay: 240 },
                { q: "Do you host private events or school visits?", a: "Yes! We welcome school reading days, corporate team-building events, and private author sessions. Use the contact form with the subject 'Events & Workshops'.", delay: 320 },
              ].map((item) => (
                <FAQ key={item.q} {...item} />
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================== */}
        {/* BOTTOM CTA                                                      */}
        {/* ============================================================== */}
        <section className="py-14 sm:py-20 bg-gradient-to-br from-emerald-700 via-emerald-800 to-emerald-950 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10"
            style={{ backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)", backgroundSize: "28px 28px" }} />
          <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-emerald-600/30 blur-3xl pointer-events-none" />

          <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center relative z-10">
            <Reveal>
              <span className="text-3xl block mb-4">📚</span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mb-4">
                Still Browsing?<br />
                <span className="italic text-emerald-300">We're Here for You.</span>
              </h2>
              <p className="text-emerald-200 text-base sm:text-lg leading-relaxed mb-8">
                No question is too small when it comes to finding the perfect book.
                Drop by the store or ping us online — we promise a warm welcome.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <button
                  onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                  className="bg-white text-emerald-800 font-bold px-7 py-3.5 rounded-xl
                             hover:bg-emerald-50 transition-all duration-200 hover:-translate-y-0.5 shadow-xl text-sm sm:text-base"
                >
                  ✉️ Send a Message
                </button>
                <button
                  className="border-2 border-emerald-400 text-white font-semibold px-7 py-3.5 rounded-xl
                             hover:bg-emerald-700/50 transition-all duration-200 text-sm sm:text-base"
                >
                  📞 Call Us Now
                </button>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Footer strip */}
        <footer className="bg-emerald-950 py-5 px-4 text-center">
          <p className="font-display italic text-emerald-500 text-sm">
            "Not all those who wander are lost — but they do find great bookstores."
          </p>
          <p className="text-emerald-700 text-xs mt-1.5">
            © {new Date().getFullYear()} Green Chapter Bookstore · Phnom Penh, Cambodia
          </p>
        </footer>
      </div>

      <Toast show={toast} />
    </>
  );
}