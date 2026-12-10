export interface SkillProficiencyInfo {
  percentage: number;
  level: string;
  detail: string;
}

export const SKILL_PERCENTAGES: Record<string, number> = {
  // Languages
  Rust: 89,
  Kotlin: 91,
  TypeScript: 94,
  JavaScript: 95,
  Go: 88,
  Python: 84,
  SQL: 86,
  C: 80,
  'HTML / CSS': 95,

  // Frontend
  React: 95,
  'Next.js': 88,
  'Tailwind CSS': 96,
  Vite: 92,
  'Framer Motion': 86,
  'Jetpack Compose': 90,
  'Responsive UI': 94,

  // Backend & Systems
  'Node.js': 92,
  Express: 90,
  'REST APIs': 94,
  PostgreSQL: 85,
  Redis: 82,
  libp2p: 76,
  eBPF: 72,

  // DevOps & Tooling
  'Git & GitHub': 96,
  Docker: 88,
  'Linux Shell / Bash': 92,
  'CI/CD Actions': 86,
  Vercel: 92,
  Termux: 95,
  'Android Studio': 90,
};

export const SKILL_DETAILS: Record<string, string> = {
  Rust: 'Zero-copy systems tooling, memory-safe CLIs, and cryptographic primitives.',
  Kotlin: 'Production Android apps, coroutines, NDK bridges, and multi-process architectures.',
  TypeScript: 'Strict end-to-end typing across React web dashboards and Node.js services.',
  JavaScript: 'Modern ES modules, browser APIs, edge workers, and lightweight runtime bridges.',
  Go: 'Concurrent network services, lightweight daemons, and high-throughput API relays.',
  Python: 'Automation scripts, security tooling, and rapid systems prototyping.',
  SQL: 'Relational schema design, indexed queries, and conflict-free lock tables.',
  C: 'Low-level POSIX sockets, Termux native builds, and memory-constrained utilities.',
  'HTML / CSS': 'Semantic markup, responsive grid layouts, and crisp hardware-accelerated UI.',
  'Jetpack Compose': 'Declarative 120Hz Android interfaces with custom touch controls and canvases.',
  React: 'Modular component systems, accessible modals, and interactive web studios.',
  'Next.js': 'Server-rendered portals, edge middleware, and fast SEO-optimized web apps.',
  'Tailwind CSS': 'Design-token styling, dark/light theming, and mobile-first breakpoints.',
  Vite: 'Instant dev builds, optimized asset bundling, and lean single-page apps.',
  'Framer Motion': 'Spring physics transitions, shared-layout animations, and gesture interactions.',
  'Responsive UI': 'Fluid layouts tuned for mobile viewports, touch targets, and desktop screens.',
  'Node.js': 'Relay servers, multi-agent coordination bridges, and async stream tooling.',
  Express: 'Low-latency REST backends, webhook handlers, and CORS-hardened API gateways.',
  'REST APIs': 'Clean versioned endpoints, URL-driven SVG delivery, and resilient fallbacks.',
  PostgreSQL: 'Durable state storage, transactional file locks, and indexed relational records.',
  Redis: 'Sub-50ms edge caching, rate limiting, and ephemeral relay state.',
  libp2p: 'Peer-to-peer transport routing and decentralized node discovery.',
  eBPF: 'Kernel-level packet tracing and low-overhead Linux performance observation.',
  'Git & GitHub': 'Release automation, branching workflows, and open-source maintenance.',
  Docker: 'Reproducible multi-stage containers and isolated build environments.',
  'Linux Shell / Bash': 'POSIX shell scripting, process orchestration, and server automation.',
  'CI/CD Actions': 'Automated Android APK builds, type checks, and edge deployments.',
  Vercel: 'Global edge functions, instant preview deploys, and zero-config hosting.',
  Termux: 'On-device Android Linux compilation, native toolchains, and mobile dev workflows.',
  'Android Studio': 'Profiling, NDK debugging, Gradle tuning, and Play-ready APK packaging.',
};

export function getSkillLevel(percentage: number): string {
  if (percentage >= 92) return 'Expert';
  if (percentage >= 85) return 'Advanced';
  if (percentage >= 75) return 'Proficient';
  return 'Working Knowledge';
}

export function getSkillProficiency(skill: string): SkillProficiencyInfo {
  const percentage = SKILL_PERCENTAGES[skill] ?? 85;
  return {
    percentage,
    level: getSkillLevel(percentage),
    detail:
      SKILL_DETAILS[skill] ??
      'Production-tested across Sednium Technologies web, mobile, and infrastructure builds.',
  };
}
