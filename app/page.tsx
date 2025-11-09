"use client"

import { useState } from "react"
import WalletConnect from "@/components/wallet-connect"
import SpinWheel from "@/components/spin-wheel"
import UserStats from "@/components/user-stats"
import RecentWinners from "@/components/recent-winners"
import GameControls from "@/components/game-controls"
import { useGame } from "@/hooks/use-game"

export default function Home() {
  const [isConnected, setIsConnected] = useState(false)
  const { balance, spins, totalWinnings } = useGame()

  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg">⭐</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-balance">Big Five Spin</h1>
              <p className="text-xs text-muted-foreground">Win BFT & NFTs</p>
            </div>
          </div>
          <WalletConnect isConnected={isConnected} setIsConnected={setIsConnected} />
        </div>
      </header>

      {!isConnected ? (
        <div className="min-h-[calc(100vh-80px)] flex items-center justify-center px-4">
          <div className="text-center max-w-md">
            <div className="text-6xl mb-6">🎡</div>
            <h2 className="text-3xl font-bold mb-4 text-balance">Connect Your Wallet</h2>
            <p className="text-muted-foreground mb-8">
              Connect your wallet to start spinning and winning BFT tokens and exclusive NFTs
            </p>
            <button
              onClick={() => setIsConnected(true)}
              className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-semibold py-3 px-6 rounded-lg transition"
            >
              Connect Wallet
            </button>
          </div>
        </div>
      ) : (
        <div className="max-w-6xl mx-auto px-4 py-8 space-y-8">
          {/* Action buttons */}
          <div className="grid grid-cols-2 gap-4">
            <a
              href="https://pancakeswap.finance/swap?outputCurrency=0x4b87f578d6fabf381f43bd2197fbb2a877da6ef8"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-card hover:bg-card/80 border border-border text-foreground py-3 px-6 rounded-lg font-semibold transition flex items-center justify-center gap-2"
            >
              <span>📥</span> Buy BBFT
            </a>
            <a
              href="https://pancakeswap.finance/swap?inputCurrency=0x4b87f578d6fabf381f43bd2197fbb2a877da6ef8"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-card hover:bg-card/80 border border-border text-foreground py-3 px-6 rounded-lg font-semibold transition flex items-center justify-center gap-2"
            >
              <span>📤</span> Sell BBFT
            </a>
          </div>
          {/* User Stats Row */}
          <UserStats balance={balance} spins={spins} totalWinnings={totalWinnings} />

          {/* Main Game Section */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Spin Wheel */}
            <div className="lg:col-span-2">
              <SpinWheel />
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              <GameControls />
              <RecentWinners />
            </div>
          </div>

          {/* Buy/Sell Actions */}
          
        </div>
      )}
    </main>
  )
}
