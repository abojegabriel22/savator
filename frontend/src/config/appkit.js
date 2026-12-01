import { createAppKit } from '@reown/appkit/react'
import { solana } from '@reown/appkit/networks'
import { SolanaAdapter } from '@reown/appkit-adapter-solana'

export const projectId = import.meta.env.VITE_REOWN_PROJECT_ID || 'aff6841422f8f2b803a5f11c1551a515'
export const solanaAdapter = new SolanaAdapter()

// Metadata for your application
const metadata = {
  name: 'Dgtty Web3 App',
  description: 'Connect Wallet Interface',
  url: window.location.origin,
  icons: ['https://assets.reown.com/reown-profile-pic.png']
}

// Initialize AppKit Modal
createAppKit({
  adapters: [solanaAdapter],
  networks: [solana],
  metadata,
  projectId,
  themeMode: 'dark'
})