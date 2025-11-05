export default function RecentWinners() {
  const winners = [
    { address: "0x2E8F...9e3B", prize: "200 BFT", time: "2 min ago" },
    { address: "0x4A1D...5f2C", prize: "Rare NFT", time: "5 min ago" },
    { address: "0x7K9L...3m8N", prize: "50 BFT", time: "12 min ago" },
    { address: "0x9P2Q...7r4S", prize: "Bonus Spin", time: "18 min ago" },
  ]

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
                <p className="text-muted-foreground">{winner.time}</p>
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
