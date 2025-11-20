import { useAccount, useBalance } from 'wagmi'
import { bsc } from 'wagmi/chains'

const BBFT_TOKEN_ADDRESS = process.env.NEXT_PUBLIC_BBFT_TOKEN_ADDRESS as `0x${string}`

export function useBBFTBalance() {
  const { address } = useAccount()

  const { data: balance, isLoading, refetch } = useBalance({
    address,
    token: BBFT_TOKEN_ADDRESS,
    chainId: bsc.id,
    query: {
      enabled: !!address, // Only fetch when address is available
    }
  })

  return {
    balance: balance ? BigInt(balance.value) : BigInt(0),
    formatted: balance?.formatted || '0',
    symbol: balance?.symbol || 'BBFT',
    decimals: balance?.decimals || 18,
    isLoading,
    refetch,
  }
}
