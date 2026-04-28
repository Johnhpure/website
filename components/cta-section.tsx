"use client"

import { Button } from "@/components/ui/button"
import { YinYang } from "./yin-yang"

export function CTASection() {
  return (
    <section id="courses" className="py-24 bg-[#6b7b4c] relative overflow-hidden scroll-mt-20">
      {/* 装饰元素 */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/4 opacity-10">
        <YinYang size={500} variant="outline" />
      </div>
      
      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <div className="max-w-3xl mx-auto text-center space-y-8">
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-semibold text-white leading-tight text-balance">
            开启您的平衡饮食之旅
          </h2>
          <p className="text-[#d4e8c8] text-lg leading-relaxed max-w-xl mx-auto">
            加入我们的课程，学习如何通过阴阳平衡的植物性饮食，
            滋养身体、调和身心，活出自然健康的生活方式。
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-4">
            <Button 
              size="lg" 
              className="bg-white text-[#6b7b4c] hover:bg-[#f5efe6] px-8 py-6 text-lg rounded-full font-medium"
            >
              立即预约体验课
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-white text-white hover:bg-white/10 px-8 py-6 text-lg rounded-full"
            >
              了解课程详情
            </Button>
          </div>
          <p className="text-sm text-[#a8c898] pt-4">
            首次体验课免费 · 无需任何承诺
          </p>
        </div>
      </div>
    </section>
  )
}
