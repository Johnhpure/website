"use client"

import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion"
import { Check, Leaf, Heart, Sun, Circle } from "lucide-react"

function SectionTitle({ title, subtitle, desc }: { title: string, subtitle: string, desc?: string }) {
  return (
    <div className="text-center mb-20 relative max-w-2xl mx-auto">
      <h2 className="font-serif text-3xl md:text-4xl font-medium text-[#2C2825] mb-4 tracking-wide">{title}</h2>
      <p className="text-[#8C7A6B] uppercase tracking-[0.2em] text-xs font-sans mb-6">{subtitle}</p>
      {desc && <p className="font-sans text-sm text-[#6B5A4D] font-light leading-relaxed">{desc}</p>}
      <div className="w-[1px] h-12 bg-gradient-to-b from-[#A67C52] to-transparent mx-auto mt-8"></div>
    </div>
  )
}

function MinimalCard({ title, desc, icon: Icon }: { title: string, desc: string, icon?: React.ElementType }) {
  return (
    <div className="group bg-transparent p-10 flex flex-col items-center text-center transition-all duration-500 hover:bg-[#F9F7F1] border border-transparent hover:border-[#EAE5D9]">
      {Icon && <div className="mb-8 text-[#A67C52] opacity-80 group-hover:scale-110 transition-transform duration-500"><Icon size={32} strokeWidth={1} /></div>}
      <h3 className="font-serif text-xl font-medium text-[#2C2825] mb-4 tracking-wider">{title}</h3>
      <p className="font-sans text-[15px] text-[#6B5A4D] font-light leading-loose">{desc}</p>
    </div>
  )
}

