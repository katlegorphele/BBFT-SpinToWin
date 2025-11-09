"use client"

import { useGameContext } from "@/contexts/game-context"

function getTimeAgo(timestamp: string) {
  const now = new Date()
  const past = new Date(timestamp)
  const diffMs = now.getTime() - past.getTime()
  const diffMins = Math.floor(diffMs / 60000)

  if (diffMins < 1) return "Just now"
  if (diffMins < 60) return `${diffMins} min ago`
  const diffHours = Math.floor(diffMins / 60)
  if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? "s" : ""} ago`
  const diffDays = Math.floor(diffHours / 24)
  return `${diffDays} day${diffDays > 1 ? "s" : ""} ago`
}

export default function RecentWinners() {
  const { recentWinners } = useGameContext()

  const winners = recentWinners.slice(0, 5)

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
        <span>🏆</span> Recent Winners
      </h3>

      <div className="space-y-3">
        {winners.map((winner, idx) => (
          <div
            key={idx}
            className="flex items-center justify-between p-3 rounded-lg bg-secondary/30 border border-border/50 hover:bg-secondary/50 transition"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center text-xs font-bold text-accent-foreground">
                {idx + 1}
              </div>
              <div className="text-xs">
                <p className="font-mono text-foreground">{winner.address}</p>
                <p className="text-muted-foreground">{getTimeAgo(winner.timestamp)}</p>
              </div>
            </div>
            <span className="font-semibold text-accent text-sm">{winner.prize}</span>
          </div>
        ))}
      </div>

      <button className="w-full mt-4 text-accent text-sm font-semibold hover:text-accent/80 transition">
        View all winners →
      </button>
    </div>
  )
}
