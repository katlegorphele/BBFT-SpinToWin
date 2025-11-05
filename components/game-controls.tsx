export default function GameControls() {
  const odds = [
    { prize: "50 BFT", percentage: "60%" },
    { prize: "200 BFT", percentage: "30%" },
    { prize: "Bonus Spin", percentage: "5%" },
    { prize: "Rare NFT", percentage: "4%" },
    { prize: "Jackpot 1000 BFT", percentage: "1%" },
  ]

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
        <span>📊</span> Prize Odds
      </h3>

      <div className="space-y-3">
        {odds.map((odd, idx) => (
          <div key={idx} className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">{odd.prize}</span>
            <div className="flex items-center gap-2">
              <div className="w-20 h-2 bg-secondary rounded-full overflow-hidden">
                <div className="h-full bg-accent" style={{ width: odd.percentage }}></div>
              </div>
              <span className="text-sm font-semibold text-accent w-12 text-right">{odd.percentage}</span>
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
