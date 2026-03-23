import { useState } from "react";

const EyeIcon = ({ open }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    {open ? (
      <>
        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
        <circle cx="12" cy="12" r="3" />
      </>
    ) : (
      <>
        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
        <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
        <line x1="1" y1="1" x2="23" y2="23" />
      </>
    )}
  </svg>
);

const GoogleIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 48 48">
    <path fill="#FFC107" d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 12.955 4 4 12.955 4 24s8.955 20 20 20 20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z" />
    <path fill="#FF3D00" d="m6.306 14.691 6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 16.318 4 9.656 8.337 6.306 14.691z" />
    <path fill="#4CAF50" d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238A11.91 11.91 0 0 1 24 36c-5.202 0-9.619-3.317-11.283-7.946l-6.522 5.025C9.505 39.556 16.227 44 24 44z" />
    <path fill="#1976D2" d="M43.611 20.083H42V20H24v8h11.303a12.04 12.04 0 0 1-4.087 5.571l.003-.002 6.19 5.238C36.971 39.205 44 34 44 24c0-1.341-.138-2.65-.389-3.917z" />
  </svg>
);

const GithubIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
  </svg>
);

// Emerald-150 ≈ #b8f5d8 (between emerald-100 #d1fae5 and emerald-200 #a7f3d0)
const EM = {
  150:        "#b8f5d8",
  200:        "#34d399",
  300:        "#059669",
  glow:       "rgba(98, 252, 195, 0.28)",
  focusBorder:"rgba(52,211,153,0.85)",
  focusShadow:"rgba(52,211,153,0.18)",
};

