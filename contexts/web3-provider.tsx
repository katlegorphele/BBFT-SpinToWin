'use client'

import { createWeb3Modal } from '@web3modal/wagmi/react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { WagmiProvider } from 'wagmi'
import { config } from '@/config/wagmi'
import { ReactNode } from 'react'

// WalletConnect Project ID
const projectId = process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID || 'temp_project_id'

// Create Query Client
const queryClient = new QueryClient()

// Create Web3Modal - always create it to avoid hook errors
// It will work even without a real project ID for testing
createWeb3Modal({
  wagmiConfig: config,
  projectId,
  themeMode: 'dark',
  themeVariables: {
    '--w3m-accent': '#fbbf24', // Accent color matching your theme
    '--w3m-border-radius-master': '8px',
  },
  enableAnalytics: true,
  enableOnramp: true, // Allow users to buy crypto
})

export function Web3Provider({ children }: { children: ReactNode }) {
  return (
    <WagmiProvider config={config}>
      <QueryClientProvider client={queryClient}>
        {children}
      </QueryClientProvider>
    </WagmiProvider>
  )
}
