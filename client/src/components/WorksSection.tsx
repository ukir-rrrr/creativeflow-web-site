/*
  WorksSection Component
  Design: Bold Modernism × Creative Agency
  - Left: section label + heading + CTA + toful card
  - Right: masonry-style portfolio grid (wavi large, mosh tall, greenly, herize, lighter)
*/
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const WORK_SAAS = "https://d2xsxph8kpxj0f.cloudfront.net/310519663604498132/PjPJdz5osKY4LCLoqkNJ6D/work-saas-TjrbbL69baN7WjSJ4i9QUj.webp";
const WORK_SKINCARE = "https://d2xsxph8kpxj0f.cloudfront.net/310519663604498132/PjPJdz5osKY4LCLoqkNJ6D/work-skincare-ZLGZzkh4AkcBvc3mSvdjGM.webp";
const WORK_APP = "https://d2xsxph8kpxj0f.cloudfront.net/310519663604498132/PjPJdz5osKY4LCLoqkNJ6D/work-app-SKMAasPBJfpA6gttqFsTSM.webp";

export default function WorksSection() {
  return (
    <section id="works" className="py-20 lg:py-28 bg-gray-50/40">
      <div className="container">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <p className="font-body text-xs font-semibold text-teal tracking-widest uppercase mb-4">
              WORKS
            </p>
            <h2 className="font-display font-bold text-3xl lg:text-4xl text-[#1A1A2E] leading-tight">
              アイデアをカタチにした<br />
              プロジェクトの一部をご紹介。
            </h2>
          </motion.div>
          <motion.a
            href="#"
            className="inline-flex items-center gap-2 text-coral font-display font-semibold text-sm hover:gap-3 transition-all duration-200 group self-start lg:self-auto"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            すべての実績を見る
            <span className="w-6 h-6 rounded-full border-2 border-coral flex items-center justify-center group-hover:bg-coral group-hover:text-white transition-all duration-200">
              <ArrowRight size={12} />
            </span>
          </motion.a>
        </div>

        {/* Asymmetric Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Left column: toful (tall) + lighter */}
          <div className="lg:col-span-3 flex flex-col gap-5">
            {/* toful */}
            <motion.div
              className="group relative rounded-2xl overflow-hidden cursor-pointer hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              style={{ backgroundColor: "#EDE8F5" }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0 }}
            >
              <div className="aspect-[3/4] relative overflow-hidden">
                <img
                  src={WORK_APP}
                  alt="toful"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-[#1A1A2E]/0 group-hover:bg-[#1A1A2E]/10 transition-colors duration-300" />
              </div>
              <div className="p-4">
                <p className="font-display font-bold text-sm text-[#1A1A2E]">toful | フィットネス習慣化アプリ</p>
                <p className="font-body text-xs text-gray-500 mt-1">ブランディング / UI/UXデザイン</p>
              </div>
            </motion.div>

            {/* lighter */}
            <motion.div
              className="group relative rounded-2xl overflow-hidden cursor-pointer hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              style={{ backgroundColor: "#FFFBEB" }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.15 }}
            >
              <div className="aspect-[4/3] relative overflow-hidden flex flex-col items-center justify-center gap-3 py-8">
                <span className="font-display font-extrabold text-3xl text-[#1A1A2E] tracking-tight">LIGHTER</span>
                <div className="flex gap-1">
                  {["#FFD93D", "#FF6B6B", "#2DD4BF"].map((c, i) => (
                    <div key={i} className="w-3 h-3 rounded-full" style={{ backgroundColor: c }} />
                  ))}
                </div>
              </div>
              <div className="p-4">
                <p className="font-display font-bold text-sm text-[#1A1A2E]">LIGHTER | シェアオフィス予約</p>
                <p className="font-body text-xs text-gray-500 mt-1">UI/UXデザイン / Webデザイン</p>
              </div>
            </motion.div>
          </div>

          {/* Center column: wavi (large) + greenly */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            {/* wavi */}
            <motion.div
              className="group relative rounded-2xl overflow-hidden cursor-pointer hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              style={{ backgroundColor: "#E8F4FD" }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.05 }}
            >
              <div className="aspect-[16/10] relative overflow-hidden">
                <img
                  src={WORK_SAAS}
                  alt="wavi"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-[#1A1A2E]/0 group-hover:bg-[#1A1A2E]/10 transition-colors duration-300" />
              </div>
              <div className="p-4">
                <p className="font-display font-bold text-sm text-[#1A1A2E]">wavi | 法人向けSaaSプロダクト</p>
                <p className="font-body text-xs text-gray-500 mt-1">UI/UXデザイン / Webデザイン</p>
              </div>
            </motion.div>

            {/* greenly */}
            <motion.div
              className="group relative rounded-2xl overflow-hidden cursor-pointer hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              style={{ backgroundColor: "#E8F5EE" }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <div className="aspect-[4/3] relative overflow-hidden flex flex-col items-center justify-center gap-4 py-8">
                <span className="text-5xl">🌿</span>
                <span className="font-display font-extrabold text-3xl text-[#1A1A2E] tracking-tight">GREENLY</span>
                <p className="font-body text-xs text-gray-500">We ♻ Innovate</p>
              </div>
              <div className="p-4">
                <p className="font-display font-bold text-sm text-[#1A1A2E]">GREENLY | サステナブルプロジェクト</p>
                <p className="font-body text-xs text-gray-500 mt-1">ブランディング / Webデザイン</p>
              </div>
            </motion.div>
          </div>

          {/* Right column: mosh (tall) + herize */}
          <div className="lg:col-span-4 flex flex-col gap-5">
            {/* mosh */}
            <motion.div
              className="group relative rounded-2xl overflow-hidden cursor-pointer hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              style={{ backgroundColor: "#F5F0EC" }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <div className="aspect-[4/3] relative overflow-hidden">
                <img
                  src={WORK_SKINCARE}
                  alt="MOSH"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-[#1A1A2E]/0 group-hover:bg-[#1A1A2E]/10 transition-colors duration-300" />
              </div>
              <div className="p-4">
                <p className="font-display font-bold text-sm text-[#1A1A2E]">MOSH | D2Cスキンケアブランド</p>
                <p className="font-body text-xs text-gray-500 mt-1">ブランディング / パッケージデザイン</p>
              </div>
            </motion.div>

            {/* herize */}
            <motion.div
              className="group relative rounded-2xl overflow-hidden cursor-pointer hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              style={{ backgroundColor: "#FFF0F5" }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.25 }}
            >
              <div className="aspect-[4/3] relative overflow-hidden flex flex-col items-center justify-center gap-4 py-8">
                <span className="text-5xl">💼</span>
                <span className="font-display font-extrabold text-3xl text-[#1A1A2E] tracking-tight">herize</span>
                <p className="font-body text-xs text-gray-500">女性向けキャリア支援</p>
              </div>
              <div className="p-4">
                <p className="font-display font-bold text-sm text-[#1A1A2E]">herize | 女性向けキャリア支援メディア</p>
                <p className="font-body text-xs text-gray-500 mt-1">Webデザイン / コンテンツ制作</p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
