import { useGameContext } from "@/contexts/game-context"

export function useGame() {
  const {
    gameState,
    availableSpins,
    spinCost,
    prizePool,
    prizeConfig,
    spin,
    resetGame,
  } = useGameContext()

  return {
    balance: gameState.balance,
    spins: availableSpins,
    totalWinnings: gameState.totalWinnings,
    totalSpins: gameState.totalSpins,
    walletAddress: gameState.walletAddress,
    spin,
    spinCost,
    prizePool,
    prizeConfig,
    resetGame,
  }
}
