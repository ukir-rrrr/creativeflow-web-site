/*
  Navbar Component
  Design: Bold Modernism × Creative Agency
  - White background, Space Grotesk font
  - Coral CTA button
  - Teal/coral logo mark
*/
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "WORKS", href: "#works" },
  { label: "SERVICES", href: "#services" },
  { label: "ABOUT", href: "#about" },
  { label: "STRENGTHS", href: "#strengths" },
  { label: "BLOG", href: "#blog" },
];

const TEAL = "#2DD4BF";
const CORAL = "#FF6B6B";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-white/95 backdrop-blur-sm shadow-sm" : "bg-white"
      }`}
    >
      <div className="container">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 group">
            <div className="relative w-9 h-9">
              <div className="absolute top-0 left-0 w-5 h-5 rounded-full opacity-90" style={{ backgroundColor: TEAL }} />
              <div className="absolute bottom-0 right-0 w-5 h-5 rounded-full opacity-90" style={{ backgroundColor: CORAL }} />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-white" />
            </div>
            <span className="font-display font-bold text-xl text-[#1A1A2E] tracking-tight">
              CreativeFlow
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="font-body text-sm font-medium text-gray-600 hover:text-[#1A1A2E] transition-colors relative group"
              >
                {link.label}
                <span
                  className="absolute -bottom-1 left-0 w-0 h-0.5 group-hover:w-full transition-all duration-300"
                  style={{ backgroundColor: TEAL }}
                />
              </a>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href="#contact"
              className="flex items-center gap-2 text-white font-display font-semibold text-sm px-5 py-2.5 rounded-full transition-all duration-200 group"
              style={{ backgroundColor: CORAL }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.backgroundColor = "#ff5252";
                (e.currentTarget as HTMLElement).style.boxShadow = "0 8px 25px rgba(255,107,107,0.35)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.backgroundColor = CORAL;
                (e.currentTarget as HTMLElement).style.boxShadow = "none";
              }}
            >
              CONTACT US
              <span className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center group-hover:bg-white/30 transition-colors">
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path d="M2 6h8M7 3l3 3-3 3" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </span>
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden p-2 text-gray-700"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="メニュー"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-4 py-6 flex flex-col gap-4">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="font-body text-base font-medium text-gray-700 transition-colors py-2"
              style={{ color: "#374151" }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = TEAL; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = "#374151"; }}
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="mt-2 flex items-center justify-center gap-2 text-white font-display font-semibold text-sm px-5 py-3 rounded-full"
            style={{ backgroundColor: CORAL }}
            onClick={() => setMobileOpen(false)}
          >
            CONTACT US →
          </a>
        </div>
      )}
    </header>
  );
}
