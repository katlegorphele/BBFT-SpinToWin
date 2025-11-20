"use client"

import { useEffect } from 'react'
import { useAccount, useDisconnect, useBalance } from 'wagmi'
import { useWeb3Modal } from '@web3modal/wagmi/react'
import { bsc } from 'wagmi/chains'

interface WalletConnectProps {
  isConnected: boolean
  setIsConnected: (value: boolean) => void
}

export default function WalletConnect({ isConnected, setIsConnected }: WalletConnectProps) {
  const { address, isConnected: wagmiConnected } = useAccount()
  const { disconnect } = useDisconnect()
  const { open } = useWeb3Modal()

  // Get BBFT token balance
  const { data: bbftBalance } = useBalance({
    address: address,
    token: process.env.NEXT_PUBLIC_BBFT_TOKEN_ADDRESS as `0x${string}`,
    chainId: bsc.id,
    query: {
      enabled: !!address, // Only fetch when address is available
    }
  })

  // Sync wagmi connection state with parent component
  useEffect(() => {
    setIsConnected(wagmiConnected)
  }, [wagmiConnected, setIsConnected])

  const handleConnect = async () => {
    await open()
  }

  const handleDisconnect = () => {
    disconnect()
    setIsConnected(false)
  }

  if (!wagmiConnected || !address) {
    return (
      <button
        onClick={handleConnect}
        className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold py-2 px-4 rounded-lg text-sm transition"
      >
        Connect Wallet
      </button>
    )
  }

  return (
    <div className="flex items-center gap-2 bg-secondary/50 px-4 py-2 rounded-lg border border-border">
      <div className="w-2 h-2 bg-accent rounded-full animate-pulse"></div>
      <div className="flex flex-col">
        <span className="text-sm font-medium">
          {address.slice(0, 6)}...{address.slice(-4)}
        </span>
        {bbftBalance && (
          <span className="text-xs text-muted-foreground">
            {Number(bbftBalance.formatted).toFixed(2)} BBFT
          </span>
        )}
      </div>
      <button
        onClick={handleDisconnect}
        className="text-xs text-muted-foreground hover:text-foreground transition ml-2"
        title="Disconnect"
      >
        ✕
      </button>
    </div>
  )
}
