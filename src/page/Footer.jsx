import { useState } from "react";

const QRCodeSVG = () => (
  <svg viewBox="0 0 100 100" className="w-20 h-20" xmlns="http://www.w3.org/2000/svg">
    {/* Simplified QR code representation */}
    <rect width="100" height="100" fill="white" />
    {/* Top-left finder pattern */}
    <rect x="5" y="5" width="30" height="30" fill="black" rx="2" />
    <rect x="9" y="9" width="22" height="22" fill="white" rx="1" />
    <rect x="13" y="13" width="14" height="14" fill="black" rx="1" />
    {/* Top-right finder pattern */}
    <rect x="65" y="5" width="30" height="30" fill="black" rx="2" />
    <rect x="69" y="9" width="22" height="22" fill="white" rx="1" />
    <rect x="73" y="13" width="14" height="14" fill="black" rx="1" />
    {/* Bottom-left finder pattern */}
    <rect x="5" y="65" width="30" height="30" fill="black" rx="2" />
    <rect x="9" y="69" width="22" height="22" fill="white" rx="1" />
    <rect x="13" y="73" width="14" height="14" fill="black" rx="1" />
    {/* Data modules */}
    <rect x="42" y="5" width="6" height="6" fill="black" />
    <rect x="52" y="5" width="6" height="6" fill="black" />
    <rect x="42" y="15" width="6" height="6" fill="black" />
    <rect x="42" y="25" width="6" height="6" fill="black" />
    <rect x="52" y="25" width="6" height="6" fill="black" />
    <rect x="5" y="42" width="6" height="6" fill="black" />
    <rect x="15" y="42" width="6" height="6" fill="black" />
    <rect x="25" y="42" width="6" height="6" fill="black" />
    <rect x="5" y="52" width="6" height="6" fill="black" />
    <rect x="25" y="52" width="6" height="6" fill="black" />
    <rect x="42" y="42" width="6" height="6" fill="black" />
    <rect x="52" y="42" width="6" height="6" fill="black" />
    <rect x="62" y="42" width="6" height="6" fill="black" />
    <rect x="72" y="42" width="6" height="6" fill="black" />
    <rect x="82" y="42" width="6" height="6" fill="black" />
    <rect x="42" y="52" width="6" height="6" fill="black" />
    <rect x="62" y="52" width="6" height="6" fill="black" />
    <rect x="82" y="52" width="6" height="6" fill="black" />
    <rect x="42" y="62" width="6" height="6" fill="black" />
    <rect x="52" y="62" width="6" height="6" fill="black" />
    <rect x="62" y="62" width="6" height="6" fill="black" />
    <rect x="72" y="62" width="6" height="6" fill="black" />
    <rect x="42" y="72" width="6" height="6" fill="black" />
    <rect x="62" y="72" width="6" height="6" fill="black" />
    <rect x="82" y="72" width="6" height="6" fill="black" />
    <rect x="42" y="82" width="6" height="6" fill="black" />
    <rect x="52" y="82" width="6" height="6" fill="black" />
    <rect x="72" y="82" width="6" height="6" fill="black" />
  </svg>
);

