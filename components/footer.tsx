"use client"
import { YinYang } from "./yin-yang"

export function Footer() {
  return (
    <footer className="bg-[#2C2825] text-[#FDFBF7] py-20 border-t border-[#4A4036]">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 lg:col-span-2">
            <div className="flex items-center gap-4 mb-6">
              <div className="text-[#A67C52]">
                <YinYang size={32} variant="outline" />
              </div>
              <span className="font-serif text-xl tracking-widest">全植共创厨房</span>
            </div>
            <p className="font-sans text-[#8C7A6B] text-sm leading-relaxed max-w-sm font-light">
              回归自然，顺应天时。<br />
              在这里，我们用科学植物饮食，重新建立人与食物、人与土地、人与自身的平衡连接。
            </p>
          </div>
          
          <div>
            <h4 className="font-sans text-xs tracking-[0.2em] uppercase text-[#A67C52] mb-6">快捷导航</h4>
            <ul className="space-y-4 font-sans text-sm text-[#8C7A6B] font-light">
              <li><a href="#ideas" className="hover:text-[#FDFBF7] transition-colors">核心理念</a></li>
              <li><a href="#science" className="hover:text-[#FDFBF7] transition-colors">营养科学</a></li>
              <li><a href="#guide" className="hover:text-[#FDFBF7] transition-colors">饮食指南</a></li>
              <li><a href="#course" className="hover:text-[#FDFBF7] transition-colors">近期课程</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-sans text-xs tracking-[0.2em] uppercase text-[#A67C52] mb-6">联系我们</h4>
            <p className="font-sans text-sm text-[#8C7A6B] font-light leading-loose">
              微信公众号：全植共创厨房<br />
              Email：contact@wholeplant.cn
            </p>
          </div>
        </div>
        
        <div className="border-t border-[#4A4036] pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-sans text-xs text-[#6B5A4D] font-light">
            © {new Date().getFullYear()} 全植共创厨房 Whole Plant Co-creation Kitchen. All rights reserved.
          </p>
          <div className="font-sans text-xs text-[#6B5A4D] font-light flex gap-4">
            <a href="#" className="hover:text-[#A67C52] transition-colors">隐私政策</a>
            <a href="#" className="hover:text-[#A67C52] transition-colors">服务条款</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
