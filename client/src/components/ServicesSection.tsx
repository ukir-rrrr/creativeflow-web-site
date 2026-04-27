/*
  ServicesSection Component
  Design: Bold Modernism × Creative Agency
  - Light gray background
  - Left: section label + heading + description + CTA link
  - Right: 3 service cards with colored icon backgrounds
  - Cards: Brand Design (teal), UI/UX Design (yellow), Web & Graphic (coral)
*/
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const services = [
  {
    title: "BRAND DESIGN",
    titleJa: "ブランドデザイン",
    desc: "ブランド戦略、ロゴ、VI開発など一貫したブランド体験を設計します。",
    bg: "#E8FAF8",
    iconBg: "rgba(45,212,191,0.15)",
    iconColor: "#2DD4BF",
    icon: (
      <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
        {/* Hanger / brand icon */}
        <circle cx="22" cy="10" r="4" stroke="currentColor" strokeWidth="2" />
        <path d="M22 14v4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M10 34l12-16 12 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M8 34h28" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M18 26h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "UI/UX DESIGN",
    titleJa: "UI/UXデザイン",
    desc: "ユーザー視点で考え抜いた体験設計で、プロダクトの価値を高めます。",
    bg: "#FFF9E6",
    iconBg: "rgba(255,217,61,0.2)",
    iconColor: "#D4A017",
    icon: (
      <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
        <rect x="6" y="8" width="32" height="22" rx="3" stroke="currentColor" strokeWidth="2" />
        <path d="M16 34h12M22 30v4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <rect x="11" y="13" width="22" height="12" rx="2" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="22" cy="19" r="3" stroke="currentColor" strokeWidth="1.5" />
        <path d="M14 19h5M25 19h5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "WEB & GRAPHIC",
    titleJa: "Web・グラフィック制作",
    desc: "魅力を伝えるWebサイトやLP、資料など幅広いクリエイティブを制作します。",
    bg: "#FFF0F0",
    iconBg: "rgba(255,107,107,0.15)",
    iconColor: "#FF6B6B",
    icon: (
      <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
        {/* Megaphone / broadcast icon */}
        <path d="M10 16v12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M10 16l20-8v28L10 28" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
        <rect x="6" y="16" width="4" height="12" rx="2" fill="currentColor" opacity="0.3" />
        <path d="M34 18c2 1.5 2 6.5 0 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M10 28l2 8h4l-2-8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-20 lg:py-28" style={{ backgroundColor: "#F8FAFB" }}>
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start">
          {/* Left: Description */}
          <motion.div
            className="lg:col-span-4"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="font-body text-xs font-semibold text-teal tracking-widest uppercase mb-4">
              SERVICES
            </p>
            <h2 className="font-display font-bold text-3xl lg:text-4xl text-[#1A1A2E] leading-tight mb-6">
              課題をデザインで解決し、<br />
              ビジネスを加速させる。
            </h2>
            <p className="font-body text-gray-600 text-sm leading-relaxed mb-8">
              戦略からデザイン、開発まで、<br />
              一貫したクリエイティブ支援で<br />
              プロダクトとブランドの価値を最大化します。
            </p>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 font-display font-semibold text-sm hover:gap-3 transition-all duration-200 group"
              style={{ color: "#2DD4BF" }}
            >
              サービス一覧を見る
              <span
                className="w-6 h-6 rounded-full border-2 flex items-center justify-center group-hover:text-white transition-all duration-200"
                style={{ borderColor: "#2DD4BF", color: "#2DD4BF" }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.backgroundColor = "#2DD4BF";
                  (e.currentTarget as HTMLElement).style.color = "white";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.backgroundColor = "transparent";
                  (e.currentTarget as HTMLElement).style.color = "#2DD4BF";
                }}
              >
                <ArrowRight size={12} />
              </span>
            </a>

            {/* Wave decoration */}
            <div className="mt-12 opacity-30">
              <svg width="80" height="30" viewBox="0 0 80 30" fill="none">
                <path d="M4 15 Q14 3 24 15 Q34 27 44 15 Q54 3 64 15 Q74 27 76 15" stroke="#2DD4BF" strokeWidth="2.5" strokeLinecap="round" fill="none" />
              </svg>
            </div>
          </motion.div>

          {/* Right: Service Cards */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-5">
            {services.map((service, i) => (
              <motion.div
                key={service.title}
                className="group relative bg-white rounded-2xl p-6 border border-gray-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                {/* Icon */}
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6"
                  style={{ backgroundColor: service.bg, color: service.iconColor }}
                >
                  {service.icon}
                </div>

                <h3 className="font-display font-bold text-base text-[#1A1A2E] mb-1 leading-tight">
                  {service.title}
                </h3>
                <p className="font-body text-xs text-gray-400 mb-3">{service.titleJa}</p>
                <p className="font-body text-sm text-gray-600 leading-relaxed">
                  {service.desc}
                </p>

                {/* Arrow */}
                <div
                  className="absolute bottom-5 right-5 w-8 h-8 rounded-full bg-gray-100 group-hover:bg-teal flex items-center justify-center transition-colors duration-200"
                >
                  <ArrowRight size={14} className="text-gray-400 group-hover:text-white transition-colors" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
