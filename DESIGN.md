# DESIGN.md — Ace Prediction Market Visual System

## 1. Aesthetic Direction & North Star
- **Metaphor:** **Precision Trading Terminal** — dark, disciplined, high-contrast surfaces inspired by institutional orderbooks and modern financial dashboards.
- **Surface Hierarchy (Dark Mode First):**
  - Canvas Background: `#060913` (Deep Obsidian)
  - Primary Card / Panel Surface: `#0D1324` with `1px solid #1E293B`
  - Elevated Interactive Surface (Trade Ticket / Active Modal): `#131C33` with `1px solid rgba(56, 189, 248, 0.35)`

## 2. Semantic Color Tokens
- **Primary Brand / Interactive Accent:** `#38BDF8` (Electric Cyan — active tabs, focus rings, primary navigation)
- **YES / Bullish / Positive Probability:** `#10B981` (Emerald Green — background tint `rgba(16, 185, 129, 0.14)`, border `rgba(16, 185, 129, 0.4)`)
- **NO / Bearish / Negative Probability:** `#F43F5E` (Crimson Rose — background tint `rgba(244, 63, 94, 0.14)`, border `rgba(244, 63, 94, 0.4)`)
- **Warning / Closing Soon / Pending Tx:** `#F59E0B` (Amber)
- **Text Hierarchy:**
  - Primary Text: `#F8FAFC`
  - Secondary / Metadata Text: `#94A3B8`
  - Muted / Disabled Text: `#64748B`

## 3. Typography & Numeric Alignment
- **UI Font:** `Inter, system-ui, -apple-system, sans-serif`
- **Numeric & Financial Data:** Use `font-variant-numeric: tabular-nums` and `ui-monospace, SFMono-Regular, monospace` for prices (`$0.64`), probabilities (`64%`), volumes (`$124.5K`), wallet addresses, and countdowns so numbers never jitter when updating.

## 4. Component Rules (Do's & Don'ts)
- **Market Cards:**
  - Maximum 3 data layers per card: (1) Category + Closing Time, (2) Clear Question Title (clamped to 2 lines), (3) Dual `YES` / `NO` probability bars with explicit percentages.
  - Keep secondary info (resolution criteria, liquidity depth) inside the detail view or an on-demand `?` info popover rather than cluttering the grid.
- **Trade Ticket (Buy / Sell):**
  - Clearly separate `Buy` and `Sell` modes, show exact `Avg Price`, `Est. Shares`, `Max Payout`, and `Network Fee` before submitting.
  - Disable submit button with explicit reason text (`Connect Wallet`, `Enter Amount`, `Insufficient Balance`) instead of generic disabled states.
- **Multilingual Layout Rules (EN / PT / ES / RU):**
  - Never hardcode narrow fixed widths (`px`) on buttons or navigation pills; use `min-width` + horizontal padding (`padding: 8px 14px`) and `white-space: nowrap` or clean flex-wrap so **Russian (`ru`)** labels fit naturally without overflow.
- **Copywriting & Microcopy:**
  - Keep UI labels concise, action-oriented, and free of decorative em-dashes (`—`) inside button labels or compact badges.
