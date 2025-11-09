"use client"

import { useGame } from "@/hooks/use-game"

export default function GameControls() {
  const { prizeConfig, prizePool } = useGame()

  const odds = prizeConfig.map((prize) => ({
    prize: prize.label,
    percentage: `${prize.probability}%`,
    amount: prize.percentage > 0 ? Math.floor(prizePool * prize.percentage) : 0,
  }))

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
        <span>📊</span> Prize Odds
      </h3>

      <div className="space-y-3">
        {odds.map((odd, idx) => (
          <div key={idx} className="flex items-center justify-between">
            <div className="flex flex-col">
              <span className="text-sm font-medium">{odd.prize}</span>
              {odd.amount > 0 && (
                <span className="text-xs text-muted-foreground">{odd.amount.toLocaleString()} BBFT</span>
              )}
            </div>
            <div className="flex items-center gap-2">
              <div className="w-16 h-2 bg-secondary rounded-full overflow-hidden">
                <div className="h-full bg-accent" style={{ width: odd.percentage }}></div>
              </div>
              <span className="text-sm font-semibold text-accent w-10 text-right">{odd.percentage}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 p-4 bg-secondary/30 border border-border rounded-lg text-xs text-muted-foreground">
        <p>
          🔒 <span className="font-semibold">Fair & Transparent</span>
        </p>
        <p className="mt-1">Verified on-chain randomness (VRF)</p>
      </div>
    </div>
  )
}
