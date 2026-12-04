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
- **Opening Hand Gauntlet Mode**: Endless game mode that shuffles 5 full 60-card competitive archetypes (`Charizard ex`, `Dragapult ex`, `Raging Bolt ex`, `Gardevoir ex`, `Miraidon ex`), simulates real tabletop mulligans, deals live 7-card hands, grades your Active/Bench/Keep-in-Hand setup, and tracks your Optimal Streak.
- **Local Progress Tracking**: Trial badges and Gauntlet streaks persist in `localStorage`.

## Local Development

```bash
npm install
npm run dev
```

## Git and Cloudflare workflow

The `main` branch on GitHub is the production source of truth. To develop and publish a change:

```bash
npm run dev
npm run build
git add -A
git commit -m "Describe the change"
git push origin main
```

PokeTrainer uses **Cloudflare Workers Static Assets** through `@cloudflare/vite-plugin` and `wrangler.jsonc`. To deploy pushes automatically, connect the existing Worker to GitHub once:

1. In Cloudflare, open **Workers & Pages → poketrainer → Settings → Builds → Connect**.
2. Select `tedfish/poketrainer` and set the production branch to `main`.
3. Use **Build command** `npm run build`, **Deploy command** `npx wrangler deploy`, and leave the root directory at the repository root.
4. Save the settings. Cloudflare Workers Builds handles deploy authentication; do not add a Cloudflare token to the repository.

After connecting, pushes to `main` build and deploy to `https://poketrainer.tedfish.workers.dev`. Use `npm run deploy` only when you want to build and deploy directly from your local machine instead.
