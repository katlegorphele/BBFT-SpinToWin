import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { GameProvider } from '@/contexts/game-context'
import { Web3Provider } from '@/contexts/web3-provider'
import './globals.css'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'Baby Big Five Spin',
  description: 'Spin to win BBFT tokens',
  generator: 'v0.app',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>
        <Web3Provider>
          <GameProvider>
            {children}
          </GameProvider>
        </Web3Provider>
        <Analytics />
      </body>
    </html>
  )
}