// Payment Icons
const PaymentIcons = () => (
  <div className="flex flex-wrap gap-2 mt-3">
    {/* ABA Pay */}
    <div className="flex items-center justify-center bg-[#0066b2] text-white text-[10px] font-bold rounded px-2 py-1 h-8 min-w-[48px]">
      ABA<br />PAY
    </div>
    {/* Visa */}
    <div className="flex items-center justify-center bg-[#1a1f71] text-white text-xs font-bold rounded px-2 py-1 h-8 min-w-[48px] italic">
      VISA
    </div>
    {/* Mastercard */}
    <div className="flex items-center justify-center bg-white border border-gray-200 rounded px-2 py-1 h-8 min-w-[48px]">
      <span className="inline-flex">
        <span className="w-4 h-4 rounded-full bg-red-500 opacity-90"></span>
        <span className="w-4 h-4 rounded-full bg-yellow-400 opacity-90 -ml-2"></span>
      </span>
    </div>
    {/* UnionPay */}
    <div className="flex items-center justify-center bg-red-600 text-white text-[9px] font-bold rounded px-2 py-1 h-8 min-w-[48px]">
      Union<br />Pay
    </div>
    {/* JCB */}
    <div className="flex items-center justify-center bg-white border border-gray-200 rounded px-2 py-1 h-8 min-w-[48px]">
      <span className="text-[10px] font-bold text-blue-700">JCB</span>
    </div>
    {/* Wing */}
    <div className="flex items-center justify-center bg-[#f7941d] text-white text-[10px] font-bold rounded px-2 py-1 h-8 min-w-[52px]">
      Wing
    </div>
    {/* WingBank */}
    <div className="flex items-center justify-center bg-green-600 text-white text-[9px] font-bold rounded px-2 py-1 h-8 min-w-[52px]">
      Wing<br />Bank
    </div>
    {/* Bakong */}
    <div className="flex items-center justify-center bg-white border border-gray-200 rounded px-2 py-1 h-8 min-w-[36px]">
      <div className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center">
        <span className="text-white text-[8px] font-bold">B</span>
      </div>
    </div>
    {/* Bank Transfer */}
    <div className="flex items-center gap-1 bg-white border border-gray-200 rounded px-2 py-1 h-8">
      <svg className="w-3 h-3 text-gray-500" fill="currentColor" viewBox="0 0 20 20">
        <path d="M4 4a2 2 0 00-2 2v1h16V6a2 2 0 00-2-2H4z" />
        <path fillRule="evenodd" d="M18 9H2v5a2 2 0 002 2h12a2 2 0 002-2V9zM4 13a1 1 0 011-1h1a1 1 0 110 2H5a1 1 0 01-1-1zm5-1a1 1 0 100 2h1a1 1 0 100-2H9z" clipRule="evenodd" />
      </svg>
      <span className="text-[10px] text-gray-600 font-medium">Bank Transfer</span>
    </div>
    {/* Cash on Delivery */}
    <div className="flex items-center gap-1 bg-white border border-gray-200 rounded px-2 py-1 h-8">
      <svg className="w-3 h-3 text-gray-500" fill="currentColor" viewBox="0 0 20 20">
        <path d="M8.433 7.418c.155-.103.346-.196.567-.267v1.698a2.305 2.305 0 01-.567-.267C8.07 8.34 8 8.114 8 8c0-.114.07-.34.433-.582zM11 12.849v-1.698c.22.071.412.164.567.267.364.243.433.468.433.582 0 .114-.07.34-.433.582a2.305 2.305 0 01-.567.267z" />
        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-13a1 1 0 10-2 0v.092a4.535 4.535 0 00-1.676.662C6.602 6.234 6 7.009 6 8c0 .99.602 1.765 1.324 2.246.48.32 1.054.545 1.676.662v1.941c-.391-.127-.68-.317-.843-.504a1 1 0 10-1.51 1.31c.562.649 1.413 1.076 2.353 1.253V15a1 1 0 102 0v-.092a4.535 4.535 0 001.676-.662C13.398 13.766 14 12.991 14 12c0-.99-.602-1.765-1.324-2.246A4.535 4.535 0 0011 9.092V7.151c.391.127.68.317.843.504a1 1 0 101.511-1.31c-.563-.649-1.413-1.076-2.354-1.253V5z" clipRule="evenodd" />
      </svg>
      <span className="text-[10px] text-gray-600 font-medium">Cash on Delivery</span>
    </div>
  </div>
);

const FooterLink = ({ children, href = "#" }) => (
  <a
    href={href}
    className="text-gray-600 hover:text-black text-sm transition-colors duration-200 flex items-center gap-2 group"
  >
    {children}
  </a>
);

const SectionTitle = ({ children }) => (
  <h3 className="text-xs font-bold text-gray-900 tracking-widest uppercase mb-4">
    {children}
  </h3>
);

