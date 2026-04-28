"use client"

import { YinYang } from "./yin-yang"

const testimonials = [
  {
    title: "学员反馈",
    content: "收获颇丰，重新理解食物与身体的平衡"
  },
  {
    title: "学员反馈", 
    content: "课程让我学会用自然食材调理体质"
  }
]

export function TestimonialsSection() {
  return (
    <section id="ingredients" className="py-24 relative overflow-hidden scroll-mt-20">
      {/* 背景 */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#f5efe6] to-[#d4c5a9]" />
      
      {/* 大型阴阳装饰 */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/4">
        <YinYang size={600} variant="default" />
      </div>
      
      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* 左侧留白区域 - 给阴阳图腾位置 */}
          <div className="hidden lg:flex items-center justify-center">
            {/* 蔬菜装饰 */}
            <div className="relative">
              <img 
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/68ce30441834787c83d3d61cc418e600-kHwhgluys4kfBdFQaBADYoSRCOoSL4.jpg"
                alt="新鲜有机蔬果"
                className="w-full max-w-md rounded-2xl shadow-lg opacity-90"
              />
            </div>
          </div>
          
          {/* 右侧文字内容 */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-semibold text-[#5a4a3a]">
                食育之道 · 学员反馈
              </h2>
              <p className="text-lg text-[#7a6a5a]">
                以阴阳哲学探索饮食智慧
              </p>
            </div>
            
            <div className="space-y-6">
              {testimonials.map((item, index) => (
                <div key={index} className="space-y-2">
                  <h3 className="font-semibold text-[#8b7355]">{item.title}</h3>
                  <p className="text-[#6b5b4b] text-lg leading-relaxed">
                    {item.content}
                  </p>
                </div>
              ))}
            </div>
            
            <div className="pt-8">
              <p className="text-sm text-[#8b7b6b] tracking-widest">饮食教育工作室</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
