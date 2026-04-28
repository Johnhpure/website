"use client"

import { useState } from "react"
import { YinYang } from "./yin-yang"
import { Menu, X } from "lucide-react"

const navItems = [
  { label: "核心理念", sub: "Core", href: "#ideas" },
  { label: "营养科学", sub: "Nutrition", href: "#science" },
  { label: "饮食哲学", sub: "Philosophy", href: "#macro" },
  { label: "28天挑战", sub: "Challenge", href: "#28day" },
  { label: "食材库", sub: "Food", href: "#food" },
  { label: "饮食指南", sub: "Guide", href: "#guide" },
  { label: "植物蛋白+谷物", sub: "Protein+Grains", href: "#protein" },
  { label: "课程安排", sub: "Course", href: "#course" },
]

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    setIsOpen(false)
    
    if (href === "#top") {
      window.scrollTo({ top: 0, behavior: "smooth" })
      return
    }
    
    navItems.forEach(item => {
      if (item.href !== "#top" && item.href !== href) {
        const el = document.querySelector(item.href)
        if (el) el.classList.remove('ring-4', 'ring-[#5A6B4C]/20', 'rounded-3xl', 'transition-all', 'duration-1000')
      }
    })
    
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
      element.classList.add('ring-4', 'ring-[#5A6B4C]/20', 'rounded-3xl', 'transition-all', 'duration-1000')
      setTimeout(() => element.classList.remove('ring-4', 'ring-[#5A6B4C]/20'), 2000)
    }
  }
  
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#FDFBF7]/80 backdrop-blur-xl border-b border-[#EAE5D9] transition-all duration-300">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-24">
          {/* Logo */}
          <a href="#" className="flex items-center gap-4 group">
            <div className="text-[#5A6B4C] transition-transform duration-700 group-hover:rotate-180">
              <YinYang size={40} variant="outline" />
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-xl font-medium tracking-widest text-[#2C2825]">
                全植共创厨房
              </span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#8C7A6B] mt-1">Whole Plant Kitchen</span>
            </div>
          </a>
          
          {/* Desktop Nav */}
          <div className="hidden xl:flex items-center gap-10">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="group relative flex flex-col items-center py-2"
              >
                <span className="font-sans text-sm font-medium text-[#4A4036] tracking-wider transition-colors duration-300 group-hover:text-[#5A6B4C]">{item.label}</span>
                <span className="absolute -bottom-1 w-0 h-[1px] bg-[#5A6B4C] transition-all duration-500 ease-out group-hover:w-full"></span>
              </a>
            ))}
          </div>
          
          {/* Mobile Menu Button */}
          <button
            className="xl:hidden p-2 text-[#4A4036] hover:text-[#5A6B4C] transition-colors"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="切换菜单"
          >
            {isOpen ? <X size={28} strokeWidth={1.5} /> : <Menu size={28} strokeWidth={1.5} />}
          </button>
        </div>
        
        {/* Mobile Menu */}
        <div 
          className={`xl:hidden overflow-hidden transition-all duration-500 ease-in-out ${isOpen ? 'max-h-[500px] opacity-100 py-6' : 'max-h-0 opacity-0 py-0'}`}
        >
          <div className="flex flex-col gap-6">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-[#4A4036] font-sans text-lg tracking-wider hover:text-[#5A6B4C] transition-colors flex items-center gap-4"
                onClick={(e) => handleNavClick(e, item.href)}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#EAE5D9] group-hover:bg-[#5A6B4C] transition-colors"></span>
                <span>{item.label}</span>
                <span className="text-xs uppercase tracking-widest text-[#8C7A6B] ml-auto">{item.sub}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </nav>
  )
}
