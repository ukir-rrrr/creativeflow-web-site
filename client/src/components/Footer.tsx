/*
  Footer Component
  Design: Bold Modernism × Creative Agency
  - White background with top border
  - Logo + nav links + social icons in one row
  - Copyright below
*/

const navLinks = [
  { label: "WORKS", href: "#works" },
  { label: "SERVICES", href: "#services" },
  { label: "ABOUT", href: "#about" },
  { label: "STRENGTHS", href: "#strengths" },
  { label: "BLOG", href: "#blog" },
];

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100 py-8">
      <div className="container">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 group shrink-0">
            <div className="relative w-8 h-8">
              <div className="absolute top-0 left-0 w-4 h-4 rounded-full opacity-90" style={{ backgroundColor: "#2DD4BF" }} />
              <div className="absolute bottom-0 right-0 w-4 h-4 rounded-full opacity-90" style={{ backgroundColor: "#FF6B6B" }} />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-white" />
            </div>
            <span className="font-display font-bold text-lg text-[#1A1A2E] tracking-tight">
              CreativeFlow
            </span>
          </a>

          {/* Nav */}
          <nav className="flex flex-wrap items-center justify-center gap-5">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="font-body text-xs font-medium text-gray-500 hover:text-[#1A1A2E] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Social Icons */}
          <div className="flex items-center gap-3 shrink-0">
            {/* Instagram */}
            <a
              href="#"
              className="w-9 h-9 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 hover:border-[#2DD4BF] transition-colors"
              style={{ color: "#888" }}
              aria-label="Instagram"
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = "#2DD4BF"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = "#888"; }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
              </svg>
            </a>
            {/* X (Twitter) */}
            <a
              href="#"
              className="w-9 h-9 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 hover:border-[#1A1A2E] hover:text-[#1A1A2E] transition-colors"
              aria-label="X"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.737-8.835L1.254 2.25H8.08l4.253 5.622 5.912-5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
            {/* Behance */}
            <a
              href="#"
              className="w-9 h-9 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 hover:border-blue-500 hover:text-blue-500 transition-colors"
              aria-label="Behance"
            >
              <svg width="16" height="12" viewBox="0 0 24 16" fill="currentColor">
                <path d="M8.5 7.5c1.1-.4 1.8-1.4 1.8-2.5C10.3 2.2 8.5 1 6.2 1H0v14h6.5c2.5 0 4.5-1.3 4.5-3.8 0-1.5-.8-2.7-2.5-3.2zM2.5 3.5H6c.9 0 1.5.5 1.5 1.5S6.9 6.5 6 6.5H2.5V3.5zm3.8 9H2.5V9h3.8c1.1 0 1.8.7 1.8 1.8s-.7 1.7-1.8 1.7zM15.5 4c-3 0-5.5 2.5-5.5 5.5S12.5 15 15.5 15c2.2 0 4-1.2 4.8-3h-2.5c-.4.7-1.3 1.2-2.3 1.2-1.5 0-2.7-1-3-2.5h8c0-.2.1-.5.1-.7C21 6.5 18.5 4 15.5 4zm-3 4.5c.3-1.4 1.5-2.3 3-2.3s2.7.9 3 2.3h-6z" />
              </svg>
            </a>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-6 pt-5 border-t border-gray-100 text-center">
          <p className="font-body text-xs text-gray-400">
            © CreativeFlow Studio. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
