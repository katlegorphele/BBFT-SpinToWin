"use client"

import { useEffect, useRef } from "react"
import gsap from "gsap"
import Image from "next/image"

interface WinnerPopupProps {
  show: boolean
  prize: string
  amount: number
  animalImage: string
  onClose: () => void
}

export default function WinnerPopup({ show, prize, amount, animalImage, onClose }: WinnerPopupProps) {
  const popupRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (show && popupRef.current) {
      // Entrance animation
      gsap.fromTo(
        popupRef.current,
        {
          scale: 0,
          rotation: -180,
          opacity: 0,
        },
        {
          scale: 1,
          rotation: 0,
          opacity: 1,
          duration: 0.6,
          ease: "back.out(1.7)",
        }
      )

      // Bounce effect
      gsap.to(popupRef.current, {
        y: -10,
        duration: 0.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      })

      // Auto close after 3 seconds
      const timer = setTimeout(() => {
        if (popupRef.current) {
          gsap.to(popupRef.current, {
            x: 500,
            opacity: 0,
            duration: 0.4,
            ease: "power2.in",
            onComplete: onClose,
          })
        }
      }, 3000)

      return () => clearTimeout(timer)
    }
  }, [show, onClose])

  if (!show) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none">
      <div
        ref={popupRef}
        className="relative bg-gradient-to-br from-[#1C1C1C] to-[#0F0F0F] border-4 border-[#F5C542] rounded-2xl p-8 shadow-2xl pointer-events-auto"
        style={{
          boxShadow: "0 0 40px rgba(246, 197, 66, 0.6), 0 0 80px rgba(230, 122, 31, 0.4)",
        }}
      >
        {/* Glow effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#E67A1F]/20 to-[#F5C542]/20 rounded-2xl animate-pulse" />

        <div className="relative z-10 text-center">
          {/* Animal Image */}
          <div className="mb-4 flex justify-center">
            <div className="relative w-32 h-32 rounded-full bg-gradient-to-br from-[#E67A1F] to-[#F5C542] p-1">
              <div className="w-full h-full rounded-full bg-[#1C1C1C] flex items-center justify-center overflow-hidden">
                <Image
                  src={animalImage || "/placeholder.svg"}
                  alt={prize}
                  width={120}
                  height={120}
                  className="object-contain"
                />
              </div>
            </div>
          </div>

          {/* Winner Text */}
          <h2 className="text-4xl font-bold text-[#F5C542] mb-2">YOU WON!</h2>
          <p className="text-2xl font-bold text-foreground mb-1">{prize}</p>
          <p className="text-3xl font-bold text-[#E67A1F]">+{amount.toLocaleString()} BBFT</p>
        </div>
      </div>
    </div>
  )
}
