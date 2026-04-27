/*
  StrengthsSection Component
  Design: Bold Modernism × Creative Agency
  - White background
  - Left: section label + heading + CTA
  - Right: 4 strength items with icons in a row
*/
import { motion } from "framer-motion";
import { ArrowRight, Users, Layers, Zap, TrendingUp } from "lucide-react";

const strengths = [
  {
    Icon: Users,
    color: "#2DD4BF",
    title: "スタートアップ特化",
    desc: "成長フェーズの課題を理解し、スピード感ある支援を行います。",
  },
  {
    Icon: Layers,
    color: "#FF6B6B",
    title: "戦略から一貫支援",
    desc: "リサーチ・戦略からデザイン、実装まで一気通貫でサポート。",
  },
  {
    Icon: Zap,
    color: "#FFD93D",
    title: "クリエイティブの力",
    desc: "ブランドの魅力を最大化する独自のクリエイティブを提供。",
  },
  {
    Icon: TrendingUp,
    color: "#2DD4BF",
    title: "成果にコミット",
    desc: "見た目だけでなく、ビジネスの成長につながるデザインを。",
  },
];

export default function StrengthsSection() {
  return (
    <section id="strengths" className="py-20 lg:py-28 bg-white">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left */}
          <motion.div
            className="lg:col-span-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <p className="font-body text-xs font-semibold text-teal tracking-widest uppercase mb-4">
              STRENGTHS
            </p>
            <h2 className="font-display font-bold text-3xl lg:text-4xl text-[#1A1A2E] leading-tight mb-8">
              スタートアップに寄り添う、<br />
              私たちの強み。
            </h2>
            <a
              href="#about"
              className="inline-flex items-center gap-2 text-teal font-display font-semibold text-sm hover:gap-3 transition-all duration-200 group"
            >
              私たちについて見る
              <span className="w-6 h-6 rounded-full border-2 border-teal flex items-center justify-center group-hover:bg-teal group-hover:text-white transition-all duration-200">
                <ArrowRight size={12} />
              </span>
            </a>
          </motion.div>

          {/* Right: Strengths Grid */}
          <div className="lg:col-span-8 grid grid-cols-2 lg:grid-cols-4 gap-8">
            {strengths.map((item, i) => (
              <motion.div
                key={item.title}
                className="flex flex-col items-center text-center gap-4"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center"
                  style={{ backgroundColor: `${item.color}18` }}
                >
                  <item.Icon size={28} style={{ color: item.color }} />
                </div>
                <h3 className="font-display font-bold text-sm text-[#1A1A2E]">
                  {item.title}
                </h3>
                <p className="font-body text-xs text-gray-500 leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
