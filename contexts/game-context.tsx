"use client"

import React, { createContext, useContext, useState, useCallback } from "react"
import gameDataJson from "@/data/game-data.json"

const SPIN_COST = 10000 // 10k BBFT per spin
const PRIZE_POOL = 1000000 // 1 million BBFT prize pool

// Prize configuration based on percentage of prize pool
const PRIZE_CONFIG = [
  { label: "50 BBFT", percentage: 0.005, probability: 40 }, // 40% chance - 0.5% of pool
  { label: "100 BBFT", percentage: 0.01, probability: 25 }, // 25% chance - 1% of pool
  { label: "500 BBFT", percentage: 0.05, probability: 15 }, // 15% chance - 5% of pool
  { label: "1,000 BBFT", percentage: 0.1, probability: 10 }, // 10% chance - 10% of pool
  { label: "5,000 BBFT", percentage: 0.5, probability: 7 }, // 7% chance - 50% of pool
  { label: "Try Again", percentage: 0, probability: 3 }, // 3% chance - nothing
]

interface GameState {
  balance: number
  totalWinnings: number
  totalSpins: number
  walletAddress: string
}

interface RecentWinner {
  address: string
  prize: string
  amount: number
  timestamp: string
}

interface SpinResult {
  success: boolean
  prize?: string
  amount?: number
  message?: string
}

interface GameContextType {
  gameState: GameState
  recentWinners: RecentWinner[]
  availableSpins: number
  spinCost: number
  prizePool: number
  prizeConfig: typeof PRIZE_CONFIG
  spin: () => SpinResult
  resetGame: () => void
}

const GameContext = createContext<GameContextType | undefined>(undefined)

export function GameProvider({ children }: { children: React.ReactNode }) {
  const [gameState, setGameState] = useState<GameState>({
    balance: gameDataJson.user.balance,
    totalWinnings: gameDataJson.user.totalWinnings,
    totalSpins: gameDataJson.user.totalSpins,
    walletAddress: gameDataJson.user.walletAddress,
  })

  const [recentWinners, setRecentWinners] = useState<RecentWinner[]>(
    gameDataJson.recentWinners
  )

  const availableSpins = Math.floor(gameState.balance / SPIN_COST)

  const spin = useCallback((): SpinResult => {
    if (gameState.balance < SPIN_COST) {
      return { success: false, message: "Insufficient balance" }
    }

    // Deduct spin cost
    setGameState((prev) => ({
      ...prev,
      balance: prev.balance - SPIN_COST,
      totalSpins: prev.totalSpins + 1,
    }))

    // Determine prize based on probability
    const random = Math.random() * 100
    let cumulativeProbability = 0
    let selectedPrize = PRIZE_CONFIG[PRIZE_CONFIG.length - 1] // Default to "Try Again"

    for (const prize of PRIZE_CONFIG) {
      cumulativeProbability += prize.probability
      if (random < cumulativeProbability) {
        selectedPrize = prize
        break
      }
    }

    // Calculate prize amount
    const prizeAmount = Math.floor(PRIZE_POOL * selectedPrize.percentage)

    if (prizeAmount > 0) {
      setGameState((prev) => ({
        ...prev,
        balance: prev.balance + prizeAmount,
        totalWinnings: prev.totalWinnings + prizeAmount,
      }))

      // Add to recent winners
      const newWinner: RecentWinner = {
        address: gameState.walletAddress.slice(0, 6) + "..." + gameState.walletAddress.slice(-4),
        prize: selectedPrize.label,
        amount: prizeAmount,
        timestamp: new Date().toISOString(),
      }
      setRecentWinners((prev) => [newWinner, ...prev.slice(0, 4)])
    }

    return {
      success: true,
      prize: selectedPrize.label,
      amount: prizeAmount,
    }
  }, [gameState.balance, gameState.walletAddress])

  const resetGame = useCallback(() => {
    setGameState({
      balance: gameDataJson.user.balance,
      totalWinnings: gameDataJson.user.totalWinnings,
      totalSpins: gameDataJson.user.totalSpins,
      walletAddress: gameDataJson.user.walletAddress,
    })
    setRecentWinners(gameDataJson.recentWinners)
  }, [])

  return (
    <GameContext.Provider
      value={{
        gameState,
        recentWinners,
        availableSpins,
        spinCost: SPIN_COST,
        prizePool: PRIZE_POOL,
        prizeConfig: PRIZE_CONFIG,
        spin,
        resetGame,
      }}
    >
      {children}
    </GameContext.Provider>
  )
}

export function useGameContext() {
  const context = useContext(GameContext)
  if (context === undefined) {
    throw new Error("useGameContext must be used within a GameProvider")
  }
  return context
}
