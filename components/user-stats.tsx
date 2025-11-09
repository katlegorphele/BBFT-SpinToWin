"use client"

interface UserStatsProps {
  balance: number
  spins: number
  totalWinnings: number
}

export default function UserStats({ balance, spins, totalWinnings }: UserStatsProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <div className="bg-card border border-border rounded-lg p-4 md:p-6 transition-all hover:shadow-lg">
        <p className="text-muted-foreground text-sm mb-2">BBFT Balance</p>
        <p className="text-3xl md:text-4xl font-bold transition-all">{balance.toLocaleString()}</p>
        <p className="text-xs text-muted-foreground mt-2">Available to spend</p>
      </div>

      <div className="bg-card border border-border rounded-lg p-4 md:p-6 transition-all hover:shadow-lg">
        <p className="text-muted-foreground text-sm mb-2">Available Spins</p>
        <p className={`text-3xl md:text-4xl font-bold transition-all ${spins === 0 ? 'text-red-500' : 'text-accent'}`}>
          {spins}
        </p>
        <p className="text-xs text-muted-foreground mt-2">@ {(10000).toLocaleString()} BBFT each</p>
      </div>

      <div className="bg-card border border-border rounded-lg p-4 md:p-6 transition-all hover:shadow-lg">
        <p className="text-muted-foreground text-sm mb-2">Total Winnings</p>
        <p className="text-3xl md:text-4xl font-bold text-green-500 transition-all">
          {totalWinnings.toLocaleString()}
        </p>
        <p className="text-xs text-accent mt-2">All time earnings</p>
      </div>
    </div>
  )
}
