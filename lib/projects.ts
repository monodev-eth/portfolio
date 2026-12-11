/*
 * Real projects shown in the memory-card browser, one object per save file.
 *   poster : [colorA, colorB] gradient for the focused tile + its accent glow
 *   video  : demo clip in /public/clips; omit it and the preview still stands in
 */
import { SITE_URL } from "@/lib/site";

export interface Project {
  id: string;
  title: string;
  year: string;
  /** Build window shown in the breadcrumb, formatted "mm/yyyy – mm/yyyy". */
  period: string;
  role: string;
  /** Small mark shown in the XMB item row. */
  logo: string;
  tagline: string;
  /** Fuller prose for the agent-readable surfaces (/profile.json, /llms.json, /llms.txt). */
  summary: string;
  stack: string[];
  poster: [string, string];
  video?: string;
  /** Set when the clip is a portrait (mobile) capture, so the preview + player render 9:16 instead of 16:9. */
  portrait?: boolean;
  problem: string;
  process: string;
  outcome: string;
  /** Concise result shown before the detailed case study and on the résumé. */
  result: string;
  /** A lightweight frame from the demo, shown before playback and on mobile. */
  preview: string;
  links: { live?: string; app?: string; code?: string; study?: string };
}

const PROJECT_ORDER = [
  "imf",
  "stockrip",
  "sigintzero",
  "vibatchium",
  "flow",
  "aetos",
  "bespoke",
] as const;

