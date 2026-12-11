/*
 * The single source of truth for identity.
 *
 * Every identity surface reads from here — the OSD wordmark, the boot splash,
 * contact links, page metadata, JSON-LD, and the generated agent-readable
 * files (/profile.json, /llms.json, /llms.txt, /humans.txt). Nothing is
 * hand-copied: change a handle here and it changes everywhere.
 */
export const PROFILE = {
  /** Canonical handle. Matches GitHub, which is the primary public identity. */
  name: "monodev-eth",
  /** What people actually call him. Leads every human-facing surface. */
  displayName: "Dima",
  /** Formal name. Leads the page titles, the landing heading and the OG card, matching LinkedIn. */
  fullName: "Dmitry Serdyuk",
  handle: "@monodev-eth",
  role: "Senior Product Engineer",
  roleLong: "Senior Product Engineer, startups and a venture studio",
  summary: "I take products from a rough idea to something people rely on, from a nurse call system used by hundreds of nurses in aged care to a lending app that grew past $230M in deposits and collateral.",
  /** The hard numbers behind the summary, shown under it on the landing page. Source: lib/projects.ts. */
  proof: "I've led small teams of engineers and QA, and embedded with client teams as their engineering lead. Now I ship with AI coding agents inside a harness I designed: tests first, a separate reviewer guarding the checks, and an AI judge on every screen that I calibrated before trusting it, failing none of 860 runs on good screens.",
  /** What he's looking for, said plainly under the summary on the landing page. */
  lookingFor: "I'm looking for a senior product engineering role at a team building with AI, in Sydney.",
  location: "Sydney, Australia",
  focus: [
    "product engineering",
    "AI coding agents",
    "agent tooling",
    "browser automation",
  ],
  avatar: "https://github.com/monodev-eth.png?size=96",
  github: "https://github.com/monodev-eth",
  twitter: "https://x.com/monodev_eth",
  linkedin: "https://www.linkedin.com/in/dmitry-serdyuk-55149b123",
  telegram: "https://t.me/dmitry_xyz",
  email: "serdyuk.dmitry@gmail.com",
  ens: "monodev.eth",
  ensProfile: "https://app.ens.domains/monodev.eth",
  /* One identity, four separators — the platforms disagree, the person doesn't. */
  handles: {
    github: "monodev-eth",
    x: "monodev_eth",
    telegram: "dmitry_xyz",
    ens: "monodev.eth",
  },
  /** Every name this resolves to, so an agent can collapse them into one entity. */
  aliases: ["Dima", "Dmitry Serdyuk", "monodev-eth", "monodev_eth", "monodev.eth"],
  /** Bump when the identity surfaces are reviewed; stamped onto the generated files. */
  lastReviewed: "2026-12-09",
} as const;

/** Ordered newest first. Feeds the profile page, profile.json, llms.json and llms.txt. */
export interface Role {
  role: string;
  organization: string;
  /** Date range, formatted "yyyy – yyyy" or "yyyy – now". Shown on the resume. */
  period: string;
  /** Short line shown under the org on the profile page and in the JSON surfaces. */
  summary: string;
}

export const EXPERIENCE: Role[] = [
  {
    role: "Co-Founder (part-time)",
    organization: "SigIntZero",
    period: "2025 – now",
    summary: "I co-founded a smart-contract security startup and run its client and product side: business development from first conversation to a scoped proposal, scoping audits with client teams, and building the product app, the website, and the AI research pipeline behind its 90+ published security write-ups.",
  },
  {
    role: "Co-Founder & Product Engineer",
    organization: "TrueOrigin Venture Studio",
    period: "2022 – now",
    summary: "I co-founded a venture studio that builds its own products and embeds with client teams. I took consumer and finance apps from idea to production across the full stack; one, a lending app, grew past $230M in deposits and collateral. I embedded with client teams as their engineering lead, led small engineering and QA teams, and shipped a consumer app built by AI coding agents inside a harness I designed.",
  },
  {
    role: "Co-Founder",
    organization: "True Origin Labs",
    period: "2018 – 2022",
    summary: "I co-founded a supply-chain provenance platform that let brands tag physical products and track them from producer to consumer. It spun out of GreenKeep, our second-prize entry at a global hackathon in Sydney, and went on to win grant and angel funding. I built it across the stack: the brand dashboard, the mobile app that scans the tags, and the back end. I was also tech co-founder of a consumer finance app (2021-22), leading product engineering, UX and front end through launch.",
  },
  {
    role: "Lead Mobile Engineer",
    organization: "Alexys International",
    period: "2018 – 2020",
    summary: "I led the mobile app for a nurse call system used by hundreds of nurses in working aged care facilities. The app receives residents' calls and uses real-time location (RTLS) to find nurses and route each call, integrated with the company's custom ESP32 IoT devices and its on-premise server infrastructure.",
  },
];

/** Long-form focus lines for the agent-readable text surface. */
export const FOCUS_LONG: string[] = [
  "Product engineering, from idea to production",
  "AI coding agents, and the harnesses that decide when their work is done",
  "Agent tooling and browser infrastructure for AI agents",
  "Mobile and IoT products",
  "Security research pipelines",
  "TypeScript, React, Next.js, Python",
];
