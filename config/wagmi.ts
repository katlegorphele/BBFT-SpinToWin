import { createConfig, http } from 'wagmi'
import { bsc, bscTestnet } from 'wagmi/chains'
import { walletConnect, injected } from 'wagmi/connectors'

// WalletConnect Project ID
const projectId = process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID!

if (!projectId) {
  console.warn('NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID is not set. Please add it to your .env.local file.')
}

// Configure chains - BSC Mainnet and Testnet
export const chains = [bsc, bscTestnet] as const

// Configure wagmi client
export const config = createConfig({
  chains,
  transports: {
    [bsc.id]: http('https://bsc-dataseed.binance.org/'),
    [bscTestnet.id]: http('https://data-seed-prebsc-1-s1.binance.org:8545/'),
  },
  connectors: [
    walletConnect({
      projectId: projectId || '',
      showQrModal: false,
      metadata: {
        name: 'Baby Big Five Spin',
        description: 'Spin to win BBFT tokens',
        url: 'https://bbft-spin.com',
        icons: ['https://bbft-spin.com/icon.png']
      }
    }),
    injected({ shimDisconnect: true }),
  ],
})
