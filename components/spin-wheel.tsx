"use client"

import { useState } from "react"
import { useGame } from "@/hooks/use-game"

interface SpinWheelProps {
  onSpin?: (result: { success: boolean; prize?: string; amount?: number; message?: string }) => void
}

export default function SpinWheel({ onSpin }: SpinWheelProps) {
  const [isSpinning, setIsSpinning] = useState(false)
  const [rotation, setRotation] = useState(0)
  const [showResult, setShowResult] = useState(false)
  const [lastResult, setLastResult] = useState<{ prize?: string; amount?: number } | null>(null)
  const { spin, balance, spinCost, prizeConfig, spins } = useGame()

  const wheelSegments = prizeConfig.map((prize) => ({
    label: prize.label,
    percentage: prize.percentage,
  }))

  const handleSpin = () => {
    if (isSpinning) return
    if (balance < spinCost) {
      onSpin?.({ success: false, message: "Insufficient balance" })
      return
    }

    setIsSpinning(true)

    // Execute the spin logic
    const result = spin()

    // Calculate which segment to land on based on the prize
    const prizeIndex = wheelSegments.findIndex((seg) => seg.label === result.prize)
    const segmentAngle = 360 / wheelSegments.length
    const targetAngle = prizeIndex * segmentAngle + segmentAngle / 2

    // Add multiple full rotations plus the target angle
    const spins = 5 + Math.random() * 2 // 5-7 full rotations
    const newRotation = rotation + spins * 360 + (360 - targetAngle)

    setRotation(newRotation)

    setTimeout(() => {
      setIsSpinning(false)
      setLastResult(result)
      setShowResult(true)
      onSpin?.(result)

      // Hide result after 5 seconds
      setTimeout(() => {
        setShowResult(false)
      }, 5000)
    }, 3000)
  }

  return (
    <div className="bg-card border border-border rounded-2xl p-6 md:p-8">
      <h2 className="text-2xl font-bold mb-6">Spin the Wheel!</h2>

      {/* Result Display */}
      {showResult && lastResult && (
        <div
          className={`mb-4 p-4 rounded-lg border-2 text-center animate-bounce ${
            lastResult.amount && lastResult.amount > 0
              ? "bg-green-500/10 border-green-500 text-green-500"
              : "bg-yellow-500/10 border-yellow-500 text-yellow-500"
          }`}
        >
          <p className="text-xl font-bold">
            {lastResult.amount && lastResult.amount > 0 ? "🎉 YOU WON!" : "😅 TRY AGAIN!"}
          </p>
          <p className="text-lg mt-1">{lastResult.prize}</p>
          {lastResult.amount && lastResult.amount > 0 && (
            <p className="text-sm mt-1">+{lastResult.amount.toLocaleString()} BBFT</p>
          )}
        </div>
      )}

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
        disabled={isSpinning || spins === 0}
        className="w-full bg-accent hover:bg-accent/90 disabled:opacity-50 disabled:cursor-not-allowed text-accent-foreground font-bold py-4 px-6 rounded-lg text-lg transition active:scale-95"
      >
        {isSpinning ? "🎡 SPINNING..." : `🎪 SPIN NOW (${spins} available)`}
      </button>

      {/* Cost Info */}
      <div className="text-center mt-4 space-y-1">
        <p className="text-muted-foreground text-sm">💰 Costs {spinCost.toLocaleString()} BBFT per spin</p>
        {spins === 0 && (
          <p className="text-red-500 text-xs font-semibold">⚠️ Insufficient balance - Buy more BBFT to play</p>
        )}
      </div>
    </div>
  )
}
