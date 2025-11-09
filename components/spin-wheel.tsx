"use client"

import { useState } from "react"

export default function SpinWheel() {
  const [isSpinning, setIsSpinning] = useState(false)
  const [rotation, setRotation] = useState(0)

  const wheelSegments = [
    { label: "Prize 1", color: "from-blue-500 to-blue-600" },
    { label: "Prize 2", color: "from-purple-500 to-purple-600" },
    { label: "Prize 3", color: "from-pink-500 to-pink-600" },
    { label: "Prize 4", color: "from-green-500 to-green-600" },
    { label: "Prize 5", color: "from-accent to-yellow-500" },
    { label: "Try Again", color: "from-gray-500 to-gray-600" },
  ]

  const handleSpin = () => {
    if (isSpinning) return

    setIsSpinning(true)
    const newRotation = rotation + Math.random() * 360 + 720
    setRotation(newRotation)

    setTimeout(() => {
      setIsSpinning(false)
    }, 3000)
  }

  return (
    <div className="bg-card border border-border rounded-2xl p-6 md:p-8">
      <h2 className="text-2xl font-bold mb-6">Spin the Wheel!</h2>

      {/* Wheel Container */}
      <div className="flex justify-center mb-8">
        <div className="relative w-64 h-64 md:w-80 md:h-80">
          {/* Wheel */}
          <div
            className="absolute inset-0 rounded-full border-8 border-accent shadow-2xl transition-transform"
            style={{
              transform: `rotate(${rotation}deg)`,
              transitionDuration: isSpinning ? "3s" : "0s",
              transitionTimingFunction: "cubic-bezier(0.25, 0.46, 0.45, 0.94)",
              background: `conic-gradient(
                from 0deg,
                #3b82f6 0deg 60deg,
                #a855f7 60deg 120deg,
                #ec4899 120deg 180deg,
                #10b981 180deg 240deg,
                #fbbf24 240deg 300deg,
                #6b7280 300deg 360deg
              )`,
            }}
          >
            {/* Wheel Text */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                {wheelSegments.map((segment, idx) => {
                  const segmentAngle = 360 / wheelSegments.length
                  const angle = idx * segmentAngle + segmentAngle / 2 // Center of segment
                  return (
                    <div
                      key={idx}
                      className="absolute"
                      style={{
                        transform: `rotate(${angle}deg) translateY(-85px)`,
                      }}
                    >
                      <div
                        style={{
                          transform: `rotate(-${angle}deg)`,
                        }}
                        className="text-white font-bold text-xs md:text-sm whitespace-nowrap text-center"
                      >
                        {segment.label}
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Center Circle */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-accent rounded-full border-4 border-background flex items-center justify-center shadow-lg z-10">
            <div className="text-2xl">🎯</div>
          </div>

          {/* Pointer */}
          <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-8 border-l-transparent border-r-transparent border-t-accent z-20"></div>
        </div>
      </div>

      {/* Spin Button */}
      <button
        onClick={handleSpin}
        disabled={isSpinning}
        className="w-full bg-accent hover:bg-accent/90 disabled:opacity-50 disabled:cursor-not-allowed text-accent-foreground font-bold py-4 px-6 rounded-lg text-lg transition active:scale-95"
      >
        {isSpinning ? "🎡 SPINNING..." : "🎪 SPIN NOW"}
      </button>

      {/* Cost Info */}
      <p className="text-center text-muted-foreground mt-4 text-sm">💰 Costs 100 BFT per spin</p>
    </div>
  )
}
