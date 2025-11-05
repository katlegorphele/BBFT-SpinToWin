"use client"

import { useState } from "react"

export function useGame() {
  const [balance] = useState(4250) // Mock BFT balance
  const [spins] = useState(42) // 4250 / 100
  const [totalWinnings] = useState(8750)

  return {
    balance,
    spins,
    totalWinnings,
  }
}
