"use client"

import { YinYang } from "./yin-yang"

export function HeroSection() {
  return (
    <section className="relative pt-48 pb-32 flex items-center justify-center overflow-hidden bg-[#FDFBF7]">
      {/* 极简背景光影，无过度渐变，仅自然留白 */}
      <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-gradient-to-bl from-[#F4EFE6]/50 to-transparent rounded-full blur-[100px] opacity-60"></div>
      
      <div className="container mx-auto px-6 lg:px-12 relative z-10 text-center max-w-5xl">
        <div className="inline-flex flex-col items-center justify-center mb-12">
          <div className="w-[1px] h-16 bg-gradient-to-b from-transparent to-[#A67C52] mb-6"></div>
          <span className="text-[#8C7A6B] uppercase tracking-[0.3em] text-xs font-sans">Campbell Plant-Based Nutrition</span>
        </div>
        
        <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-medium text-[#2C2825] mb-8 leading-[1.15] tracking-wide">
          东方智慧 · <span className="text-[#5A6B4C]">科学植物饮食</span>
        </h1>
        
        <p className="font-sans text-lg md:text-xl text-[#6B5A4D] max-w-3xl mx-auto mb-16 leading-relaxed font-light">
          融合科学实证与东方养生智慧，构建适合中国人、平衡身心、回归自然的全植物饮食体系。
        </p>
        
        <div className="flex flex-col items-center justify-center space-y-8">
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-4 text-sm md:text-base font-serif text-[#4A4036]">
            <span>一物全体</span>
            <span className="w-1 h-1 rounded-full bg-[#A67C52]/50"></span>
            <span>身土不二</span>
            <span className="w-1 h-1 rounded-full bg-[#A67C52]/50"></span>
            <span>阴阳平衡</span>
            <span className="w-1 h-1 rounded-full bg-[#A67C52]/50"></span>
            <span>天然有机</span>
            <span className="w-1 h-1 rounded-full bg-[#A67C52]/50"></span>
            <span>药食同源</span>
          </div>
          
          <a 
            href="#ideas"
            className="group relative inline-flex items-center justify-center px-10 py-4 bg-[#2C2825] text-[#FDFBF7] text-sm tracking-widest uppercase overflow-hidden transition-all duration-500 hover:bg-[#5A6B4C]"
          >
            <span className="relative z-10 transition-transform duration-500 group-hover:-translate-y-10">了解核心理念</span>
            <span className="absolute inset-0 z-10 flex items-center justify-center translate-y-10 transition-transform duration-500 group-hover:translate-y-0">
              探索平衡之道
            </span>
          </a>
        </div>
      </div>
    </section>
  )
}

