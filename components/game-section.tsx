"use client"

import SpinWheel from "./spin-wheel"
import UserStats from "./user-stats"
import RecentWinners from "./recent-winners"
import GameControls from "./game-controls"
import GameHUD from "./game-hud"
import { useGame } from "@/hooks/use-game"

export default function GameSection() {
  const { balance, spins, totalWinnings } = useGame()

  return (
    <section id="game" className="py-20 px-4 bg-[#0F0F0F] relative">
      {/* Particle effects already rendered at page level */}
      <div className="max-w-6xl mx-auto relative z-10">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 text-balance bg-gradient-to-r from-[#E67A1F] to-[#F5C542] bg-clip-text text-transparent">
          Start Spinning Now
        </h2>

        {/* Game HUD */}
        <GameHUD walletAddress="0x1234...5678" />

        {/* Action buttons */}
        <div className="grid grid-cols-2 gap-4 mb-8">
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
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8">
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
      </div>
    </section>
  )
}
