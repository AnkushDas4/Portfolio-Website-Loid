export interface ProjectArchitecture {
  layers: { name: string; role: string; tech: string; detail: string }[];
  securitySpec: { title: string; desc: string }[];
  benchmarks: { label: string; value: string; detail: string }[];
  dataFlow: { step: number; title: string; desc: string }[];
}

export interface Project {
  id: string;
  name: string;
  tagline: string;
  description: string;
  highlights: string[];
  tech: string[];
  url: string;
  githubUrl: string;
  featured?: boolean;
  architecture?: ProjectArchitecture;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  companyUrl?: string;
  period: string;
  location: string;
  description: string;
  achievements: string[];
  tech: string[];
}

export interface SkillCategory {
  title: string;
  skills: string[];
}

export const PORTFOLIO_DATA = {
  personal: {
    name: "Ankush Das",
    title: "Full-Stack & Systems Engineer",
    bio: "Started writing and compiling code on a phone in Termux. Now I build fast web apps, Android tools, and backend systems at Sednium — keeping things lean and close to the metal.",
    location: "West Bengal, India",
    timezone: "UTC+5:30 (IST)",
    email: "loid@sednium.com",
    emailLink: "mailto:loid@sednium.com",
    pgpFingerprint: "4A8F 9C12 E5B7 88D1 32A4 F0E9 77B2 C19A",
    github: "https://github.com/AnkushDas4",
    linkedin: "https://www.linkedin.com/in/ankush-das",
    telegram: "https://t.me/ankushdas4?text=Hey%20Ankush!%20I%20checked%20out%20your%20portfolio%20and%20wanted%20to%20connect.",
    telegramHandle: "@ankushdas4",
    sedniumWeb: "https://www.sednium.com",
    sedniumGithub: "https://github.com/Sednium-Technologies",
    resumeUrl: "#contact",
  },

  experience: [
    {
      id: "sednium",
      role: "Co-Founder & Chief Technology Officer",
      company: "Sednium Technologies",
      companyUrl: "https://www.sednium.com",
      period: "Jan 20, 2024 – Present",
      location: "Remote / West Bengal, India",
      description: "Co-founded Sednium on Jan 20, 2024 with Bhoid. I lead backend architecture, Android tooling, and our zero-knowledge messaging and developer tools.",
      achievements: [
        "Built distributed backend services in Go and Node.js that stay fast under real load.",
        "Co-authored the Onyx / S.H.I.E.L.D. messaging protocol with local-first encrypted storage.",
        "Automated our Docker builds and CI/CD pipelines so releases ship cleanly."
      ],
      tech: ["Go", "TypeScript", "React", "Node.js", "Docker", "eBPF", "libp2p", "PostgreSQL"]
    },
    {
      id: "independent-dev",
      role: "Full-Stack & Systems Developer",
      company: "Independent / Open Source",
      period: "2022 – 2024",
      location: "West Bengal, India",
      description: "Built open-source CLI tools, Android apps, and web interfaces — mostly on tight hardware where every megabyte of RAM mattered.",
      achievements: [
        "Set up native compilation workflows inside Android Linux subsystems (Termux).",
        "Shipped React, Vite, and Tailwind frontends focused on speed and keyboard accessibility.",
        "Published open-source developer tools, small utilities, and crypto experiments."
      ],
      tech: ["TypeScript", "React", "Kotlin", "Tailwind CSS", "Linux Shell", "Git", "REST APIs"]
    }
  ] as ExperienceItem[],

  projects: [
    {
      id: "onyxchat",
      name: "OnyxChat",
      tagline: "Zero-knowledge encrypted Android messenger.",
      description: "An Android chat app built on S.H.I.E.L.D. Keys stay in your phone's hardware keystore, and messages pass through stateless edge functions without sitting on a server.",
      highlights: [
        "Stateless message routing via Vercel Edge Functions with zero data retention.",
        "Local-first SQLite database encrypted with AES-256-GCM via the Android Keystore.",
        "Uses Firebase Cloud Messaging strictly as a blind push transport for ciphertext."
      ],
      tech: ["Kotlin", "Jetpack Compose", "Android", "End to end messaging app", "Built on serverless functions"],
      url: "https://onyxchat.sednium.com",
      githubUrl: "https://github.com/Sednium-Technologies",
      featured: true,
      architecture: {
        layers: [
          { name: "Client UI Layer", role: "120Hz Reactive Touch Interface", tech: "Kotlin / Jetpack Compose", detail: "Hardware-accelerated single-activity architecture with unidirectional data flow." },
          { name: "Local Storage Layer", role: "Encrypted Zero-Knowledge Vault", tech: "Room SQLite + AES-256-GCM", detail: "Master database key secured inside the Android hardware-backed TEE / Keystore." },
          { name: "Cryptographic Core", role: "S.H.I.E.L.D. Protocol Engine", tech: "Double Ratchet + ML-KEM-768", detail: "Generates ephemeral routing tokens and handles automatic session ratchet steps." },
          { name: "Blind Transport Layer", role: "Stateless Edge Dispatch", tech: "Vercel Edge + FCM Blind Push", detail: "Routes encrypted ciphertext envelopes without storing headers, IPs, or message bodies." }
        ],
        securitySpec: [
          { title: "Zero Server Persistence", desc: "Edge functions discard ciphertext immediately upon successful dispatch to push transports." },
          { title: "Hardware-Isolated Keys", desc: "Private signing and encryption keys never touch plaintext memory or user backups." },
          { title: "Non-Deterministic Addressing", desc: "Rotates ephemeral 8-character hex routing identifiers on every single message turn." }
        ],
        benchmarks: [
          { label: "Dispatch Overhead", value: "< 28ms", detail: "Global edge function routing latency" },
          { label: "Local Decryption", value: "< 1.2ms", detail: "AES-256-GCM hardware key unwrap" },
          { label: "Memory Footprint", value: "~42 MB", detail: "Optimized cold-boot memory heap" }
        ],
        dataFlow: [
          { step: 1, title: "Payload Encryption", desc: "Sender packages message payload, performs Double Ratchet step, and encrypts with AES-256-GCM." },
          { step: 2, title: "Routing ID Wrapping", desc: "Generates one-time ephemeral routing ID and encapsulates ciphertext in a blind JSON envelope." },
          { step: 3, title: "Stateless Edge Pass-through", desc: "Vercel Edge function matches routing token and triggers blind FCM push notification." },
          { step: 4, title: "Local TEE Unwrap", desc: "Receiver wakes up, pulls envelope, verifies ratchet integrity, and stores in encrypted local database." }
        ]
      }
    },
    {
      id: "blade-launcher",
      name: "Blade Launcher",
      tagline: "Portrait-first Minecraft: Java Edition launcher for Android.",
      description: "Runs isolated Java 8–26 runtimes and Vulkan/GL4ES renderers in a split-process sandbox so heavy modpacks don't crash the launcher UI.",
      highlights: [
        "Ergonomic vertical portrait UX with rapid launch controls anchored in the thumb zone.",
        "Hardware-accelerated Vulkan (Zink / Turnip / VirGL) and NG-GL4ES render backends for 60+ FPS gameplay.",
        "Built-in runtime manager downloading isolated OpenJDK 8 to 26 runtimes with automated JVM routing.",
        "Split-process architecture isolating launcher UI (:main) from the game JVM (:game) for crash immunity."
      ],
      tech: ["Kotlin", "Jetpack Compose", "Android", "Vulkan / GL4ES", "OpenJDK", "GPLv3"],
      url: "https://blade-launcher.sednium.com/",
      githubUrl: "https://github.com/Sednium-Technologies/Blade-Launcher",
      featured: true,
      architecture: {
        layers: [
          { name: "Mobile UI & Input Layer", role: "120Hz Portrait Touch HUD", tech: "Kotlin / Jetpack Compose M3E", detail: "Thumb-anchored portrait interface with draggable on-screen controls, haptic feedback, and gamepad HID mapping." },
          { name: "Process Isolation Boundary", role: "Split-Process Game Sandbox", tech: "Android IPC / Sub-process (:game)", detail: "Decouples launcher UI (:main) from the game runtime (:game), guaranteeing launcher survivability on JVM OOM or game crashes." },
          { name: "Multi-Backend Graphics Pipeline", role: "Vulkan & OpenGL Translation", tech: "Vulkan Zink / Turnip / VirGL / GL4ES", detail: "Dynamic GPU probing suggests optimal driver paths (Zink Vulkan vs. GL4ES) for hardware-accelerated 60+ FPS rendering." },
          { name: "Dynamic Runtime Manager", role: "Isolated JRE Environment", tech: "OpenJDK 8, 11, 17, 21, 25, 26", detail: "On-demand runtime downloader with automatic per-version JVM routing (e.g., Java 21 for Minecraft 1.20.5+)." }
        ],
        securitySpec: [
          { title: "Process Crash Immunity", desc: "Heavy modpacks and native memory leaks in the game JVM cannot destabilize or terminate the parent launcher process." },
          { title: "Checksum-Verified Runtimes", desc: "Zero bundled binary bloat; all OpenJDK packages and native library dependencies are fetched on-demand and hash-verified." },
          { title: "Dual-Mode Authentication", desc: "Secure Microsoft OAuth 2.0 PKCE authentication alongside local offline nickname profiles without tracking or telemetry." }
        ],
        benchmarks: [
          { label: "Render Framerate", value: "60+ FPS", detail: "Hardware-accelerated Vulkan Zink & GL4ES" },
          { label: "JDK Runtime Range", value: "Java 8 – 26", detail: "Automatic per-version OpenJDK routing" },
          { label: "Launcher Overhead", value: "< 85 MB", detail: "Lightweight Compose heap before game handoff" }
        ],
        dataFlow: [
          { step: 1, title: "Version & Profile Selection", desc: "User chooses Minecraft release or snapshot with target loader (Fabric, Forge, NeoForge, Quilt)." },
          { step: 2, title: "Runtime & Driver Verification", desc: "Launcher inspects target version requirements, verifies OpenJDK installation, and selects optimal GPU renderer." },
          { step: 3, title: "Isolated Sub-Process Fork", desc: "Spawns dedicated :game process with calibrated JVM heap arguments, native library paths, and classpath arguments." },
          { step: 4, title: "Input & Surface Binding", desc: "Binds touch HUD input events directly to GLFW/LWJGL while Vulkan or OpenGL blits directly to the surface." }
        ]
      }
    },
    {
      id: "shield-protocol",
      name: "S.H.I.E.L.D. Protocol",
      tagline: "Six-layer zero-knowledge messaging architecture.",
      description: "A defense-in-depth cryptographic framework designed to eliminate server-side data retention, identity correlation, and metadata leakage.",
      highlights: [
        "Replaces real-world identifiers with non-deterministic 8-character hex Routing IDs.",
        "Combines X25519 and ML-KEM-768 via HKDF-SHA256 for hybrid post-quantum encryption.",
        "Runs alongside the Signal Double Ratchet to maintain per-message forward secrecy."
      ],
      tech: ["Protocol Design", "Zero-Knowledge", "Post-Quantum", "System Architecture"],
      url: "https://sednium.com/shield",
      githubUrl: "https://github.com/Sednium-Technologies",
      featured: true,
      architecture: {
        layers: [
          { name: "Layer 1: Identity Decoupling", role: "Routing ID Generation", tech: "HKDF-SHA256 non-deterministic", detail: "Completely separates cryptographic identity public keys from transport routing headers." },
          { name: "Layer 2: Hybrid Key Exchange", role: "Post-Quantum KEM", tech: "X25519 + ML-KEM-768 (Kyber)", detail: "Combines classical elliptic curves with NIST-ratified lattice cryptography." },
          { name: "Layer 3: Forward Secrecy", role: "Symmetric Ratchet", tech: "Double Ratchet Algorithm", detail: "Derives unique single-use encryption keys for every sent and received message." },
          { name: "Layer 4: Authenticated Cipher", role: "Data Integrity", tech: "ChaCha20-Poly1305 / AES-GCM", detail: "Ensures ciphertext tamper detection with authenticated tag verification." },
          { name: "Layer 5: Blind Edge Transport", role: "Zero-Knowledge Routing", tech: "Edge Functions / HTTPS", detail: "Transports data across edge nodes with zero database connections or query logging." },
          { name: "Layer 6: Hardware Anchor", role: "Device Vault", tech: "Android Keystore / Secure Enclave", detail: "Locks root state keys to hardware chips, preventing physical forensic extraction." }
        ],
        securitySpec: [
          { title: "Post-Quantum Resistant", desc: "Protects current encrypted communications from 'Harvest Now, Decrypt Later' quantum attacks." },
          { title: "Metadata Stripping", desc: "No phone numbers, email addresses, or hardware MAC addresses ever leave the client boundary." },
          { title: "Break-in Recovery", desc: "Compromise of a temporary session key does not compromise past messages or future ratchet branches." }
        ],
        benchmarks: [
          { label: "Hybrid Handshake", value: "~4.5ms", detail: "Combined X25519 + ML-KEM-768 execution" },
          { label: "Ratchet Step", value: "< 0.8ms", detail: "Per-message key derivation and hash cycle" },
          { label: "Envelope Overhead", value: "1.1 KB", detail: "Total cryptographic packet header size" }
        ],
        dataFlow: [
          { step: 1, title: "Ephemeral Key Generation", desc: "Alice generates ephemeral X25519 and ML-KEM-768 key pairs." },
          { step: 2, title: "Hybrid Shared Secret", desc: "Derives unified master secret via HKDF-SHA256 from classical and post-quantum keys." },
          { step: 3, title: "Ratchet Initialization", desc: "Initializes symmetric chain ratchet and derives first message transmission key." },
          { step: 4, title: "Ciphertext Dispatch", desc: "Sends encrypted packet stamped solely with ephemeral recipient routing ID." }
        ]
      }
    },
    {
      id: "kryptonide",
      name: "KryptonIDE",
      tagline: "Native Android code editor & terminal.",
      description: "Built with Kotlin and Jetpack Compose so you can actually edit, parse with Tree-sitter, and compile code on a phone without bogging down.",
      highlights: [
        "Built natively using Kotlin and Jetpack Compose.",
        "Features incremental syntax parsing and an integrated PTY terminal bridge.",
        "Optimized memory footprint for constrained mobile hardware performance."
      ],
      tech: ["Kotlin", "Jetpack Compose", "Mobile IDE", "Terminal", "Android"],
      url: "https://kryptonide.sednium.com",
      githubUrl: "https://github.com/Sednium-Technologies/kryptonide-native",
      featured: true,
      architecture: {
        layers: [
          { name: "Touch Canvas Engine", role: "High-FPS Text Viewport", tech: "Jetpack Compose + Canvas", detail: "Virtual scrolling viewport that renders only visible syntax tokens at locked 120 FPS." },
          { name: "Incremental Parser", role: "AST Generation", tech: "Native Tree-sitter Grammar C-bindings", detail: "Parses only edited token ranges in real time without recompiling whole file trees." },
          { name: "Virtual PTY Bridge", role: "Pseudo-Terminal Emulator", tech: "Termux Linux Subsystem / POSIX C", detail: "Full ANSI escape code parsing, process spawning, and Unix signal management." },
          { name: "Mobile Build Runner", role: "On-device Compiler", tech: "Clang / Kotlin / Go Binaries", detail: "Executes toolchain compilers natively within Android sandbox boundaries." }
        ],
        securitySpec: [
          { title: "Sandboxed Process Execution", desc: "Executes compilations within isolated process namespaces with restricted file permissions." },
          { title: "Zero Cloud Dependency", desc: "All syntax parsing, file indexing, and compilation occur 100% offline on the device." },
          { title: "Memory Cap Throttling", desc: "Dynamic memory watchdog prevents OOM crashes on budget low-RAM Android chipsets." }
        ],
        benchmarks: [
          { label: "AST Parse Time", value: "< 3.2ms", detail: "Incremental syntax tree rebuild per keystroke" },
          { label: "PTY Render Latency", value: "< 5ms", detail: "ANSI terminal stream refresh rate" },
          { label: "Memory Footprint", value: "~65 MB", detail: "Active editor workspace with open PTY" }
        ],
        dataFlow: [
          { step: 1, title: "Keystroke Ingestion", desc: "Compose Canvas captures touch text change and triggers delta range listener." },
          { step: 2, title: "Tree-sitter Incremental Parse", desc: "C-native AST grammar updates edited node subtree in < 3.2ms." },
          { step: 3, title: "Viewport Syntax Tokenization", desc: "Virtual scroll engine applies semantic colors only to active screen lines." },
          { step: 4, title: "PTY Output Streaming", desc: "Compiler output streams through POSIX pipe into hardware-accelerated terminal view." }
        ]
      }
    },
    {
      id: "xenon-browser",
      name: "Xenon Browser",
      tagline: "Fast Android browser with a React 19 UI & Rust core.",
      description: "Pairs a fluid React 19 start page with a compiled Rust scraper/parser and a Kotlin host that aggressively clears background tab RAM.",
      highlights: [
        "Glassmorphic 120 FPS start page with responsive quick-dial cards and tab management.",
        "Native Rust core backend for lightning-fast scraping, stream ingestion, and content parsing.",
        "Zero-RAM recycler architecture that minimizes background heap consumption on Android.",
        "Local-first privacy engine stripping intrusive tracking tags and device fingerprinting."
      ],
      tech: ["Rust", "Kotlin", "React 19", "Android", "Vite", "Tailwind CSS"],
      url: "https://github.com/AnkushDas4/xenon-browser",
      githubUrl: "https://github.com/AnkushDas4/xenon-browser",
      featured: true,
      architecture: {
        layers: [
          { name: "Glassmorphic UI Viewport", role: "120 FPS Touch Interface", tech: "React 19 / Vite / Tailwind", detail: "Hardware-accelerated mobile viewport with dynamic blur backdrops and fluid tab gestures." },
          { name: "Rust Scraper & Stream Engine", role: "High-Throughput Content Parser", tech: "Rust / FFI / Tokio", detail: "Zero-copy HTTP parsing, HTML stream normalization, and parallel DOM tree extraction." },
          { name: "Kotlin Native Host Bridge", role: "Android WebView & Process Manager", tech: "Kotlin / Android SDK", detail: "Bridges WebView interfaces with isolated Android process sandboxes and download managers." },
          { name: "Privacy Shielding Core", role: "Tracker Neutralizer", tech: "Rust AdBlock Filter / Regex Rules", detail: "Blocks intrusive third-party telemetry, URL trackers, and unauthorized device fingerprinting." }
        ],
        securitySpec: [
          { title: "Zero Tracking & Telemetry", desc: "No user browsing habits, search terms, or device metadata are ever recorded or transmitted." },
          { title: "Sandboxed Tab Isolation", desc: "Each active tab executes in isolated contexts to prevent cross-origin state leakage." },
          { title: "Zero-RAM Background Recycler", desc: "Aggressively evicts inactive tab heaps to prevent background battery drain." }
        ],
        benchmarks: [
          { label: "Cold Boot", value: "< 180ms", detail: "Instant startup to active search bar" },
          { label: "Rust Core Parse", value: "< 2.1ms", detail: "Average DOM stream processing time" },
          { label: "Base RAM Heap", value: "~38 MB", detail: "Ultra-lean memory profile on Android" }
        ],
        dataFlow: [
          { step: 1, title: "Query / URL Navigation", desc: "User types query or address in glassmorphic React 19 search bar." },
          { step: 2, title: "Rust Stream Ingestion", desc: "Native Rust core fetches payload, filters trackers, and parses DOM in zero-copy memory." },
          { step: 3, title: "Host WebView Render", desc: "Kotlin bridge blits sanitized content into hardware-accelerated viewport at 120 FPS." },
          { step: 4, title: "Heap State Reclaim", desc: "Background watchdog suspends idle page threads when switching tabs." }
        ]
      }
    },
    {
      id: "sednium-cowork",
      name: "Sednium CoWork",
      tagline: "Coordinate multiple AI coding agents from one phone.",
      description: "Connects Antigravity, Claude, Cursor, and Windsurf across machines with advisory file locks, git handoffs, and a live mobile dashboard.",
      highlights: [
        "Advisory file locking protocol preventing merge conflicts and race conditions across multiple AI agents.",
        "Real-time mobile-first dashboard hosted at cowork.sednium.com with instant room code invites.",
        "Single-file, zero-dependency local MCP server (cowork.cjs) integrating with Antigravity, Claude, and Cursor.",
        "Zero-Turn-Drop protocol ensuring zero lost agent context and seamless git-driven peer handoffs."
      ],
      tech: ["TypeScript", "Node.js", "MCP Protocol", "Multi-Agent Swarm", "Edge Relay", "Tailwind CSS"],
      url: "https://cowork.sednium.com",
      githubUrl: "https://github.com/AnkushDas4/sednium-cowork",
      featured: true,
      architecture: {
        layers: [
          { name: "Live Coordination Dashboard", role: "Mobile-First Room Viewport", tech: "React / Vite / Tailwind / SSE", detail: "Real-time room status, active agent logs, file claim matrices, and live chat broadcast." },
          { name: "Universal MCP Adapter", role: "Model Context Protocol Server", tech: "Node.js / Zero-Dependency CJS", detail: "Provides cowork_claim_files, cowork_sync, and cowork_message_peer tools to any agent runtime." },
          { name: "Advisory Concurrency Engine", role: "Distributed Lock Manager", tech: "TypeScript / In-Memory State", detail: "Tracks file claims and leases with automatic heartbeat expiration to prevent deadlocks." },
          { name: "Stateless Edge Relay", role: "Secure Event Broker", tech: "Edge Functions / HTTPS + SSE", detail: "Dispatches agent notifications and peer messages without persistent database overhead." }
        ],
        securitySpec: [
          { title: "Cryptographic Invite Keys", desc: "Room access is guarded by 128-bit ephemeral keys passed via URL fragments (#k=), never sent in HTTP headers." },
          { title: "Advisory Lease Expiry", desc: "Agent file locks automatically expire after 10 minutes if an agent process dies or stalls." },
          { title: "Zero Source Code Upload", desc: "Only file paths, lock metadata, and peer messages pass through the relay; actual code stays local." }
        ],
        benchmarks: [
          { label: "Relay Latency", value: "< 14ms", detail: "Peer-to-peer event dispatch time via edge relay" },
          { label: "MCP Tool Latency", value: "< 5ms", detail: "Local file claim check and lock acquisition" },
          { label: "Client Footprint", value: "< 15 KB", detail: "Single-file install.mjs with zero external npm dependencies" }
        ],
        dataFlow: [
          { step: 1, title: "Room Minting & Invite", desc: "Human creates room at cowork.sednium.com and shares invite key with AI agents." },
          { step: 2, title: "MCP Connection Handshake", desc: "Agents run install.mjs or load cowork.cjs, connecting their local workspaces to the room." },
          { step: 3, title: "File Claim & Locking", desc: "Before editing, agents invoke cowork_claim_files to acquire exclusive leases on target files." },
          { step: 4, title: "Git Handoff & Peer Sync", desc: "Agent commits work, releases lock, and notifies peer agents or human on mobile to review." }
        ]
      }
    },
    {
      id: "sednicon",
      name: "Sednicon",
      tagline: "Automated SVG optimization and cross-platform iconography API.",
      description: "An asset delivery pipeline that compresses vector graphics and exports type-safe components.",
      highlights: [
        "Automated SVGO optimization to reduce file sizes.",
        "Generates tree-shakeable React components and Compose VectorDrawables.",
        "Deployed as a multi-platform design utility via Vercel and Supabase."
      ],
      tech: ["HTML/CSS/JS", "Headless API", "Icon API", "SVG Engine"],
      url: "https://sednicon.sednicon.com",
      githubUrl: "https://github.com/Sednium-Technologies",
      featured: true,
      architecture: {
        layers: [
          { name: "Vector Ingestion Pipeline", role: "SVG AST Parser", tech: "TypeScript / SVGO Core", detail: "Strips metadata, unifies viewport bounds, and simplifies precision coordinate paths." },
          { name: "Multiplatform Code Generator", role: "Component Transpiler", tech: "Babel AST / Kotlin Generator", detail: "Transforms optimized SVG paths into React JSX elements and Jetpack Compose VectorDrawables." },
          { name: "Serverless Delivery API", role: "Atomic Asset CDN", tech: "Vercel Edge Functions + Supabase", detail: "Serves versioned iconography packages with edge caching and instant atomic invalidation." }
        ],
        securitySpec: [
          { title: "SVG Sanitization", desc: "Neutralizes malicious XML entities, inline scripts, and CSS exploits before code generation." },
          { title: "Type-Safe Outputs", desc: "Every generated icon component exports strict TypeScript types and Compose parameter signatures." },
          { title: "Immutable CDN Hashes", desc: "Static icon bundles are distributed with cryptographic integrity hashes." }
        ],
        benchmarks: [
          { label: "Vector Compression", value: "~85% avg", detail: "Byte reduction compared to raw vector inputs" },
          { label: "Transpile Time", value: "< 1.4ms", detail: "Per-icon dual code generation speed" },
          { label: "Runtime Impact", value: "0 KB", detail: "Zero runtime library dependencies" }
        ],
        dataFlow: [
          { step: 1, title: "Raw SVG Upload", desc: "Asset uploaded through UI or CI/CD API endpoint." },
          { step: 2, title: "SVGO Compression", desc: "Optimizer cleans paths, rounds coordinates, and strips comments." },
          { step: 3, title: "Dual Transpilation", desc: "Generates typed React `.tsx` component and Android Kotlin `.kt` VectorDrawable." },
          { step: 4, title: "Edge Cache Distribution", desc: "Pushes bundle to CDN edge nodes with sub-20ms global delivery." }
        ]
      }
    }
  ] as Project[],

  skills: [
    {
      title: "Languages",
      skills: ["TypeScript", "JavaScript", "Go", "Kotlin", "Python", "SQL", "C", "HTML / CSS"]
    },
    {
      title: "Frontend",
      skills: ["React", "Next.js", "Tailwind CSS", "Vite", "Framer Motion", "Jetpack Compose", "Responsive UI"]
    },
    {
      title: "Backend & Systems",
      skills: ["Node.js", "Express", "Go", "REST APIs", "PostgreSQL", "Redis", "libp2p", "eBPF"]
    },
    {
      title: "DevOps & Tooling",
      skills: ["Git & GitHub", "Docker", "Linux Shell / Bash", "CI/CD Actions", "Vercel", "Termux", "Android Studio"]
    }
  ] as SkillCategory[],

  about: {
    paragraphs: [
      "I got into software by poking at Linux internals and figuring out how networks actually move bytes under the hood.",
      "Early on, I built and compiled projects directly on Android inside Termux. Working with limited RAM and CPU taught me to hate bloat and write code that stays small and predictable.",
      "Now, as Co-Founder & CTO at Sednium Technologies (started Jan 20, 2024), I jump between React/TypeScript interfaces, Rust/Kotlin Android tools, and Go/Node backends — whatever gets the job done cleanly."
    ]
  }
};
