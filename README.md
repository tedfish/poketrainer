# PokeTrainer

A focused, interactive **Pokémon Trading Card Game** trainer for mastering starting moves: opening-hand Active vs. Bench setup, Going 1st vs. Going 2nd coin-flip decisions, and optimal Turn 1 sequencing.

## Features

- **Championship Playmat UI**: Tactile Active Spot, 5-slot Bench, Prize stack, Deck pile, and stylized type-themed TCG cards with an accessible Card Inspector modal.
- **6 Curated Opening-Move Drills** across Beginner, Intermediate, and Advanced tiers:
  1. *Shield Your Evolution Line* (Charizard ex / Pidgeot — Active vs. Bench Setup)
  2. *First or Second? Know Your Deck* (Miraidon ex Turbo — Coin Flip Decision)
  3. *Thin & Attach Before You Draw* (Gardevoir ex — Turn 1 Sequencing)
  4. *Respect the Retreat Cost* (Raging Bolt ex — Frontline Attacker Setup)
  5. *Prize-Check Before You Arven* (Dragapult ex — Information-First Sequencing)
  6. *The Lumineon V Setup Trap* (Lugia VSTAR — Keeping Come-Into-Play Basics in Hand)
- **Instant Coaching Feedback**: Every drill evaluates your line (`Optimal`, `Good`, or `Needs Adjustment`) with clear explanations and takeaways.
- **Local Progress Tracking**: Mastery progress persists in `localStorage`.

## Local Development

```bash
npm install
npm run dev
```

## Deploying to Cloudflare Workers

PokeTrainer is configured for **Cloudflare Workers Static Assets** via `@cloudflare/vite-plugin` and `wrangler.jsonc`:

- **Git-connected Workers Builds**: In the Cloudflare dashboard, go to **Workers & Pages → Create → Workers → Connect a Git repository**, select `tedfish/poketrainer`, and use:
  - **Build command**: `npm run build`
  - **Deploy command**: `npx wrangler deploy`
- **Direct CLI deploy**:
  ```bash
  npm run deploy
  ```
