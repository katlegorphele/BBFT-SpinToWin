"use client"

import type { Dispatch, SetStateAction } from "react"

interface WalletConnectProps {
  isConnected: boolean
  setIsConnected: Dispatch<SetStateAction<boolean>>
}

export default function WalletConnect({ isConnected, setIsConnected }: WalletConnectProps) {
  if (!isConnected) {
    return (
      <button className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold py-2 px-4 rounded-lg text-sm transition">
        Connect Wallet
      </button>
    )
  }

  return (
    <div className="flex items-center gap-2 bg-secondary/50 px-4 py-2 rounded-lg border border-border">
      <div className="w-2 h-2 bg-accent rounded-full"></div>
      <span className="text-sm font-medium">0x2E8F...9e3B</span>
      <button
        onClick={() => setIsConnected(false)}
        className="text-xs text-muted-foreground hover:text-foreground transition"
      >
        ✕
      </button>
    </div>
  )
}