const PROJECTS_BY_HISTORY: Project[] = [
  {
    id: "aetos",
    result: "Built the venture-DAO interface behind Book Club, an APAC community with more than 500 members.",
    preview: "/previews/aetos.webp",
    logo: "/logos/aetos.png",
    title: "Aetos",
    year: "2023",
    period: "2022 – 2023",
    role: "TrueOrigin Venture Studio · product engineering, design and QA",
    tagline:
      "A trustless platform for venture DAOs: capital calls, proposals, vaults, and returns, all on-chain.",
    summary:
      "Trustless venture-DAO platform built at TrueOrigin Venture Studio. On-chain capital calls, proposals, siloed vaults, and returns. Underpins Book Club: 500+ members, 9 teams, $10M+ collective revenue.",
    stack: ["React", "TypeScript", "Solidity", "The Graph", "EVM"],
    poster: ["#3a2c10", "#0a0e1e"],
    video: "/clips/aetos.mp4",
    problem:
      "Venture funds run on trust. Commitments, capital calls, allocations, and distributions all depend on a fund manager behaving. Web3 funds wanted the whole lifecycle automated and trustless.",
    process:
      "Built the dApp front end at TrueOrigin: wallet-native flows over the Aetos contracts. Members vote each other in (1 member = 1 vote), commitment schedules call capital in rounds, vaults are siloed by purpose (capital, operations, returns, sub-vaults), and whitelisted tokens swap through an AMM. Indexed with The Graph.",
    outcome:
      "An open-source, EVM-compatible platform that underpins Book Club, an APAC venture community with 500+ members. Since 2022 the community has supported 9 teams with $10M+ in collective revenue. The demo follows the full on-chain lifecycle from membership vote to claimed returns.",
    links: { live: "https://aetos.vc", study: "https://aetos.gitbook.io/aetos.vc" },
  },
  {
    id: "flow",
    result: "Built the app for a copytrading system that mirrors a tracked wallet in the same block, on Solana and Ethereum.",
    preview: "/previews/flow.webp",
    logo: "/logos/flow.jpg",
    title: "Flow",
    year: "2024",
    period: "2024 – 2025",
    role: "TrueOrigin Venture Studio · product engineering",
    tagline:
      "A copytrading system on Solana and Ethereum that mirrors a tracked wallet's trade in the same block.",
    summary:
      "Copytrading system on Solana and Ethereum (TrueOrigin Venture Studio). The app over a copy engine that mirrors a tracked wallet in the same block.",
    stack: ["Next.js", "TypeScript", "Solana", "Ethereum"],
    poster: ["#0e1d3a", "#0a0e1e"],
    video: "/clips/flow.mp4",
    problem:
      "Copytrading is a timing problem. By the time a tracked wallet's trade confirms and you mirror it, the moment has passed.",
    process:
      "Built the app over the copy engine: tracked-wallet feeds, live positions, and execution controls, on top of a pipeline tuned for same-block follows.",
    outcome:
      "The mirror executes in the same block as the source trade, on Solana and Ethereum.",
    links: {},
  },
  {
    id: "imf",
    result: "Built the lending app that grew past $230M in deposits and collateral, followed by its V4 launchpad.",
    preview: "/previews/imf.webp",
    logo: "/logos/imf.png",
    title: "Lending app and launchpad",
    year: "2026",
    period: "2025 – now",
    role: "TrueOrigin Venture Studio · product engineering",
    tagline:
      "On Ethereum: borrow stablecoins against volatile tokens through isolated Morpho vaults, and launch a coin that ships with its own ENS name and the gas paid.",
    summary:
      "IMF, a lending app and token launchpad on Ethereum and Robinhood Chain (TrueOrigin Venture Studio). Borrow USDS against long-tail tokens via isolated Morpho vaults; the V4 launchpad bonds coins on a fair fixed-supply curve, shipping with a free ENS subname and gas covered. Grew past $230M in deposits and collateral, and became the largest single holder of USDS.",
    stack: ["Next.js", "TypeScript", "Ethereum", "ENS", "Morpho"],
    poster: ["#0c3a1e", "#0a0e1e"],
    video: "/clips/imf.mp4",
    problem:
      "Long-tail tokens hold real value but have no credit market: you can't borrow against them, and launching one means fighting bots and shipping under a nameless 0x address.",
    process:
      "Built the app for IMF on Ethereum across both sides of the protocol. The lending side lets you deposit a long-tail token (or BTC/ETH), borrow USDS from isolated Morpho vaults, and earn $IMF rewards. V4 is a launchpad where every coin bonds on a fair fixed-supply curve and graduates into permanently locked liquidity, shipping with a free ENS subname and gas covered by the protocol. All over a wallet-native front end.",
    outcome:
      "IMF became the fastest-growing Morpho vault: its book grew past $230M in deposits and collateral, and it was the largest single holder of USDS. Then it shipped V4 to make launching a coin as easy as claiming a name. Now moving onto Robinhood Chain.",
    links: { live: "https://imf.bz", app: "https://app.imf.bz", study: "https://docs.imf.bz" },
  },
  {
    id: "stockrip",
    result: "Built the app for StockRip's on-chain stock-card protocol (77.9K draws), then led an AI-agent build of its consumer app, live on real money within days.",
    preview: "/previews/stockrip.webp",
    logo: "/logos/stockrip.png",
    title: "Stock trading cards",
    year: "2026",
    period: "2025 – now",
    role: "TrueOrigin Venture Studio · product engineering",
    tagline:
      "Each card holds real shares. Rip a pack on your phone, pull tokenized stocks out of a live on-chain draw, then keep the card or sell it.",
    summary:
      "A trading-card app for tokenized stocks on Robinhood Chain (TrueOrigin Venture Studio). The consumer app at stockrip.com is a PWA where each card holds real Robinhood stock tokens: rip a pack, keep or sell a card, buy a stock as a new card, or gift a pack by link, with prices in dollars and an embedded wallet. AI agents wrote it from a task graph, with tests written before the code and a reviewer agent that never sees the builder\'s reasoning. Underneath is the StockRip draw protocol, whose original front end now runs at pro.stockrip.com: depositors pair stock tokens with ETH backing, and buyers pay a harmonic-mean price to draw a random position settled by on-chain VRF.",
    stack: ["Next.js", "TypeScript", "viem", "Robinhood Chain", "Privy", "Three.js", "Playwright"],
    poster: ["#16300c", "#0a0e1e"],
    video: "/clips/stockrip.mp4",
    portrait: true,
    problem:
      "Tokenized stocks trade, and that is all they do. A position is a number in a wallet: nothing to open, nothing to chase, no reason to come back. Meanwhile the fair-launch mechanics that make people show up live in token launches with no asset underneath.",
    process:
      "Built the protocol's own front end first, now at pro.stockrip.com: a vending-machine homepage that reads the whole pool live, one-click deposits, a reveal that holds the audience while the on-chain randomness settles, and collectible vault cards. Then led the build of the consumer app that replaced it on stockrip.com. AI agents wrote the code from a task plan: tests came first, screens were checked against the design by a second AI reviewer, and the product, design and money calls stayed with the team.",
    outcome:
      "The app went live on real money within days of its first commit and took over stockrip.com within the month. The protocol underneath has handled 77.9K draws and 1,764 ETH of volume, with over 1,000 positions in the pool. The clip is the live app on a phone: the pack carousel, the shelf of stock cards, and a card's own page with its chart and news.",
    links: { live: "https://stockrip.com", study: "https://stockrip.com/docs" },
  },
  {
    id: "sigintzero",
    result: "Co-founded a security firm spanning AI scans, senior audits and runtime monitoring, backed by a Superteam Australia grant.",
    preview: "/previews/sigintzero.webp",
    logo: "/logos/sigintzero.png",
    title: "SigIntZero",
    year: "2026",
    period: "2025 – now",
    role: "SigIntZero · Co-founder",
    tagline:
      "A smart-contract audit and security firm: Sentinel AI scans, senior audits, and Tripwire runtime monitoring.",
    summary:
      "Smart-contract audit and security firm (co-founder). Sentinel AI scans, senior audits, and Tripwire runtime monitoring, backed by a Superteam Australia grant.",
    stack: ["AI", "Security", "Next.js", "Search"],
    poster: ["#0f2430", "#0a0e1e"],
    video: "/clips/sigintzero.mp4",
    problem:
      "An audit is a snapshot. Funds move at runtime, and exploits go through people and infrastructure as often as code.",
    process:
      "Co-founded the firm and run its client and product side: business development from first conversation to a scoped proposal, scoping audits with client teams, and building the product app, the website, and the AI research pipeline behind 90+ published security write-ups, next to Sentinel (AI auditing) and Tripwire (0-block threat detection and response).",
    outcome:
      "A three-product security ladder in production: self-serve Sentinel scans, senior audits, and Tripwire monitoring backed by a Superteam Australia grant.",
    links: { live: "https://sigintzero.com" },
  },
  {
    id: "vibatchium",
    result: "Built and maintain an open-source browser daemon that runs many logged-in Chrome sessions for AI agents, unattended.",
    preview: "/previews/vibatchium.webp",
    logo: "/logos/vibatchium.png",
    title: "vibatchium",
    year: "2026",
    period: "2026 – now",
    role: "TrueOrigin Venture Studio · creator & maintainer",
    tagline:
      "The browser layer for an always-on box: one daemon, many logged-in Chrome sessions, stealth on by default, driven by AI agents through a CLI and an MCP server.",
    summary:
      "Open-source (Apache-2.0) browser daemon for AI agents (TrueOrigin Venture Studio, creator and maintainer). One daemon runs many persistent, logged-in Chrome sessions unattended, with a stealth layer, a browserless fetch lane on the same cookies, origin-bound secrets the agent can use but not read, and prompt-injection scanning. Ships as the vb CLI and an MCP server on PyPI.",
    stack: ["Python", "Patchright", "Chrome", "MCP", "curl_cffi"],
    poster: ["#0f3324", "#0a0e1e"],
    problem:
      "Agents that work on the real web hit login walls, bot challenges and pages that only exist after JavaScript runs. The supervised tools hand control back to a human at every wall, and the libraries leave sessions, crash recovery and credentials for you to build.",
    process:
      "Wrote it as a daemon rather than a library: N persistent Chrome profiles behind one process, with leases so agents sharing a box don't collide, crash self-heal, budgets and idle freeze. A fetch lane replays the session's cookies with a Chrome TLS fingerprint and no renderer, so a page only pays for a browser when it needs one. Secrets are filled by origin and refused on read-back, and page text is scanned for prompt injection before an agent sees it.",
    outcome:
      "Twenty minor releases on PyPI and listed in the MCP registry. It filmed the StockRip wallet demo on a machine with no screen.",
    links: { code: "https://github.com/trueoriginlabs/vibatchium", live: "https://pypi.org/project/vibatchium/", study: `${SITE_URL}/blog/browser-for-agents` },
  },
  {
    id: "bespoke",
    result: "Built an immersive 3D storefront and wallet mint for a 10,000-piece NFT collection.",
    preview: "/previews/bespoke.webp",
    logo: "/logos/bespoke.png",
    title: "Bespoke",
    year: "2022",
    period: "2022",
    role: "TrueOrigin Venture Studio · front end and 3D storefront",
    tagline:
      "The mint site for Bespoke: a 10,000-piece NFT collection styled as a tailor tucked away on Wall Street, with a 3D storefront, lore, and wallet mint in one experience.",
    summary:
      "The mint site for a 10,000-piece NFT collection (TrueOrigin Venture Studio): a 3D storefront, lore, and wallet mint in one experience.",
    stack: ["Next.js", "TypeScript", "MUI", "Ethereum", "Web3"],
    poster: ["#332a0c", "#0a0e1e"],
    video: "/clips/bespoke.mp4",
    problem:
      "An NFT drop lives or dies on its mint experience. Bespoke needed a site that sold the story, a tailor tucked away on Wall Street, not just a wallet-connect over a grid of thumbnails.",
    process:
      "Built the front-end: a rendered 3D storefront you step into, the About / Specs / Team / Community sections, whitelist and fixed-price minting with wallet connect, Lottie feature loops, and an interactive “Enter the Tower” page.",
    outcome:
      "A branded, atmospheric mint site for a 10,000-piece collection: the storefront, the lore, and the mint flow in one place.",
    links: { study: "https://docs.bespoke.bond" },
  },
];

export const PROJECTS = [...PROJECTS_BY_HISTORY].sort(
  (a, b) => PROJECT_ORDER.indexOf(a.id as (typeof PROJECT_ORDER)[number]) - PROJECT_ORDER.indexOf(b.id as (typeof PROJECT_ORDER)[number]),
);
