/**
 * wagmi configuration
 * Ace Prediction Market
 */

import { fallback, http, unstable_connector, createConfig } from 'wagmi'
import { base, baseSepolia, mainnet } from 'wagmi/chains'
import { injected } from 'wagmi/connectors'

export const config = createConfig({
  chains: [baseSepolia, base, mainnet],
  connectors: [injected()],
  batch: {
    multicall: false,
  },
  transports: {
    [baseSepolia.id]: fallback([
      unstable_connector(injected),
      http('https://base.org', { batch: false, timeout: 8000 }),
    ]),
    [base.id]: fallback([
      unstable_connector(injected),
      http('https://base.org', { batch: false, timeout: 8000 }),
    ]),
    [mainnet.id]: http(),
  },
})
