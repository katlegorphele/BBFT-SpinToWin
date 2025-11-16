"use client"

import { useGame } from "@/hooks/use-game"

interface GameHUDProps {
  walletAddress?: string
}

export default function GameHUD({ walletAddress = "0x1234...5678" }: GameHUDProps) {
  const { balance, spins } = useGame()

  return (
    <div className="bg-card/80 backdrop-blur-sm border-2 border-[#E67A1F] rounded-xl p-4 mb-6">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {/* Wallet Address */}
        <div className="flex flex-col">
          <span className="text-xs text-muted-foreground mb-1">Wallet</span>
          <span className="text-sm font-bold text-[#F5C542] font-mono">{walletAddress}</span>
        </div>

        {/* BBFT Balance */}
        <div className="flex flex-col">
          <span className="text-xs text-muted-foreground mb-1">BBFT Balance</span>
          <span className="text-lg font-bold text-[#E67A1F]">{balance.toLocaleString()}</span>
        </div>

        {/* Spins Left */}
        <div className="flex flex-col">
          <span className="text-xs text-muted-foreground mb-1">Spins Left</span>
          <span className="text-lg font-bold text-foreground">{spins}</span>
        </div>

        {/* Buy Spins Button */}
        <div className="flex items-end">
          <button
            className="w-full bg-gradient-to-r from-[#E67A1F] to-[#F5C542] hover:opacity-90 text-[#0F0F0F] font-bold py-2 px-4 rounded-lg text-sm transition-all active:scale-95"
            onClick={() => alert("Buy Spins feature coming soon!")}
          >
            Buy Spins
          </button>
        </div>
      </div>
    </div>
  )
}
