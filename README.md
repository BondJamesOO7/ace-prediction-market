# Ace Prediction Market

A non-custodial, parimutuel **YES / NO prediction market** built on **Base** where users bet **USDC** on real-world outcomes and winners share the losing side's pool.

**Live App:** [base-prediction-market-kappa.vercel.app](https://vercel.app)

---

## Key Features

- **Non-Custodial Parimutuel Pools:** All bets are held directly in the smart contract in native USDC. Winners split the entire losing pool proportionally to their stake.
- **3-Day Safety Refund Protection:** If a market is not settled within 3 days (`RESOLUTION_TIMEOUT`) after closing, anyone can trigger a full refund of their stake.
- **Triple-Source Automated Settlement (`/api/auto-resolve`):** Scheduled daily cron job (`00:02 UTC`) querying **DeFiLlama**, **CoinGecko**, and **CoinMarketCap** to automatically settle crypto price markets.
- **10 Global Languages:** Full interface localization in English (`EN`), Português (`PT`), Español (`ES`), 中文 (`ZH`), Русский (`RU`), 한국어 (`KO`), Français (`FR`), 日本語 (`JA`), Bahasa Indonesia (`ID`), and Deutsch (`DE`).
- **Streamlined Post-Bet UX & Social Sharing:** Instant confirmation flow (*"Add more to this market?"*) and 1-click market sharing to X (Twitter).
- **Base Builder Code (`ERC-8021`):** Integrated attribution (`bc_o4z9nuor`) for Base ecosystem tracking.

---

## Smart Contract Deployments

| Network | Chain ID | Contract Address | Collateral Token |
| :--- | :--- | :--- | :--- |
| **Base Sepolia (Testnet Beta)** | `84532` | `0xdc54b1845ed9c02396dcdf0615ec7da6f7bcc215` | USDC (`0x036CbD53842c5426634e7929541eC2318f3dCF7e`) |
| **Base Mainnet** | `8453` | `0x3009f6e4db56bbf0bd7e86cbafaa81505e96182d` | USDC (`0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`) |

---

## Tech Stack

- **Frontend:** React, TypeScript, Vite, Tailwind CSS
- **Web3 & Wallet:** Wagmi, Viem, ConnectKit (Rabby, MetaMask, Coinbase Wallet)
- **Smart Contract:** Solidity `^0.8.24` (OpenZeppelin `Ownable`, `ReentrancyGuard`, `SafeERC20`)
- **Backend / Automation:** Vercel Serverless Functions & Cron Jobs

---

## Environment Variables

```env
VITE_CHAIN_ID=84532
VITE_MARKET_ADDRESS=0xdc54b1845ed9c02396dcdf0615ec7da6f7bcc215
RESOLVER_PRIVATE_KEY=0x...
CMC_API_KEY=...
```

---

## Roadmap

1. **Phase 1 (Live):** Base Sepolia Testnet Beta, 10-language UI, post-bet confirmation UX & X sharing.
2. **Phase 2 (Active):** Automated market settlement at `00:02 UTC` via DeFiLlama, CoinGecko & CoinMarketCap.
3. **Phase 3 (Next):** Base Mainnet production launch with native USDC & verified BaseScan contract.
4. **Phase 4 (Expansion):** US Equities (`NVDA`, `AAPL`, `TSLA`, `COIN`, `MSTR`), global sports & Chainlink/Pyth onchain feeds.
