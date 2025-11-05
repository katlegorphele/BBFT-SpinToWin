interface UserStatsProps {
  balance: number
  spins: number
  totalWinnings: number
}

export default function UserStats({ balance, spins, totalWinnings }: UserStatsProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <div className="bg-card border border-border rounded-lg p-4 md:p-6">
        <p className="text-muted-foreground text-sm mb-2">BFT Balance</p>
        <p className="text-3xl md:text-4xl font-bold">{balance.toLocaleString()}</p>
        <p className="text-xs text-accent mt-2">≈ ${(balance * 0.82).toFixed(2)}</p>
      </div>

      <div className="bg-card border border-border rounded-lg p-4 md:p-6">
        <p className="text-muted-foreground text-sm mb-2">Available Spins</p>
        <p className="text-3xl md:text-4xl font-bold text-accent">{spins}</p>
        <p className="text-xs text-muted-foreground mt-2">Based on balance</p>
      </div>

      <div className="bg-card border border-border rounded-lg p-4 md:p-6">
        <p className="text-muted-foreground text-sm mb-2">Total Winnings</p>
        <p className="text-3xl md:text-4xl font-bold">{totalWinnings.toLocaleString()}</p>
        <p className="text-xs text-accent mt-2">All time</p>
      </div>
    </div>
  )
}
