/*
  CTABanner Component
  Design: Bold Modernism × Creative Agency
  - Gradient background: teal → coral (left to right)
  - Large bold white text on left
  - Paper airplane SVG illustration
  - White CTA button with coral text
*/
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function CTABanner() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden py-20 lg:py-24"
      style={{
        background: "linear-gradient(120deg, #2DD4BF 0%, #4ECDC4 25%, #FF9A7B 65%, #FF6B6B 100%)",
      }}
    >
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-32 h-32 rounded-full bg-white/5 -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-48 h-48 rounded-full bg-white/5 translate-x-1/3 translate-y-1/3" />

      {/* Paper airplane SVG */}
      <div className="absolute right-1/4 top-1/2 -translate-y-1/2 opacity-25 hidden lg:block pointer-events-none">
        <svg width="200" height="160" viewBox="0 0 200 160" fill="none">
          {/* Dashed curved path */}
          <path
            d="M20 130 Q60 80 100 90 Q140 100 160 50 Q170 30 180 20"
            stroke="white"
            strokeWidth="2"
            strokeDasharray="8 6"
            fill="none"
          />
          {/* Loop circle */}
          <circle cx="80" cy="110" r="22" stroke="white" strokeWidth="2" strokeDasharray="8 6" fill="none" />
          {/* Paper airplane */}
          <g transform="translate(155, 15) rotate(-30)">
            <polygon points="0,0 -20,8 -5,3" fill="white" />
            <polygon points="0,0 -20,8 -12,-2" fill="rgba(255,255,255,0.7)" />
          </g>
        </svg>
      </div>

      <div className="container relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-10">
          {/* Left: Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2
              className="font-display font-extrabold text-white leading-tight mb-3"
              style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)" }}
            >
              LET'S CREATE<br />
              SOMETHING AMAZING.
            </h2>
            <p className="font-body text-white/85 text-base">
              一緒に、ワクワクする未来をつくりましょう。
            </p>
          </motion.div>

          {/* Right: CTA Button */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="shrink-0"
          >
            <a
              href="mailto:hello@creativeflow.studio"
              className="flex items-center gap-3 bg-white font-display font-bold text-base px-8 py-4 rounded-full hover:shadow-2xl hover:scale-105 transition-all duration-200 group whitespace-nowrap"
              style={{ color: "#FF6B6B" }}
            >
              プロジェクトの相談をする
              <span
                className="w-8 h-8 rounded-full flex items-center justify-center group-hover:translate-x-1 transition-transform"
                style={{ backgroundColor: "#FF6B6B" }}
              >
                <ArrowRight size={16} className="text-white" />
              </span>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