export default function LoginForm() {
  const [email, setEmail]               = useState("");
  const [password, setPassword]         = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember]         = useState(false);
  const [loading, setLoading]           = useState(false);
  const [focused, setFocused]           = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => setLoading(false), 2000);
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4 py-10 sm:px-6 lg:px-8"
      style={{
        background: "linear-gradient(135deg, #022c22, #064e3b, #052e16)",
        fontFamily: "'DM Sans', sans-serif",
      }}
    >
      {/* Ambient blobs */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute rounded-full opacity-30 blur-3xl"
          style={{ width: 420, height: 420, top: "-120px", left: "-120px", background: "#064e3b" }} />
        <div className="absolute rounded-full opacity-25 blur-3xl"
          style={{ width: 320, height: 320, bottom: "-90px", right: "-70px", background: "#065f46" }} />
        <div className="absolute rounded-full opacity-15 blur-3xl"
          style={{ width: 200, height: 200, top: "40%", left: "60%", background: EM[400] }} />
      </div>

      <div className="relative w-full max-w-md">
        {/* Card */}
        <div
          className="rounded-3xl p-8 sm:p-10 shadow-2xl"
          style={{
            background: "rgba(255,255,255,0.04)",
            backdropFilter: "blur(28px)",
            border: "1px solid rgba(184,245,216,0.12)",
          }}
        >
          {/* Logo */}
          <div className="flex justify-center mb-8">
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl font-bold"
              style={{
                background: `linear-gradient(135deg, ${EM[150]}, ${EM[400]})`,
                color: "#022c22",
                boxShadow: `0 4px 20px ${EM.glow}`,
              }}
            >
              ✦
            </div>
          </div>

          <h1 className="text-center text-3xl font-bold text-white mb-1" style={{ letterSpacing: "-0.5px" }}>
            Welcome back
          </h1>
          <p className="text-center text-sm mb-8" style={{ color: "rgba(255,255,255,0.45)" }}>
            Sign in to continue to your account
          </p>

          {/* Social buttons */}
          <div className="flex gap-3 mb-6">
            {[{ icon: <GoogleIcon />, label: "Google" }, { icon: <GithubIcon />, label: "GitHub" }].map(({ icon, label }) => (
              <button
                key={label}
                type="button"
                className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 hover:scale-[1.02] active:scale-95"
                style={{
                  background: "rgba(184,245,216,0.06)",
                  border: "1px solid rgba(184,245,216,0.13)",
                  color: "rgba(255,255,255,0.8)",
                }}
              >
                {icon}
                <span className="hidden sm:inline">{label}</span>
              </button>
            ))}
          </div>

          {/* Divider */}
          <div className="flex items-center gap-3 mb-6">
            <div className="flex-1 h-px" style={{ background: "rgba(184,245,216,0.1)" }} />
            <span className="text-xs" style={{ color: "rgba(255,255,255,0.35)" }}>or continue with email</span>
            <div className="flex-1 h-px" style={{ background: "rgba(184,245,216,0.1)" }} />
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">

            {/* Email */}
            <div>
              <label className="block text-xs font-semibold mb-1.5"
                style={{ color: EM[150], opacity: 0.7, letterSpacing: "0.05em", textTransform: "uppercase" }}>
                Email
              </label>
              <input
                type="email" value={email} onChange={(e) => setEmail(e.target.value)}
                onFocus={() => setFocused("email")} onBlur={() => setFocused("")}
                placeholder="you@example.com" required
                className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-200"
                style={{
                  background: "rgba(184,245,216,0.06)",
                  border: focused === "email" ? `1px solid ${EM.focusBorder}` : "1px solid rgba(184,245,216,0.12)",
                  boxShadow: focused === "email" ? `0 0 0 3px ${EM.focusShadow}` : "none",
                  color: "white",
                }}
              />
            </div>

            {/* Password */}
            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="block text-xs font-semibold"
                  style={{ color: EM[150], opacity: 0.7, letterSpacing: "0.05em", textTransform: "uppercase" }}>
                  Password
                </label>
                <a href="#" className="text-xs font-medium transition-opacity hover:opacity-80" style={{ color: EM[150] }}>
                  Forgot password?
                </a>
              </div>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"} value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onFocus={() => setFocused("password")} onBlur={() => setFocused("")}
                  placeholder="••••••••" required
                  className="w-full px-4 py-3 pr-12 rounded-xl text-sm outline-none transition-all duration-200"
                  style={{
                    background: "rgba(184,245,216,0.06)",
                    border: focused === "password" ? `1px solid ${EM.focusBorder}` : "1px solid rgba(184,245,216,0.12)",
                    boxShadow: focused === "password" ? `0 0 0 3px ${EM.focusShadow}` : "none",
                    color: "white",
                  }}
                />
                <button type="button" onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 transition-opacity hover:opacity-100"
                  style={{ color: "rgba(184,245,216,0.45)" }}>
                  <EyeIcon open={showPassword} />
                </button>
              </div>
            </div>

            {/* Remember me */}
            <div className="flex items-center gap-2.5 pt-1">
              <button type="button" onClick={() => setRemember(!remember)}
                className="w-5 h-5 rounded-md flex items-center justify-center flex-shrink-0 transition-all duration-200"
                style={{
                  background: remember ? `linear-gradient(135deg, ${EM[150]}, ${EM[400]})` : "rgba(184,245,216,0.08)",
                  border: remember ? "none" : "1px solid rgba(184,245,216,0.2)",
                }}>
                {remember && (
                  <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                    <path d="M1.5 5L4 7.5L8.5 2.5" stroke="#022c22" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </button>
              <span className="text-sm" style={{ color: "rgba(255,255,255,0.55)" }}>Remember me for 30 days</span>
            </div>

            {/* Submit */}
            <button
              type="submit" disabled={loading}
              className="w-full py-3.5 rounded-xl text-sm font-bold transition-all duration-200 mt-2 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed"
              style={{
                background: `linear-gradient(135deg, ${EM[150]}, ${EM[400]})`,
                color: "#022c22",
                boxShadow: `0 4px 24px ${EM.glow}`,
                letterSpacing: "0.02em",
              }}
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin" width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="12" r="10" stroke="rgba(2,44,34,0.3)" strokeWidth="3" />
                    <path d="M12 2a10 10 0 0 1 10 10" stroke="#022c22" strokeWidth="3" strokeLinecap="round" />
                  </svg>
                  Signing in…
                </span>
              ) : "Sign in"}
            </button>
          </form>

          {/* Footer link */}
          <p className="text-center text-sm mt-6" style={{ color: "rgba(255,255,255,0.4)" }}>
            Don't have an account?{" "}
            <a href="#" className="font-semibold transition-opacity hover:opacity-80" style={{ color: EM[150] }}>
              Create one
            </a>
          </p>
        </div>

        {/* Legal */}
        <p className="text-center text-xs mt-5" style={{ color: "rgba(255,255,255,0.2)" }}>
          By signing in, you agree to our{" "}
          <a href="#" className="underline hover:opacity-60 transition-opacity" style={{ color: "rgba(184,245,216,0.35)" }}>Terms</a>{" "}
          &{" "}
          <a href="#" className="underline hover:opacity-60 transition-opacity" style={{ color: "rgba(184,245,216,0.35)" }}>Privacy Policy</a>
        </p>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&display=swap');
        input::placeholder { color: rgba(184,245,216,0.2); }
        input:-webkit-autofill { -webkit-box-shadow: 0 0 0 100px #022c22 inset !important; -webkit-text-fill-color: white !important; }
      `}</style>
    </div>
  );
}