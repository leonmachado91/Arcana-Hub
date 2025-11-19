"use client"

import { useEffect, useState } from "react"

interface DiceAnimationProps {
  isRolling: boolean
  finalValue?: number
  className?: string
}

export function DiceAnimation({ isRolling, finalValue, className = "" }: DiceAnimationProps) {
  const [currentValue, setCurrentValue] = useState(1)
  const [rotation, setRotation] = useState(0)

  useEffect(() => {
    if (isRolling) {
      const interval = setInterval(() => {
        setCurrentValue(Math.floor(Math.random() * 6) + 1)
        setRotation((prev) => prev + 120)
      }, 100)

      return () => clearInterval(interval)
    } else if (finalValue) {
      setCurrentValue(finalValue)
      setRotation(0)
    }
  }, [isRolling, finalValue])

  const displayValue = finalValue && !isRolling ? finalValue : currentValue

  return (
    <div className={`relative ${className}`}>
      <div
        className={`w-20 h-20 bg-gradient-to-br from-[#FFA500] to-[#E69500] rounded-xl shadow-2xl flex items-center justify-center transition-all duration-100 ${
          isRolling ? "animate-bounce" : ""
        }`}
        style={{
          transform: isRolling ? `rotateX(${rotation}deg) rotateY(${rotation}deg)` : "rotateX(0) rotateY(0)",
          boxShadow: isRolling
            ? "0 0 40px rgba(255, 165, 0, 0.6), 0 20px 50px rgba(0, 0, 0, 0.3)"
            : "0 10px 25px rgba(0, 0, 0, 0.3)",
        }}
      >
        <div className="relative w-full h-full flex items-center justify-center">
          {/* Dice dots */}
          <div className="relative w-16 h-16 grid grid-cols-3 grid-rows-3 gap-1 p-2">
            {Array.from({ length: 9 }).map((_, i) => {
              const isVisible = shouldShowDot(displayValue, i)
              return (
                <div
                  key={i}
                  className={`rounded-full transition-all duration-200 ${
                    isVisible ? "bg-[#1A1A1A] scale-100" : "scale-0"
                  }`}
                  style={{
                    width: "8px",
                    height: "8px",
                    margin: "auto",
                  }}
                />
              )
            })}
          </div>
        </div>
      </div>

      {/* Glow effect */}
      {isRolling && (
        <div
          className="absolute inset-0 bg-[#FFA500] rounded-xl blur-2xl opacity-50 animate-pulse"
          style={{ zIndex: -1 }}
        />
      )}
    </div>
  )
}

function shouldShowDot(value: number, position: number): boolean {
  const dotPatterns: Record<number, number[]> = {
    1: [4], // center
    2: [0, 8], // top-left, bottom-right
    3: [0, 4, 8], // diagonal
    4: [0, 2, 6, 8], // corners
    5: [0, 2, 4, 6, 8], // corners + center
    6: [0, 2, 3, 5, 6, 8], // two columns
  }

  return dotPatterns[value]?.includes(position) || false
}
