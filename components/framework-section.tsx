"use client"

import { YinYang } from "./yin-yang"
import { SpringLeaf, GinkgoLeaf, WheatStalk, PineBranch } from "./botanical-icons"

const frameworks = [
  {
    title: "春夏秋冬",
    subtitle: "四季顺应",
    description: "春季嫩芽萌发，夏季繁茂生长，秋季丰收沉淀，冬季内敛蓄养。顺应自然节律，选择当季食材。",
    icon: SpringLeaf
  },
  {
    title: "顺应季节",
    subtitle: "时令饮食",
    description: "跟随四季的韵律变化，品味大地赐予的时令馈赠。清润夏季荷叶，温养秋季银耳，滋补冬季根茎。",
    icon: GinkgoLeaf
  },
  {
    title: "中土不二",
    subtitle: "阴阳平衡",
    description: "以脾胃为中心，调和阴阳五行。温凉寒热，升降浮沉，在平衡中寻找身体的和谐共鸣。",
    icon: WheatStalk
  },
  {
    title: "天然有机",
    subtitle: "回归本真",
    description: "选择无农药、无添加的天然食材，尊重土地与生命。从农场到餐桌，守护每一口的纯净与安心。",
    icon: PineBranch
  }
]

export function FrameworkSection() {
  return (
    <section id="balance" className="py-24 bg-gradient-to-b from-[#f5efe6] to-[#e8dcc8] scroll-mt-20">
      <div className="container mx-auto px-6 lg:px-12">
        {/* 标题区 */}
        <div className="text-center mb-16 space-y-4">
          <p className="text-[#8b7355] tracking-widest text-sm">阴阳哲学背景</p>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-semibold text-[#5a4a3a]">
            植物性饮食教育工作室
          </h2>
          <div className="w-24 h-0.5 bg-[#c9a96e] mx-auto mt-6" />
        </div>
        
        {/* 五大框架按钮 */}
        <div className="flex flex-wrap justify-center gap-4 mb-20">
          {["春夏秋冬", "顺应季节", "中土不二", "阴阳平衡", "天然有机"].map((item) => (
            <button
              key={item}
              className="px-6 py-3 border-2 border-[#5a4a3a] rounded-full text-[#5a4a3a] font-medium hover:bg-[#5a4a3a] hover:text-white transition-colors duration-300"
            >
              {item}
            </button>
          ))}
        </div>
        
        {/* 主视觉区 */}
        <div className="grid lg:grid-cols-2 gap-16 items-start mb-20">
          {/* 阴阳图 */}
          <div className="flex flex-col items-center">
            <p className="text-sm text-[#8b7355] mb-8 tracking-widest">主视觉</p>
            <div className="bg-[#6b7b4c] rounded-3xl p-12 flex items-center justify-center">
              <YinYang size={280} variant="filled" />
            </div>
            <p className="text-sm text-[#8b7b6b] mt-6">阴阳太极</p>
          </div>
          
          {/* 植物插图网格 */}
          <div className="grid grid-cols-2 gap-6">
            {frameworks.map((item, index) => {
              const IconComponent = item.icon
              return (
                <div 
                  key={index} 
                  className="bg-[#faf6f0] rounded-2xl p-6 flex flex-col items-center justify-center aspect-square border border-[#e8dcc8]"
                >
                  <IconComponent size={60} />
                  <p className="text-xs text-[#8b7b6b] mt-3">{item.title}</p>
                </div>
              )
            })}
          </div>
        </div>
        
        {/* 理念说明 */}
        <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
          <div>
            <h3 className="font-serif text-lg font-semibold text-[#5a4a3a] mb-3 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#6b7b4c]" />
              领悟为推首
            </h3>
            <p className="text-[#7a6a5a] leading-relaxed text-sm">
              在每一餐中探索自然的智慧，感受食物与身体的深度对话。我们不仅教授饮食知识，
              更引导您领悟东方哲学中关于平衡与和谐的深刻智慧，让饮食成为修行的一部分。
            </p>
          </div>
          <div>
            <h3 className="font-serif text-lg font-semibold text-[#5a4a3a] mb-3 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#6b7b4c]" />
              庶府大原旗
            </h3>
            <p className="text-[#7a6a5a] leading-relaxed text-sm">
              尊重传统饮食智慧，结合现代科学研究，为您构建完整的植物性饮食体系。
              从食材选择到烹饪方法，从季节调养到体质平衡，全方位呵护您与家人的健康。
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