export function IdeasSection() {
  return (
    <section id="ideas" className="py-32 bg-[#FDFBF7]">
      <div className="container mx-auto px-6 lg:px-12">
        <SectionTitle 
          title="五大核心理念" 
          subtitle="Five Core Principles" 
          desc="全食养身，不二顺天，阴阳为纲，有机归真，食即是药" 
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-12 gap-x-8 max-w-6xl mx-auto border-t border-b border-[#EAE5D9] py-12 divide-y md:divide-y-0 md:divide-x divide-[#EAE5D9]">
          <MinimalCard icon={Circle} title="一物全体" desc="食不厌精，全谷物、全果实，根茎叶皮皆入膳，完整营养方养人。" />
          <MinimalCard icon={Leaf} title="身土不二" desc="吃在当地，食在当季。一方水土养一方人，与脚下的土地同呼吸。" />
          <MinimalCard icon={Sun} title="阴阳平衡" desc="寒热温凉，五味调和。餐盘里的阴阳，就是身体里的安康。" />
          <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-2 gap-y-12 gap-x-8 border-t border-[#EAE5D9] pt-12 md:divide-x divide-[#EAE5D9]">
            <MinimalCard title="天然有机" desc="远离添加，敬畏自然。食材本真之味，才是最好的滋味。" />
            <MinimalCard icon={Heart} title="药食同源" desc="厨房即药房，三餐即疗愈。以食为药，以养代治，生生不息。" />
          </div>
        </div>
      </div>
    </section>
  )
}

export function SystemsSection() {
  return (
    <section className="py-32 bg-[#F4EFE6]">
      <div className="container mx-auto px-6 lg:px-12">
        <SectionTitle title="三大核心体系" subtitle="Three Core Systems" />
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 max-w-6xl mx-auto">
          {/* Main Core */}
          <div className="lg:col-span-3 bg-[#FDFBF7] p-12 border border-[#EAE5D9] transition-all hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)]">
            <h3 className="font-serif text-2xl font-medium text-[#2C2825] mb-6 text-center">全植共创厨房 · 核心业务</h3>
            <p className="font-sans text-center text-[#5A6B4C] mb-8 tracking-widest text-sm">100%纯天然全植物饮食教学空间</p>
            
            <div className="grid md:grid-cols-3 gap-8">
              <div className="space-y-4">
                <h4 className="font-sans text-[#A67C52] text-sm uppercase tracking-widest border-b border-[#EAE5D9] pb-2">教学模块</h4>
                <ul className="space-y-3 font-sans text-[15px] text-[#6B5A4D] font-light">
                  <li className="flex items-start gap-2"><Check size={16} className="mt-1 text-[#5A6B4C]" /> 料理 · 发酵 · 甜品 · 汤品</li>
                  <li className="flex items-start gap-2"><Check size={16} className="mt-1 text-[#5A6B4C]" /> 天然调味品与酱汁</li>
                  <li className="flex items-start gap-2"><Check size={16} className="mt-1 text-[#5A6B4C]" /> 中西国际料理</li>
                  <li className="flex items-start gap-2"><Check size={16} className="mt-1 text-[#5A6B4C]" /> 香料深度开发</li>
                </ul>
              </div>
              <div className="space-y-4">
                <h4 className="font-sans text-[#A67C52] text-sm uppercase tracking-widest border-b border-[#EAE5D9] pb-2">服务对象</h4>
                <ul className="space-y-3 font-sans text-[15px] text-[#6B5A4D] font-light">
                  <li className="flex items-start gap-2"><Check size={16} className="mt-1 text-[#5A6B4C]" /> 传统餐饮转型指导</li>
                  <li className="flex items-start gap-2"><Check size={16} className="mt-1 text-[#5A6B4C]" /> 私人 / 团队定制</li>
                  <li className="flex items-start gap-2"><Check size={16} className="mt-1 text-[#5A6B4C]" /> 医务工作团队定制</li>
                </ul>
              </div>
              <div className="space-y-4">
                <h4 className="font-sans text-[#A67C52] text-sm uppercase tracking-widest border-b border-[#EAE5D9] pb-2">课程形式</h4>
                <ul className="space-y-3 font-sans text-[15px] text-[#6B5A4D] font-light">
                  <li className="flex items-start gap-2"><Check size={16} className="mt-1 text-[#5A6B4C]" /> 系统线上课程</li>
                  <li className="flex items-start gap-2"><Check size={16} className="mt-1 text-[#5A6B4C]" /> 线下沉浸式生活营</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-[#FDFBF7] p-10 border border-[#EAE5D9] lg:col-span-1">
            <h3 className="font-serif text-xl font-medium text-[#2C2825] mb-4">T. Colin Campbell</h3>
            <p className="font-sans text-[15px] text-[#6B5A4D] font-light leading-relaxed">柯林·坎贝尔的营养整体论。提倡全植物、全食物、全谷物饮食。拒绝拆分式补充，基于中国健康调查核心研究。</p>
          </div>

          <div className="bg-[#FDFBF7] p-10 border border-[#EAE5D9] lg:col-span-2">
            <h3 className="font-serif text-xl font-medium text-[#2C2825] mb-4">Macrobiotics 平衡饮食</h3>
            <p className="font-sans text-[15px] text-[#6B5A4D] font-light leading-relaxed">
              阴阳平衡、顺天时，调阴阳；循古法，食本源。<br/>
              将东方哲学与日常餐盘结合，通向长寿与高质量生命的生活方式。人类的健康与命运，取决于顺应自然与遵循法则的天道。
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

function CollapseBox({ title, children, defaultOpen = false }: { title: string, children: React.ReactNode, defaultOpen?: boolean }) {
  return (
    <div className="border-b border-[#EAE5D9] mb-4 last:border-0 last:mb-0">
      <Accordion type="single" collapsible defaultValue={defaultOpen ? "item-1" : undefined} className="w-full">
        <AccordionItem value="item-1" className="border-none">
          <AccordionTrigger className="font-serif text-xl md:text-2xl font-medium text-[#2C2825] hover:no-underline py-6 [&[data-state=open]>svg]:text-[#5A6B4C] hover:text-[#5A6B4C] transition-colors">
            {title}
          </AccordionTrigger>
          <AccordionContent className="pt-2 pb-8 font-sans text-[15px] text-[#6B5A4D] font-light leading-[1.8] whitespace-pre-wrap">
            {children}
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  )
}

export function ScienceSection() {
  return (
    <section id="science" className="py-32 bg-[#FDFBF7]">
      <div className="container mx-auto px-6 lg:px-12">
        <SectionTitle title="营养科学" subtitle="Plant-Based Nutrition" />
        
        <div className="max-w-4xl mx-auto space-y-2">
          <CollapseBox title="T. Colin Campbell 的营养整体论" defaultOpen>
            <div className="space-y-8">
              <div>
                <h4 className="font-serif text-lg text-[#5A6B4C] mb-2">核心思想 Core Idea</h4>
                <p>健康的真谛在于选择完整、天然的食物，它们如何作为一个整体来滋养我们的身体，而非拆分地"吃药"式补充单一营养素。传统观念里总觉得大鱼大肉有营养，但《中国健康调查》发现真正让人体健康不生病的，恰恰是全植物、全食物、全谷物为基础的天然饮食。</p>
              </div>
              
              <div className="pl-6 border-l-2 border-[#EAE5D9]">
                <h4 className="font-serif text-lg text-[#A67C52] mb-2">现代人的两大问题</h4>
                <p className="mb-2"><strong className="font-medium text-[#2C2825]">营养不良：</strong>不是没吃饱，而是膳食纤维、植物化学物等"全食物营养"摄入不足。</p>
                <p><strong className="font-medium text-[#2C2825]">营养过剩：</strong>热量、脂肪、动物蛋白摄入过多，身体负担过重引发慢性病。</p>
              </div>
              
              <div className="bg-[#F9F7F1] p-6">
                <h4 className="font-serif text-lg text-[#2C2825] mb-2">实践建议</h4>
                <p>别光想着补什么营养素，要多想想整体吃什么！把饭碗里的肉减少一半，换成豆类、蔬菜、全谷物，用完整的天然食物滋养身体。</p>
              </div>
            </div>
          </CollapseBox>
        </div>
      </div>
    </section>
  )
}

export function MacroSection() {
  return (
    <section id="macro" className="py-10">
      <div className="container mx-auto px-4 lg:px-8 max-w-4xl">
        <CollapseBox title="Macrobiotics 平衡饮食">
          {"Macrobiotics\n阴阳平衡 + 自然饮食\n“macro”=长久/大，“bios”=生命\n通向长寿与高质量生命的生活方式\n人类的健康与命运，取决于顺应自然与遵循法则的天道"}
        </CollapseBox>
      </div>
    </section>
  )
}

export function ChallengeSection() {
  return (
    <section id="28day" className="py-10">
      <div className="container mx-auto px-4 lg:px-8 max-w-4xl">
        <CollapseBox title="28天公益植物饮食挑战">
          {"每年春季举办为期四周的线上公益活动，Carole陪伴大家践行纯植物饮食生活方式。\n\n四周 = 细胞更新周期 + 饮食习惯养成周期，让你亲眼看见身体的积极变化。\n\n活动正在规划中，敬请期待！"}
        </CollapseBox>
      </div>
    </section>
  )
}

export function FoodSection() {
  const foods = [
    { title: "全谷杂粮", en: "Whole Grains", items: "糙米、小米、燕麦、藜麦、玉米、全麦等" },
    { title: "豆类蛋白", en: "Beans & Legumes", items: "黄豆、黑豆、豆腐、鹰嘴豆、味噌等" },
    { title: "蔬菜菌藻", en: "Veggies & Fungi", items: "叶菜、根茎、菌菇、海带、紫菜、芽菜等" },
    { title: "坚果种子", en: "Nuts & Seeds", items: "芝麻、亚麻籽、核桃、杏仁、南瓜子等" },
    { title: "温和水果", en: "Mild Fruits", items: "苹果、梨、葡萄、蓝莓、少量应季水果" },
    { title: "天然饮品", en: "Natural Drinks", items: "白开水、糙米茶、大麦茶、味噌汤、姜枣水" }
  ]

  return (
    <section id="food" className="py-32 bg-[#FDFBF7]">
      <div className="container mx-auto px-6 lg:px-12">
        <SectionTitle title="全植食材库" subtitle="Whole Plant Library" />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 max-w-5xl mx-auto border border-[#EAE5D9]">
          {foods.map((food, i) => (
            <div key={i} className={`p-10 transition-colors duration-500 hover:bg-[#F9F7F1] 
              ${(i+1)%3 !== 0 ? 'lg:border-r border-[#EAE5D9]' : ''} 
              ${i < 3 ? 'lg:border-b border-[#EAE5D9]' : ''}
              ${(i+1)%2 !== 0 ? 'md:border-r md:max-lg:border-[#EAE5D9]' : ''}
              ${i < 4 ? 'md:max-lg:border-b border-[#EAE5D9]' : ''}
              ${i < 5 ? 'max-md:border-b border-[#EAE5D9]' : ''}
            `}>
              <p className="text-[10px] text-[#A67C52] tracking-widest uppercase mb-3 font-sans">{food.en}</p>
              <h3 className="font-serif text-xl font-medium text-[#2C2825] mb-4">{food.title}</h3>
              <p className="font-sans text-[14px] text-[#6B5A4D] font-light leading-loose">{food.items}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function GuideSection() {
  return (
    <section id="guide" className="py-32 bg-[#F4EFE6]">
      <div className="container mx-auto px-6 lg:px-12">
        <SectionTitle title="平衡餐盘搭配" subtitle="Balanced Plate Guide" desc="以东方哲学为根，科学营养为尺，让健康饮食融入每一天" />
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-5xl mx-auto items-center">
          <div className="lg:col-span-1 space-y-8">
            <div className="border-b border-[#EAE5D9] pb-6">
              <h3 className="font-serif text-xl text-[#2C2825] mb-3">烹饪原则</h3>
              <p className="font-sans text-sm text-[#6B5A4D] font-light leading-relaxed">蒸、煮、炖、焯、轻炒<br/>保留营养与食材本味，远离过度加工</p>
            </div>
            <div>
              <h3 className="font-serif text-xl text-[#2C2825] mb-3">生活习惯</h3>
              <p className="font-sans text-sm text-[#6B5A4D] font-light leading-relaxed">三餐定时、七分饱、细嚼慢咽<br/>顺应日出日落，规律作息、心情平和</p>
            </div>
          </div>
          
          <div className="lg:col-span-2 bg-[#FDFBF7] p-12 lg:p-16 flex flex-col items-center justify-center text-center shadow-sm">
            <div className="w-48 h-48 rounded-full border border-[#D9C8A9] flex items-center justify-center relative mb-8">
              <div className="absolute inset-2 rounded-full border border-dashed border-[#A67C52]/30"></div>
              <div className="text-center">
                <span className="block font-serif text-3xl text-[#5A6B4C] mb-1">50%</span>
                <span className="font-sans text-xs tracking-widest text-[#6B5A4D]">全谷物</span>
              </div>
            </div>
            <h3 className="font-serif text-2xl text-[#2C2825] mb-4">理想饮食结构</h3>
            <p className="font-sans text-[#6B5A4D] font-light tracking-wide">
              <span className="text-[#5A6B4C] font-medium">全谷50%</span> + 
              <span className="text-[#A67C52] font-medium mx-2">蔬菜30%</span> + 
              <span className="text-[#2C2825] font-medium">豆类20%</span>
            </p>
            <p className="text-xs text-[#8C7A6B] mt-4 tracking-widest uppercase">少油少盐 · 拒绝添加剂</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export function ProteinSection() {
  return (
    <section id="protein" className="py-10">
      <div className="container mx-auto px-4 lg:px-8 max-w-4xl">
        <CollapseBox title="植物蛋白+谷物">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-center">
            <div>
              <h4 className="text-xl font-bold text-black mb-3">30种中国本地常见豆子</h4>
              <p className="mb-1">黄豆、黑豆、绿豆、红豆、芸豆、白豆</p>
              <p className="mb-1">豌豆、蚕豆、鹰嘴豆、小扁豆、刀豆、芸豆</p>
              <p className="mb-1">花豆、饭豆、豇豆、木豆、黎豆、赤小豆</p>
              <p className="mb-1">青豆、紫花豆、荷包豆、斑马豆、肾豆、雪豆</p>
              <p className="mb-1">兵豆、油沙豆、红芸豆、白芸豆、黑芸豆、花芸豆</p>
            </div>
            <div>
              <h4 className="text-xl font-bold text-black mb-3">30种常见全谷物</h4>
              <p className="mb-1">糙米、黑米、红米、小米、大黄米、糯米</p>
              <p className="mb-1">燕麦、大麦、黑麦、小麦、荞麦、苦荞</p>
              <p className="mb-1">藜麦、薏米、芡实、高粱、玉米、紫米</p>
              <p className="mb-1">糜子、青稞、莜麦、粟米、稗米、雀麦</p>
              <p className="mb-1">麦芽、谷芽、全麦、野米、苋菜籽、奇亚籽</p>
            </div>
          </div>
        </CollapseBox>
      </div>
    </section>
  )
}

export function CourseSection() {
  return (
    <section id="course" className="py-32 bg-[#FDFBF7]">
      <div className="container mx-auto px-6 lg:px-12 max-w-4xl">
        <SectionTitle title="活动与课程" subtitle="Challenges & Courses" />
        
        <div className="space-y-4">
          <CollapseBox title="28天公益植物饮食挑战">
            {"每年春季举办为期四周的线上公益活动，Carole陪伴大家践行纯植物饮食生活方式。\n\n四周 = 细胞更新周期 + 饮食习惯养成周期，让你亲眼看见身体的积极变化。\n\n活动正在规划中，敬请期待！"}
          </CollapseBox>
          <CollapseBox title="植物饮食系统课程">
            {"夏季生活营：7月10日-14日 （共5天，具体安排再出公告）\n秋冬生活营：11月7日-13日 （共7天，两季同时进行）\n\n地点：大理（遇到更好的开课教室再公告）\n费用：详见专题文章"}
          </CollapseBox>
        </div>
      </div>
    </section>
  )
}
