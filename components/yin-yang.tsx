"use client"

import { cn } from "@/lib/utils"

interface YinYangProps {
  className?: string
  size?: number
  variant?: "default" | "outline" | "filled"
}

export function YinYang({ className, size = 200, variant = "default" }: YinYangProps) {
  const colors = {
    default: {
      yang: "#c9a96e", // 暖金棕
      yin: "#f5efe6",  // 米白
      yangDot: "#f5efe6",
      yinDot: "#c9a96e"
    },
    outline: {
      yang: "transparent",
      yin: "transparent",
      yangDot: "#8b7355",
      yinDot: "#8b7355"
    },
    filled: {
      yang: "#6b7b4c", // 橄榄绿
      yin: "#d4c5a9",  // 燕麦色
      yangDot: "#d4c5a9",
      yinDot: "#6b7b4c"
    }
  }

  const c = colors[variant]

  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      className={cn("", className)}
    >
      {/* 外圆边框 - 仅outline变体 */}
      {variant === "outline" && (
        <circle
          cx="50"
          cy="50"
          r="48"
          fill="none"
          stroke="#8b7355"
          strokeWidth="1"
        />
      )}
      
      {/* 阴部分（右半圆） */}
      <path
        d="M50,0 A50,50 0 0 1 50,100 A25,25 0 0 1 50,50 A25,25 0 0 0 50,0"
        fill={c.yin}
        stroke={variant === "outline" ? "#8b7355" : "none"}
        strokeWidth={variant === "outline" ? "0.5" : "0"}
      />
      
      {/* 阳部分（左半圆） */}
      <path
        d="M50,0 A50,50 0 0 0 50,100 A25,25 0 0 0 50,50 A25,25 0 0 1 50,0"
        fill={c.yang}
        stroke={variant === "outline" ? "#8b7355" : "none"}
        strokeWidth={variant === "outline" ? "0.5" : "0"}
      />
      
      {/* 阳中之阴（小圆点） */}
      <circle cx="50" cy="25" r="6" fill={c.yangDot} />
      
      {/* 阴中之阳（小圆点） */}
      <circle cx="50" cy="75" r="6" fill={c.yinDot} />
    </svg>
  )
}
