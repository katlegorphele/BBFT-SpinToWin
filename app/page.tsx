"use client"

import { useState, useRef } from "react"
import WalletConnect from "@/components/wallet-connect"
import ParticleBackground from "@/components/particle-background"
import HeroSection from "@/components/hero-section"
import AboutSection from "@/components/about-section"
import GameSection from "@/components/game-section"
import Footer from "@/components/footer"

export default function Home() {
  const [isConnected, setIsConnected] = useState(false)
  const gameRef = useRef<HTMLDivElement>(null)

  const handleConnectWallet = () => {
    setIsConnected(true)
    // Scroll to game section after connecting
    setTimeout(() => {
      gameRef.current?.scrollIntoView({ behavior: "smooth" })
    }, 100)
  }

  const handlePlayNow = () => {
    if (!isConnected) {
      setIsConnected(true)
    }
    // Scroll to game section
    setTimeout(() => {
      gameRef.current?.scrollIntoView({ behavior: "smooth" })
    }, 100)
  }

  return (
    <main className="min-h-screen bg-background text-foreground relative">
      {/* Particle Background */}
      <ParticleBackground />

      {/* Sticky Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-16 h-16 flex items-center justify-center">
              <img src="/bbft-logo.png" alt="BBFT Logo" className="w-14 h-14 object-contain" />
            </div>

            <div>
              <h1 className="text-2xl font-bold text-balance">BABYBFT</h1>
              <p className="text-xs text-muted-foreground">Spin & Win</p>
            </div>
          </div>
          <WalletConnect isConnected={isConnected} setIsConnected={setIsConnected} />
        </div>
      </header>

      {/* Hero Section */}
      <HeroSection onConnectWallet={handleConnectWallet} onPlayNow={handlePlayNow} />

      {/* About Section */}
      <AboutSection />

      {/* Game Section */}
      {isConnected && (
        <div ref={gameRef}>
          <GameSection />
        </div>
      )}

      {/* Footer */}
      <Footer />
    </main>
  )
}
