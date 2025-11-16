"use client"

import { useEffect, useRef } from "react"
import gsap from "gsap"
import Image from "next/image"

interface HeroSectionProps {
  onConnectWallet: () => void
  onPlayNow: () => void
}

export default function HeroSection({ onConnectWallet, onPlayNow }: HeroSectionProps) {
  const logoRef = useRef<HTMLDivElement>(null)
  const glowRef = useRef<HTMLDivElement>(null)
  const particlesRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Logo 3D rotation animation
    if (logoRef.current) {
      const logo = logoRef.current

      // Continuous subtle rotation
      gsap.to(logo, {
        rotateY: 360,
        rotateX: 5,
        duration: 20,
        repeat: -1,
        ease: "none",
      })

      // Hover effect
      const handleMouseEnter = () => {
        gsap.to(logo, {
          scale: 1.1,
          rotateZ: 5,
          duration: 0.5,
          ease: "power2.out",
        })
      }

      const handleMouseLeave = () => {
        gsap.to(logo, {
          scale: 1,
          rotateZ: 0,
          duration: 0.5,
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

  useEffect(() => {
    // Pulsing glow animation
    if (glowRef.current) {
      gsap.to(glowRef.current, {
        scale: 1.2,
        opacity: 0.6,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      })
    }
  }, [])

  useEffect(() => {
    // Floating particles animation
    if (particlesRef.current) {
      const particles = particlesRef.current.children
      Array.from(particles).forEach((particle, idx) => {
        gsap.to(particle, {
          y: -100 - Math.random() * 50,
          x: (Math.random() - 0.5) * 100,
          opacity: 0,
          duration: 3 + Math.random() * 2,
          delay: idx * 0.2,
          repeat: -1,
          ease: "power1.out",
        })
      })
    }
  }, [])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-[#0F0F0F] via-[#1C1C1C] to-[#0F0F0F]">
      {/* Rotating gradient background */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          background: "radial-gradient(circle at 50% 50%, #E67A1F 0%, transparent 50%)",
          animation: "rotate 20s linear infinite",
        }}
      />

      {/* Floating particles */}
      <div ref={particlesRef} className="absolute inset-0 pointer-events-none">
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              backgroundColor: i % 2 === 0 ? "#E67A1F" : "#F5C542",
              opacity: 0.4,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 text-center px-4 max-w-5xl">
        {/* Logo with glow */}
        <div className="flex justify-center mb-12" style={{ perspective: "1000px" }}>
          <div className="relative">
            {/* Pulsing glow */}
            <div
              ref={glowRef}
              className="absolute inset-0 rounded-full blur-3xl"
              style={{
                background: "radial-gradient(circle, #F5C542 0%, #E67A1F 50%, transparent 70%)",
                opacity: 0.4,
              }}
            />
            {/* Logo */}
            <div
              ref={logoRef}
              className="relative w-64 h-64 md:w-80 md:h-80 cursor-pointer"
              style={{ transformStyle: "preserve-3d" }}
            >
              <Image
                src="/bbft-logo.png"
                alt="BABYBFT Logo"
                width={320}
                height={320}
                className="w-full h-full object-contain drop-shadow-2xl"
                priority
              />
            </div>
          </div>
        </div>

        {/* Title */}
        <h1 className="text-5xl md:text-7xl font-bold mb-6 text-balance bg-gradient-to-r from-[#E67A1F] via-[#F5C542] to-[#E67A1F] bg-clip-text text-transparent">
          BABYBFT Spin & Win
        </h1>

        {/* Subtitle */}
        <p className="text-xl md:text-2xl text-muted-foreground mb-12 text-pretty max-w-2xl mx-auto">
          A Web3 Game Where Every Spin Can Win You Tokens
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={onConnectWallet}
            className="bg-gradient-to-r from-[#E67A1F] to-[#F5C542] hover:opacity-90 text-[#0F0F0F] font-bold py-4 px-8 rounded-lg text-lg transition-all hover:scale-105 active:scale-95"
            style={{
              boxShadow: "0 4px 30px rgba(230, 122, 31, 0.5)",
            }}
          >
            Connect Wallet
          </button>
          <button
            onClick={onPlayNow}
            className="bg-card border-2 border-[#E67A1F] hover:bg-card/80 text-foreground font-bold py-4 px-8 rounded-lg text-lg transition-all hover:scale-105 active:scale-95"
          >
            Play Now
          </button>
        </div>
      </div>

      <style jsx>{`
        @keyframes rotate {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
      `}</style>
    </section>
  )
}
