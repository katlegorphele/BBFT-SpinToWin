"use client"

import { useState, useRef, useEffect } from "react"
import { useGame } from "@/hooks/use-game"
import gsap from "gsap"
import Image from "next/image"
import WinnerPopup from "./winner-popup"

interface SpinWheelProps {
  onSpin?: (result: { success: boolean; prize?: string; amount?: number; message?: string }) => void
}

const ANIMALS = [
  { name: "Lion", image: "/animals/lion.png" },
  { name: "Cheetah", image: "/animals/cheetah.png" },
  { name: "Elephant", image: "/animals/elephant.png" },
  { name: "Rhino", image: "/animals/lion.png" }, // Using lion as placeholder for rhino
  { name: "Buffalo", image: "/animals/cheetah.png" }, // Using cheetah as placeholder for buffalo
  { name: "Try Again", image: "/animals/elephant.png" },
]

export default function SpinWheel({ onSpin }: SpinWheelProps) {
  const [isSpinning, setIsSpinning] = useState(false)
  const [showWinnerPopup, setShowWinnerPopup] = useState(false)
  const [lastResult, setLastResult] = useState<{ prize?: string; amount?: number; animalImage?: string } | null>(null)
  const { spin, balance, spinCost, prizeConfig, spins } = useGame()

  const wheelRef = useRef<HTMLDivElement>(null)
  const centerLogoRef = useRef<HTMLDivElement>(null)
  const wheelContainerRef = useRef<HTMLDivElement>(null)

  const wheelSegments = prizeConfig.map((prize, idx) => ({
    label: prize.label,
    percentage: prize.percentage,
    animal: ANIMALS[idx],
  }))

  // Idle wobble animation
  useEffect(() => {
    if (wheelContainerRef.current && !isSpinning) {
      gsap.to(wheelContainerRef.current, {
        rotateY: -5,
        rotateX: 2,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      })
    }
  }, [isSpinning])

  // Center logo hover animation
  useEffect(() => {
    if (centerLogoRef.current) {
      const logo = centerLogoRef.current

      const handleMouseEnter = () => {
        gsap.to(logo, {
          rotateY: 15,
          rotateX: 15,
          scale: 1.1,
          duration: 0.3,
          ease: "power2.out",
        })
      }

      const handleMouseLeave = () => {
        gsap.to(logo, {
          rotateY: 0,
          rotateX: 0,
          scale: 1,
          duration: 0.3,
          ease: "power2.out",
        })
      }

      logo.addEventListener("mouseenter", handleMouseEnter)
      logo.addEventListener("mouseleave", handleMouseLeave)

      return () => {
        logo.removeEventListener("mouseenter", handleMouseEnter)
        logo.removeEventListener("mouseleave", handleMouseLeave)
      }
    }
  }, [])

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

    // GSAP Timeline for spin animation
    const tl = gsap.timeline()

    if (wheelRef.current) {
      // Stop idle animation
      gsap.killTweensOf(wheelContainerRef.current)
      if (wheelContainerRef.current) {
        gsap.set(wheelContainerRef.current, { rotateY: 0, rotateX: 0 })
      }

      const currentRotation = gsap.getProperty(wheelRef.current, "rotation") as number
      const spins = 5 + Math.random() * 2
      const newRotation = currentRotation + spins * 360 + (360 - targetAngle)

      tl.to(wheelRef.current, {
        rotation: newRotation,
        duration: 0.5,
        ease: "power2.in",
      })
        .to(wheelRef.current, {
          rotation: newRotation,
          duration: 2,
          ease: "power1.inOut",
        })
        .to(wheelRef.current, {
          rotation: newRotation,
          duration: 0.8,
          ease: "power4.out",
        })

      // Winner segment glow pulse
      tl.add(() => {
        const winnerSegment = document.querySelector(`[data-segment="${prizeIndex}"]`)
        if (winnerSegment) {
          gsap.to(winnerSegment, {
            boxShadow: "0 0 30px rgba(246, 197, 66, 0.8)",
            duration: 0.5,
            repeat: 3,
            yoyo: true,
          })
        }
      }, "-=0.5")

      // Center logo pulse
      if (centerLogoRef.current) {
        tl.to(
          centerLogoRef.current,
          {
            scale: 1.3,
            duration: 0.4,
            ease: "back.out(3)",
            yoyo: true,
            repeat: 1,
          },
          "-=0.5"
        )
      }
    }

    tl.eventCallback("onComplete", () => {
      setIsSpinning(false)
      setLastResult({
        ...result,
        animalImage: wheelSegments[prizeIndex].animal.image,
      })
      
      if (result.amount && result.amount > 0) {
        setShowWinnerPopup(true)
      }

      onSpin?.(result)
    })
  }

  return (
    <div className="bg-card border border-border rounded-2xl p-6 md:p-8 relative">
      <h2 className="text-2xl font-bold mb-6">Spin the Wheel!</h2>

      {/* Wheel Container with 3D perspective */}
      <div className="flex justify-center mb-8" style={{ perspective: "1000px" }}>
        <div ref={wheelContainerRef} className="relative w-64 h-64 md:w-80 md:h-80" style={{ transformStyle: "preserve-3d" }}>
          {/* Wheel */}
          <div
            ref={wheelRef}
            className="absolute inset-0 rounded-full border-8 border-[#E67A1F] shadow-2xl"
            style={{
              transformStyle: "preserve-3d",
              background: `conic-gradient(
                from 0deg,
                #3b82f6 0deg 60deg,
                #a855f7 60deg 120deg,
                #ec4899 120deg 180deg,
                #10b981 180deg 240deg,
                #fbbf24 240deg 300deg,
                #6b7280 300deg 360deg
              )`,
              boxShadow: "0 0 40px rgba(230, 122, 31, 0.5), inset 0 0 60px rgba(0, 0, 0, 0.5)",
            }}
          >
            {/* Animal icons on segments */}
            <div className="absolute inset-0 flex items-center justify-center">
              {wheelSegments.map((segment, idx) => {
                const segmentAngle = 360 / wheelSegments.length
                const angle = idx * segmentAngle + segmentAngle / 2
                return (
                  <div
                    key={idx}
                    data-segment={idx}
                    className="absolute"
                    style={{
                      transform: `rotate(${angle}deg) translateY(-85px)`,
                    }}
                  >
                    <div
                      style={{
                        transform: `rotate(-${angle}deg)`,
                      }}
                      className="flex flex-col items-center"
                    >
                      <div className="w-12 h-12 md:w-14 md:h-14 bg-white/90 rounded-full p-1 shadow-lg">
                        <Image
                          src={segment.animal.image || "/placeholder.svg"}
                          alt={segment.animal.name}
                          width={56}
                          height={56}
                          className="w-full h-full object-contain"
                        />
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Center Logo with glow and pulse */}
          <div
            ref={centerLogoRef}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 md:w-24 md:h-24 bg-gradient-to-br from-[#E67A1F] to-[#F5C542] rounded-full border-4 border-background flex items-center justify-center shadow-lg z-10 cursor-pointer"
            style={{
              transformStyle: "preserve-3d",
              boxShadow: "0 0 30px rgba(230, 122, 31, 0.6), 0 0 60px rgba(246, 197, 66, 0.4)",
            }}
          >
            <div className="w-full h-full rounded-full flex items-center justify-center p-1">
              <Image
                src="/bbft-logo.png"
                alt="BBFT Logo"
                width={96}
                height={96}
                className="w-full h-full object-contain rounded-full"
              />
            </div>
          </div>

          {/* Pointer */}
          <div
            className="absolute -top-4 left-1/2 -translate-x-1/2 z-20"
            style={{
              width: 0,
              height: 0,
              borderLeft: "12px solid transparent",
              borderRight: "12px solid transparent",
              borderTop: "24px solid #F5C542",
              filter: "drop-shadow(0 4px 6px rgba(0, 0, 0, 0.3))",
            }}
          />
        </div>
      </div>

      {/* Spin Button */}
      <button
        onClick={handleSpin}
        disabled={isSpinning || spins === 0}
        className="w-full bg-gradient-to-r from-[#E67A1F] to-[#F5C542] hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed text-[#0F0F0F] font-bold py-4 px-6 rounded-lg text-lg transition-all active:scale-95"
        style={{
          boxShadow: "0 4px 20px rgba(230, 122, 31, 0.4)",
        }}
      >
        {isSpinning ? "SPINNING..." : `SPIN NOW (${spins} available)`}
      </button>

      {/* Cost Info */}
      <div className="text-center mt-4 space-y-1">
        <p className="text-muted-foreground text-sm">Costs {spinCost.toLocaleString()} BBFT per spin</p>
        {spins === 0 && (
          <p className="text-red-500 text-xs font-semibold">Insufficient balance - Buy more BBFT to play</p>
        )}
      </div>

      {/* Winner Popup */}
      <WinnerPopup
        show={showWinnerPopup}
        prize={lastResult?.prize || ""}
        amount={lastResult?.amount || 0}
        animalImage={lastResult?.animalImage || ""}
        onClose={() => setShowWinnerPopup(false)}
      />
    </div>
  )
}
