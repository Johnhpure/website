"use client"

import { SpringLeaf, GinkgoLeaf, WheatStalk, PineBranch } from "./botanical-icons"

const seasons = [
  {
    title: "春夏秋冬",
    description: "春季嫩芽萌发的滋养，追随自然的韵律，品味每个季节独有的馈赠。顺应节气变化，选择应季食材，让身体与天地同频共振。",
    icon: SpringLeaf,
    color: "#6b7b4c"
  },
  {
    title: "顺应季节",
    description: "夏季荷叶的清爽生息，秋季银耳的温润滋补，冬季根茎的厚重养护。每个季节都有其独特的饮食智慧，等待我们去发现和践行。",
    icon: GinkgoLeaf,
    color: "#6b7b4c"
  },
  {
    title: "中土不二",
    subtitle: "阴阳平衡",
    description: "秋季哲学，冬季哲学的厚重深沉。以脾胃为中心的饮食调理，追求阴阳的动态平衡，达到身心的和谐统一。",
    icon: WheatStalk,
    color: "#c9a96e"
  },
  {
    title: "天然有机",
    description: "四季更替中的自然循环，精心选择与每个季节相契合的食材，远离农药化肥，回归食物的本真滋味。",
    icon: PineBranch,
    color: "#5a6b4c"
  }
]

export function SeasonsSection() {
  return (
    <section id="seasons" className="py-24 bg-gradient-to-b from-[#e8dcc8] to-[#d4c5a9] scroll-mt-20">
      <div className="container mx-auto px-6 lg:px-12">
        {/* 标题区 */}
        <div className="text-center mb-16 space-y-4">
          <p className="text-[#8b7355] tracking-widest text-sm">阴阳哲学背景</p>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-semibold text-[#5a4a3a]">
            植物性饮食教育工作室
          </h2>
          <div className="w-24 h-0.5 bg-[#c9a96e] mx-auto mt-6" />
        </div>
        
        {/* 四季卡片 */}
        <div className="space-y-6 max-w-3xl mx-auto">
          {seasons.map((season, index) => {
            const IconComponent = season.icon
            return (
              <div 
                key={index}
                className="bg-[#faf6f0] rounded-2xl p-8 flex flex-col md:flex-row items-start md:items-center gap-6 border border-[#e8dcc8] shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex-1 space-y-3">
                  <h3 className="font-serif text-2xl md:text-3xl font-semibold text-[#5a4a3a]">
                    {season.title}
                  </h3>
                  <div className="w-12 h-0.5 bg-[#c9a96e]" />
                  {season.subtitle && (
                    <p className="text-lg text-[#7a6a5a] font-medium">{season.subtitle}</p>
                  )}
                  <p className="text-[#8b7b6b] leading-relaxed">
                    {season.description}
                  </p>
                </div>
                <div className="flex-shrink-0">
                  <IconComponent size={100} />
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