export default function Footer() {
  const [hoveredSocial, setHoveredSocial] = useState(null);

  const socialLinks = [
    {
      name: "Facebook",
      icon: (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
        </svg>
      ),
    },
    {
      name: "Instagram",
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
      ),
    },
    {
      name: "TikTok",
      icon: (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.18 8.18 0 004.78 1.52V6.74a4.85 4.85 0 01-1.01-.05z" />
        </svg>
      ),
    },
    {
      name: "Youtube",
      icon: (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M22.54 6.42a2.78 2.78 0 00-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 00-1.95 1.96A29 29 0 001 12a29 29 0 00.46 5.58A2.78 2.78 0 003.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 001.95-1.95A29 29 0 0023 12a29 29 0 00-.46-5.58z" />
          <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="white" />
        </svg>
      ),
    },
  ];

  const customerServiceLinks = [
    {
      label: "Online exchange policy",
      icon: (
        <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="10" /><path d="M12 8v4l3 3" />
        </svg>
      ),
    },
    {
      label: "Privacy Policy",
      icon: (
        <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        </svg>
      ),
    },
    {
      label: "FAQs & guides",
      icon: (
        <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
        </svg>
      ),
    },
    {
      label: "Find a store",
      icon: (
        <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" /><circle cx="12" cy="10" r="3" />
        </svg>
      ),
    },
  ];

  return (
    <footer className="bg-white border-t border-gray-100 w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Main grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-6">

          {/* Col 1: App */}
          <div className="col-span-2 sm:col-span-1">
            <SectionTitle>B11 web</SectionTitle>
            <div className="border border-gray-200 inline-block p-1.5 rounded">
              <QRCodeSVG />
            </div>
            <p className="text-xs text-gray-500 mt-2 leading-relaxed">
              Scan to download<br className="hidden sm:block" /> the app
            </p>
          </div>

          {/* Col 2: Loyalty */}
          <div>
            <SectionTitle>Loyalty</SectionTitle>
            <FooterLink>
              <svg className="w-4 h-4 text-red-400 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
              Membership &amp; Benefits
            </FooterLink>
          </div>

          {/* Col 3: Follow Us */}
          <div>
            <SectionTitle>Follow Us</SectionTitle>
            <ul className="space-y-3">
              {socialLinks.map((s) => (
                <li key={s.name}>
                  <a
                    href="#"
                    className="flex items-center gap-2 text-sm text-gray-600 hover:text-black transition-colors duration-200"
                    onMouseEnter={() => setHoveredSocial(s.name)}
                    onMouseLeave={() => setHoveredSocial(null)}
                  >
                    <span className={`transition-transform duration-200 ${hoveredSocial === s.name ? "scale-125" : ""}`}>
                      {s.icon}
                    </span>
                    {s.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Customer Services */}
          <div>
            <SectionTitle>Customer Services</SectionTitle>
            <ul className="space-y-3">
              {customerServiceLinks.map((link) => (
                <li key={link.label}>
                  <a href="#" className="flex items-start gap-2 text-sm text-gray-600 hover:text-black transition-colors duration-200">
                    <span className="mt-0.5">{link.icon}</span>
                    <span>{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 5: Contact Us */}
          <div>
            <SectionTitle>Message Us</SectionTitle>
            <ul className="space-y-3">
              <li>
                <a href="mailto:customer.care@zandokh.com" className="flex items-start gap-2 text-sm text-gray-600 hover:text-black transition-colors duration-200 break-all">
                  <svg className="w-4 h-4 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                  customer.care@zandokh.com
                </a>
              </li>
              <li>
                <a href="tel:+85585330330" className="flex items-center gap-2 text-sm text-gray-600 hover:text-black transition-colors duration-200">
                  <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 10.8 19.79 19.79 0 01.22 2.18 2 2 0 012.2 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
                  </svg>
                  (+855) 085 330 330
                </a>
              </li>
              <li>
                <a href="#" className="flex items-center gap-2 text-sm text-gray-600 hover:text-black transition-colors duration-200">
                  <svg className="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.562 8.248l-1.97 9.289c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12l-6.871 4.326-2.962-.924c-.643-.204-.657-.643.136-.953l11.57-4.461c.537-.194 1.006.131.833.932z" />
                  </svg>
                  Telegram
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-100 mt-8 pt-6">
          <div>
            <p className="text-xs font-bold text-gray-900 tracking-widest uppercase">We Accept</p>
            <PaymentIcons />
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-6 pt-4 border-t border-gray-100">
          <p className="text-xs text-gray-400 text-center">
            © {new Date().getFullYear()} B11. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}