/*
  HeroSection Component
  Design: Bold Modernism × Creative Agency
  - Asymmetric layout: left 55% text, right 45% image
  - Giant bold heading with teal/coral color splits
  - Organic blob decorations floating in background
  - Scribble/wave SVG accent
  - Avatar group + social proof
*/
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const HERO_IMAGE = "https://d2xsxph8kpxj0f.cloudfront.net/310519663604498132/PjPJdz5osKY4LCLoqkNJ6D/hero-mockup-Yj3qonxpxh23qqBySTZgcg.webp";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay },
  }),
};

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-white pt-20">
      {/* Background blob - top right teal */}
      <div
        className="absolute top-10 right-0 w-64 h-56 opacity-50 animate-blob pointer-events-none"
        style={{
          background: "rgba(45, 212, 191, 0.22)",
          borderRadius: "60% 40% 70% 30% / 50% 60% 40% 50%",
          filter: "blur(3px)",
        }}
      />
      {/* Background blob - bottom right coral */}
      <div
        className="absolute bottom-20 right-1/4 w-44 h-40 opacity-40 animate-blob-reverse pointer-events-none"
        style={{
          background: "rgba(255, 107, 107, 0.18)",
          borderRadius: "40% 60% 30% 70% / 60% 40% 60% 40%",
          filter: "blur(3px)",
        }}
      />
      {/* Dot grid decoration - top right */}
      <div className="absolute top-28 right-10 opacity-35 hidden lg:block pointer-events-none">
        <svg width="90" height="90" viewBox="0 0 90 90">
          {Array.from({ length: 5 }).map((_, row) =>
            Array.from({ length: 5 }).map((_, col) => (
              <circle
                key={`${row}-${col}`}
                cx={col * 18 + 9}
                cy={row * 18 + 9}
                r="3"
                fill="#FFD93D"
              />
            ))
          )}
        </svg>
      </div>
      {/* Wavy line decoration - mid left */}
      <div className="absolute bottom-1/3 left-[52%] opacity-50 pointer-events-none">
        <svg width="60" height="20" viewBox="0 0 60 20" fill="none">
          <path
            d="M2 10 Q10 2 18 10 Q26 18 34 10 Q42 2 50 10 Q58 18 58 10"
            stroke="#FF6B6B"
            strokeWidth="2.5"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      </div>
      {/* Triangle decorations */}
      <div className="absolute bottom-40 right-[38%] opacity-25 pointer-events-none hidden lg:block">
        <svg width="50" height="40" viewBox="0 0 50 40">
          {[0, 16, 32].map((x) => (
            <polygon
              key={x}
              points={`${x + 8},0 ${x},14 ${x + 16},14`}
              fill="none"
              stroke="#2DD4BF"
              strokeWidth="2"
            />
          ))}
        </svg>
      </div>

      <div className="container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-4 items-center min-h-[calc(100vh-80px)] py-12">
          {/* Left: Text Content */}
          <div className="flex flex-col justify-center">
            <motion.p
              className="font-body text-sm font-medium text-[#1A1A2E] mb-4 tracking-wide"
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0}
            >
              ブランドと、未来をデザインする。
            </motion.p>

            <motion.h1
              className="font-display leading-[0.88] mb-6"
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.1}
            >
              <span className="block font-extrabold text-coral" style={{ fontSize: "clamp(3.2rem, 9vw, 6.5rem)" }}>
                DESIGN
              </span>
              <span className="block font-extrabold text-teal" style={{ fontSize: "clamp(3.2rem, 9vw, 6.5rem)" }}>
                THE FUTURE
              </span>
              <span className="block font-extrabold text-[#1A1A2E]" style={{ fontSize: "clamp(3.2rem, 9vw, 6.5rem)" }}>
                OF YOUR
              </span>
              <div className="flex items-end gap-2">
                <span className="block font-extrabold text-[#1A1A2E]" style={{ fontSize: "clamp(3.2rem, 9vw, 6.5rem)" }}>
                  BRAND
                </span>
                <span className="font-extrabold text-coral leading-[0.88]" style={{ fontSize: "clamp(3.2rem, 9vw, 6.5rem)" }}>.</span>
                {/* Scribble accent */}
                <div className="mb-3 opacity-90">
                  <svg width="56" height="28" viewBox="0 0 56 28" fill="none">
                    <path
                      d="M4 18 Q12 4 20 14 Q28 24 36 10 Q44 0 52 12"
                      stroke="#FFD93D"
                      strokeWidth="3"
                      strokeLinecap="round"
                      fill="none"
                    />
                  </svg>
                </div>
              </div>
            </motion.h1>

            <motion.p
              className="font-body text-base text-gray-600 mb-8 max-w-sm leading-relaxed"
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.25}
            >
              私たちは、スタートアップの想いをカタチにする<br />
              クリエイティブデザインパートナーです。
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row items-start sm:items-center gap-6"
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.35}
            >
              <a
                href="#contact"
                className="flex items-center gap-3 bg-coral text-white font-display font-semibold text-sm px-7 py-3.5 rounded-full hover:bg-[#ff5252] transition-all duration-200 hover:shadow-xl hover:shadow-coral/30 group"
              >
                プロジェクトの相談をする
                <span className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center group-hover:translate-x-1 transition-transform">
                  <ArrowRight size={14} className="text-white" />
                </span>
              </a>
            </motion.div>

            {/* Social proof */}
            <motion.div
              className="flex items-center gap-3 mt-8"
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.45}
            >
              <div className="flex -space-x-2">
                {[
                  { color: "#2DD4BF", letter: "T" },
                  { color: "#FF6B6B", letter: "M" },
                  { color: "#FFD93D", letter: "K" },
                ].map((item, i) => (
                  <div
                    key={i}
                    className="w-9 h-9 rounded-full border-2 border-white flex items-center justify-center text-white text-xs font-bold"
                    style={{ backgroundColor: item.color }}
                  >
                    {item.letter}
                  </div>
                ))}
              </div>
              <div>
                <span className="font-display font-bold text-[#1A1A2E] text-sm">50+</span>
                <span className="font-body text-gray-500 text-sm ml-1">スタートアップの成長を支援</span>
              </div>
            </motion.div>
          </div>

          {/* Right: Hero Image */}
          <motion.div
            className="relative flex justify-center lg:justify-end"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {/* Large teal blob behind image */}
            <div
              className="absolute inset-0 -m-8 animate-blob pointer-events-none"
              style={{
                background: "rgba(45, 212, 191, 0.12)",
                borderRadius: "55% 45% 65% 35% / 45% 55% 45% 55%",
              }}
            />
            <div className="relative z-10 w-full max-w-lg animate-float">
              <img
                src={HERO_IMAGE}
                alt="CreativeFlow Studio - デザインモックアップ"
                className="w-full h-auto object-contain drop-shadow-2xl"
                loading="eager"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
