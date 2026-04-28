import { cn } from "@/lib/utils"

interface IconProps {
  className?: string
  size?: number
}

// 春 - 嫩叶
export function SpringLeaf({ className, size = 80 }: IconProps) {
  return (
    <svg viewBox="0 0 100 120" width={size} height={size * 1.2} className={cn("", className)}>
      <g fill="none" stroke="#6b7b4c" strokeWidth="1.5">
        {/* 主茎 */}
        <path d="M50,115 Q50,80 50,20" strokeWidth="2" />
        {/* 左侧叶子 */}
        <path d="M50,30 Q30,25 25,15 Q35,20 50,30" fill="#6b7b4c" fillOpacity="0.3" />
        <path d="M50,50 Q25,45 15,30 Q30,40 50,50" fill="#6b7b4c" fillOpacity="0.4" />
        <path d="M50,70 Q20,65 10,45 Q25,55 50,70" fill="#6b7b4c" fillOpacity="0.5" />
        {/* 右侧叶子 */}
        <path d="M50,40 Q70,35 75,22 Q65,30 50,40" fill="#6b7b4c" fillOpacity="0.35" />
        <path d="M50,60 Q75,55 85,40 Q70,50 50,60" fill="#6b7b4c" fillOpacity="0.45" />
        <path d="M50,80 Q80,75 90,55 Q75,65 50,80" fill="#6b7b4c" fillOpacity="0.5" />
      </g>
    </svg>
  )
}

// 夏 - 银杏叶
export function GinkgoLeaf({ className, size = 80 }: IconProps) {
  return (
    <svg viewBox="0 0 100 120" width={size} height={size * 1.2} className={cn("", className)}>
      <g fill="none" stroke="#6b7b4c" strokeWidth="1.5">
        {/* 叶茎 */}
        <path d="M50,115 Q50,85 50,55" strokeWidth="2" />
        {/* 扇形叶片 */}
        <path 
          d="M50,55 Q20,50 10,20 Q25,5 50,5 Q75,5 90,20 Q80,50 50,55" 
          fill="#6b7b4c" 
          fillOpacity="0.4"
        />
        {/* 叶脉 */}
        <path d="M50,55 Q35,35 25,15" strokeOpacity="0.6" />
        <path d="M50,55 Q50,35 50,10" strokeOpacity="0.6" />
        <path d="M50,55 Q65,35 75,15" strokeOpacity="0.6" />
        {/* 顶部凹口 */}
        <path d="M45,8 Q50,15 55,8" strokeOpacity="0.8" />
      </g>
    </svg>
  )
}

// 秋 - 麦穗
export function WheatStalk({ className, size = 80 }: IconProps) {
  return (
    <svg viewBox="0 0 100 120" width={size} height={size * 1.2} className={cn("", className)}>
      <g fill="none" stroke="#c9a96e" strokeWidth="1.5">
        {/* 主茎 */}
        <path d="M50,115 Q52,80 50,20" strokeWidth="2" />
        {/* 麦粒 - 左侧 */}
        <ellipse cx="42" cy="18" rx="8" ry="4" fill="#c9a96e" fillOpacity="0.5" transform="rotate(-30 42 18)" />
        <ellipse cx="40" cy="28" rx="8" ry="4" fill="#c9a96e" fillOpacity="0.5" transform="rotate(-25 40 28)" />
        <ellipse cx="38" cy="38" rx="8" ry="4" fill="#c9a96e" fillOpacity="0.5" transform="rotate(-20 38 38)" />
        <ellipse cx="40" cy="48" rx="7" ry="3.5" fill="#c9a96e" fillOpacity="0.4" transform="rotate(-15 40 48)" />
        {/* 麦粒 - 右侧 */}
        <ellipse cx="58" cy="22" rx="8" ry="4" fill="#c9a96e" fillOpacity="0.5" transform="rotate(30 58 22)" />
        <ellipse cx="60" cy="32" rx="8" ry="4" fill="#c9a96e" fillOpacity="0.5" transform="rotate(25 60 32)" />
        <ellipse cx="62" cy="42" rx="8" ry="4" fill="#c9a96e" fillOpacity="0.5" transform="rotate(20 62 42)" />
        <ellipse cx="60" cy="52" rx="7" ry="3.5" fill="#c9a96e" fillOpacity="0.4" transform="rotate(15 60 52)" />
        {/* 麦芒 */}
        <path d="M42,18 L30,5" strokeOpacity="0.6" />
        <path d="M58,22 L70,8" strokeOpacity="0.6" />
        <path d="M40,28 L25,18" strokeOpacity="0.5" />
        <path d="M60,32 L75,22" strokeOpacity="0.5" />
      </g>
    </svg>
  )
}

// 冬 - 松枝
export function PineBranch({ className, size = 80 }: IconProps) {
  return (
    <svg viewBox="0 0 120 100" width={size * 1.2} height={size} className={cn("", className)}>
      <g fill="none" stroke="#5a6b4c" strokeWidth="1.5">
        {/* 主枝 */}
        <path d="M10,60 Q60,55 110,50" strokeWidth="3" stroke="#8b7355" />
        {/* 松针簇 */}
        {[20, 40, 60, 80, 95].map((x, i) => (
          <g key={i} transform={`translate(${x}, ${58 - i * 2})`}>
            <line x1="0" y1="0" x2="-8" y2="-15" strokeOpacity="0.7" />
            <line x1="0" y1="0" x2="-4" y2="-18" strokeOpacity="0.8" />
            <line x1="0" y1="0" x2="0" y2="-20" strokeOpacity="0.9" />
            <line x1="0" y1="0" x2="4" y2="-18" strokeOpacity="0.8" />
            <line x1="0" y1="0" x2="8" y2="-15" strokeOpacity="0.7" />
            <line x1="0" y1="0" x2="-6" y2="12" strokeOpacity="0.6" />
            <line x1="0" y1="0" x2="0" y2="15" strokeOpacity="0.7" />
            <line x1="0" y1="0" x2="6" y2="12" strokeOpacity="0.6" />
          </g>
        ))}
      </g>
    </svg>
  )
}
