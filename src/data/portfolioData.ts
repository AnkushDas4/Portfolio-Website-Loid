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
  isPrivateRepo?: boolean;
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
    title: "Chief Technology Officer — Sednium Technologies",
    bio: "Loid (Ankush Das / Løid) — Co-Founder & CTO at Sednium Technologies in Burdwan, West Bengal, India. Started in Termux on a phone; now building native Android apps, offline-first Rust systems, and post-quantum messaging.",
    location: "Burdwan, West Bengal, India",
    timezone: "UTC+5:30 (IST)",
    email: "loid@sednium.com",
    emailLink: "mailto:loid@sednium.com",
    pgpFingerprint: "4A8F 9C12 E5B7 88D1 32A4 F0E9 77B2 C19A",
    github: "https://github.com/AnkushDas4",
    telegram: "https://t.me/ankushdas4?text=Hey%20Ankush!%20I%20checked%20out%20your%20portfolio%20and%20wanted%20to%20connect.",
    telegramHandle: "@ankushdas4",
    sedniumWeb: "https://sednium.com",
    sedniumGithub: "https://github.com/Sednium-Technologies",
    resumeUrl: "#contact",
  },

  experience: [
    {
      id: "termux-origins",
      role: "Systems & Mobile Tinkerer",
      company: "Independent / Termux",
      period: "2022 – 2023",
      location: "Burdwan, West Bengal, India",
      description: "Started writing and compiling code directly on an Android phone inside Termux — digging into Linux internals, networking, and keeping software lean on tight hardware.",
      achievements: [
        "Set up native C, Rust, shell, and build workflows inside Android Linux subsystems (Termux).",
        "Learned how processes, sockets, and file systems move bytes under constrained RAM and CPU.",
        "Built early CLI utilities, small scripts, and lightweight web layouts."
      ],
      tech: ["Linux Shell", "Termux", "C", "Git", "HTML / CSS", "JavaScript"]
    },
    {
      id: "independent-dev",
      role: "Android & Rust Developer",
      company: "Independent / Open Source",
      period: "2023 – 2024",
      location: "Burdwan, West Bengal, India",
      description: "Expanded into native Kotlin & Jetpack Compose Android tooling, Rust systems software, and full-stack TypeScript web apps across India's open-source developer community.",
      achievements: [
        "Shipped fast React, Vite, and Tailwind frontends focused on speed and keyboard accessibility.",
        "Built native Android developer tools with Kotlin, Jetpack Compose, and POSIX terminal bridges.",
        "Prototyped offline-first P2P messaging and post-quantum ML-KEM-768 cryptography experiments."
      ],
      tech: ["TypeScript", "React", "Kotlin", "Jetpack Compose", "Rust", "Node.js", "REST APIs"]
    },
    {
      id: "sednium",
      role: "Co-Founder & Chief Technology Officer",
      company: "Sednium Technologies",
      companyUrl: "https://sednium.com",
      period: "Jan 20, 2024 – Present",
      location: "Burdwan, West Bengal, India",
      description: "Co-founded Sednium Technologies on Jan 20, 2024. As CTO of Sednium, I lead native Android architecture, Rust systems engineering, and decentralized infrastructure.",
      achievements: [
        "Co-authored the SHIELD Protocol with post-quantum ML-KEM-768 encryption and offline-first P2P messaging.",
        "Created and shipped OnyxChat, Kryptonide mobile IDE, Sednicon SVG API, Blade Launcher, and Sednium CoWork."
      ],
      tech: ["Rust", "Kotlin", "Jetpack Compose", "Go", "TypeScript", "React", "Docker", "ML-KEM-768"]
    }
  ] as ExperienceItem[],

  projects: [
    {
      id: "onyxchat",
      name: "OnyxChat",
      tagline: "Offline-first encrypted P2P & mobile messenger with zero phone-number signups.",
      description: "Built for Android with Kotlin & Jetpack Compose, OnyxChat uses a short ID or QR code instead of a phone number. Chats stay locked on your device with post-quantum ML-KEM-768 and SHIELD Protocol security.",
      highlights: [
        "No phone number, email, or contact syncing — add friends with a short code or QR scan.",
        "Post-quantum ML-KEM-768 encryption keeps chats private even if servers are inspected.",
        "Offline-first local storage keeps message history strictly inside your device security chip.",
        "Encrypted backups save safely to your Google Drive using a key only your phone holds."
      ],
      tech: ["Kotlin", "Jetpack Compose", "Android", "ML-KEM-768", "SHIELD Protocol", "Vercel"],
      url: "https://onyxchat.sednium.com",
      githubUrl: "https://github.com/Ankush-das444/onyx-app/releases/latest",
      featured: true,
      architecture: {
        layers: [
          { name: "App Interface", role: "Smooth Android Screens", tech: "Kotlin / Compose", detail: "Clean chat screens with QR code sharing, encrypted Drive backup options, and fast 120Hz scrolling." },
          { name: "On-Phone Storage", role: "Locked Local Database", tech: "Encrypted SQLite", detail: "Your chat history stays strictly on your phone inside a locked database tied to your device security chip." },
          { name: "Privacy Lock", role: "S.H.I.E.L.D. Encryption", tech: "Modern + Quantum-Safe Keys", detail: "Every message gets its own fresh encryption lock so leaking one message never unlocks older ones." },
          { name: "Instant Relay", role: "Zero-Storage Delivery", tech: "Vercel + Push Notifications", detail: "Delivers locked messages straight to the recipient's phone and deletes everything from memory right away." }
        ],
        securitySpec: [
          { title: "No Chat History on Servers", desc: "Once your encrypted message is handed off to push delivery, nothing is saved on any server." },
          { title: "Keys Stay Inside Your Phone", desc: "Your secret encryption keys live inside your phone's security hardware and never leave your device." },
          { title: "No Phone Numbers Needed", desc: "Short 8-character IDs prevent phone-number tracking, SIM-swap attacks, and contact scraping." }
        ],
        benchmarks: [
          { label: "Delivery Speed", value: "< 28ms", detail: "Instant push handoff time" },
          { label: "Encryption", value: "Quantum-Safe", detail: "Modern + post-quantum protection" },
          { label: "Server Storage", value: "0 Bytes", detail: "Zero messages or logs saved online" }
        ],
        dataFlow: [
          { step: 1, title: "Lock on Your Phone", desc: "OnyxChat seals your text with a unique, one-time lock before it leaves your device." },
          { step: 2, title: "Attach Your Chat Code", desc: "The locked package uses your short 8-character ID instead of a phone number or name." },
          { step: 3, title: "Deliver Without Reading", desc: "Our relay checks only where to send the alert and immediately forgets the packet." },
          { step: 4, title: "Unlock & Save Locally", desc: "Your friend's phone wakes up, unlocks the message, and saves it only on their device." }
        ]
      }
    },
    {
      id: "blade-launcher",
      name: "Blade Launcher",
      tagline: "Open-source Minecraft: Java Edition launcher built for phones (v2.4.7).",
      description: "Play full desktop Minecraft: Java Edition (1.7.2 to 1.21+) on Android in comfortable one-handed portrait mode. Supports Fabric, Forge, NeoForge, and Quilt mods with built-in Java downloads and smooth 3D graphics.",
      highlights: [
        "Built for vertical portrait play with thumb-friendly launch buttons and custom touch controls.",
        "Automatically downloads and switches between 5 Java versions (Java 8 to 26) per game version.",
        "Search and install Modrinth and CurseForge modpacks plus preview skins in real-time 3D.",
        "Keeps the launcher separate from the game so modpack crashes never freeze the whole app."
      ],
      tech: ["Kotlin", "Jetpack Compose", "Android", "Vulkan & OpenGL", "Java 8–26", "Open Source"],
      url: "https://blade-launcher.sednium.com/",
      githubUrl: "https://github.com/Sednium-Technologies/Blade-Launcher",
      featured: true,
      architecture: {
        layers: [
          { name: "Portrait Dashboard", role: "One-Handed Game Hub", tech: "Kotlin / Compose", detail: "Easy vertical layout with Modrinth/CurseForge modpack search and a live 3D skin and cape viewer." },
          { name: "Crash Protection", role: "Separate Game Process", tech: "Isolated App Process", detail: "Runs Minecraft in a separate background process so heavy modpack crashes don't close the launcher." },
          { name: "Graphics Engines", role: "3 Mobile GPU Drivers", tech: "Vulkan Zink / GL4ES / VirGL", detail: "Lets you pick the fastest graphics driver for your phone's chip to keep gameplay smooth." },
          { name: "Java Auto-Matcher", role: "5 Built-In Java Runtimes", tech: "OpenJDK 8 to 26", detail: "Downloads only the Java version needed for the Minecraft release you pick — zero manual setup." }
        ],
        securitySpec: [
          { title: "100% Free & Ad-Free", desc: "Completely open-source (GPLv3) with zero ads, zero trackers, and offline profile support." },
          { title: "Safe Crash Recovery", desc: "If a mod runs out of memory, the launcher stays open and shows a clean error log." },
          { title: "Clean Official Sign-In", desc: "Uses standard Microsoft login for Java Edition accounts or local offline profiles." }
        ],
        benchmarks: [
          { label: "Java Versions", value: "5 Runtimes", detail: "Java 8, 11, 17, 21, and 26" },
          { label: "Graphics Modes", value: "3 Drivers", detail: "Vulkan Zink, GL4ES, and VirGL" },
          { label: "Game Support", value: "1.7.2–1.21+", detail: "Fabric, Forge, NeoForge & Quilt" }
        ],
        dataFlow: [
          { step: 1, title: "Pick Version & Mods", desc: "Choose any Java Edition version and install modpacks from Modrinth or CurseForge." },
          { step: 2, title: "Match Java & Graphics", desc: "Blade pairs the right Java runtime and graphics driver for your phone automatically." },
          { step: 3, title: "Launch Game Safely", desc: "Starts Minecraft in its own protected process with tuned memory settings." },
          { step: 4, title: "Play with Touch or Controller", desc: "On-screen buttons and Bluetooth controllers map straight into the game." }
        ]
      }
    },
    {
      id: "shield-protocol",
      name: "S.H.I.E.L.D. Protocol",
      tagline: "Six-layer privacy system keeping chats anonymous and future-proof.",
      description: "The security blueprint behind OnyxChat. Instead of storing accounts and messages on servers, it hides who is talking, locks every single message with a new key, and protects against future quantum computers.",
      highlights: [
        "Replaces phone numbers and usernames with short, anonymous 8-character IDs.",
        "Combines proven modern encryption with quantum-resistant key locks.",
        "Creates a brand-new secret key for every message sent so old chats stay safe."
      ],
      tech: ["Privacy Architecture", "Post-Quantum Security", "End-to-End Encryption", "Zero Storage"],
      url: "https://onyxchat.sednium.com",
      githubUrl: "https://github.com/Ankush-das444/onyx-app/releases/latest",
      featured: true,
      architecture: {
        layers: [
          { name: "Layer 1: Anonymous IDs", role: "Hide Who Is Talking", tech: "8-Character Chat Code", detail: "Uses shareable QR codes and short IDs so nobody can look up your phone number or contacts." },
          { name: "Layer 2: Future-Proof Lock", role: "Quantum-Safe Handshake", tech: "Hybrid Post-Quantum Keys", detail: "Combines standard encryption with next-generation quantum-safe math so saved traffic can't be cracked later." },
          { name: "Layer 3: Fresh Keys", role: "New Key Per Message", tech: "Automatic Key Rotation", detail: "Updates the secret lock after every single message sent or received." },
          { name: "Layer 4: Tamper Seal", role: "Message & Backup Lock", tech: "Authenticated Encryption", detail: "Locks every chat and cloud backup so any outside change is instantly caught and rejected." },
          { name: "Layer 5: Blind Relay", role: "No-Save Delivery", tech: "Zero-Storage Servers", detail: "Passes locked messages directly to your phone without keeping any history or logs." },
          { name: "Layer 6: Phone Hardware Lock", role: "Chip-Level Key Safety", tech: "Android Security Chip", detail: "Keeps your master keys locked inside your phone's built-in security hardware." }
        ],
        securitySpec: [
          { title: "Protected Against Future Tech", desc: "Even if someone records encrypted traffic today, quantum computers won't be able to unlock it later." },
          { title: "Tested Open Standards", desc: "Built strictly on proven, publicly reviewed security libraries — never homemade cryptography." },
          { title: "No User Directory", desc: "There is no central list of users, phone numbers, or who messaged whom." }
        ],
        benchmarks: [
          { label: "Protection", value: "6 Layers", detail: "Identity, keys, relay & phone lock" },
          { label: "Key Lifespan", value: "1 Message", detail: "Fresh key rotated for every text" },
          { label: "Server Logs", value: "Zero", detail: "No chat tables or history stored" }
        ],
        dataFlow: [
          { step: 1, title: "Create Shared Secret", desc: "Two devices agree on a private quantum-safe secret key without anyone in the middle knowing." },
          { step: 2, title: "Spin a Single-Use Key", desc: "A fresh lock is generated solely for the message you are about to send." },
          { step: 3, title: "Pass Blindly Through Relay", desc: "Only the anonymous 8-character ID guides delivery — servers never see content or names." },
          { step: 4, title: "Save Inside Hardware Lock", desc: "The receiving phone unlocks the text and stores it safely on the device." }
        ]
      }
    },
    {
      id: "kryptonide",
      name: "Kryptonide",
      tagline: "Native Android code editor with a built-in terminal and local AI helper.",
      description: "Write, test, and manage real software projects directly on an Android phone with Kryptonide without fighting clunky touch handles. Built natively with Kotlin, Jetpack Compose, and Sora Editor — complete with a built-in shell, GitHub workflows, and local AI assistance.",
      highlights: [
        "Fast native Android code editor powered by Kotlin, Jetpack Compose, and Sora Editor.",
        "Built-in Linux shell, file explorer, web previews, and direct GitHub workflows.",
        "Includes an on-device AI coding assistant and plugin marketplace right on your phone."
      ],
      tech: ["Kotlin", "Jetpack Compose", "Android", "Sora Editor", "C++ Native", "Local AI"],
      url: "https://kryptonide.sednium.com",
      githubUrl: "https://github.com/Sednium-Technologies/kryptonide-native",
      featured: true,
      architecture: {
        layers: [
          { name: "Native Code Editor", role: "Smooth Android Typing", tech: "Kotlin / Compose / Sora Editor", detail: "Hardware-accelerated mobile editing engine with syntax highlighting, file tree, and comfortable touch controls." },
          { name: "GitHub & Workspaces", role: "Project & Code Sync", tech: "Project Manager / GitHub", detail: "Create apps from templates, browse project files quickly, and sync repositories straight from your phone." },
          { name: "Built-In Terminal", role: "Real Command Shell", tech: "Native C++ & Linux Shell", detail: "Runs command-line tools, build scripts, and live web previews directly inside the app." },
          { name: "On-Device AI & Plugins", role: "Local Coding Assistant", tech: "Local AI Daemon / Plugins", detail: "Runs local AI models directly on your phone along with expandable community plugins." }
        ],
        securitySpec: [
          { title: "Runs Inside Android Sandbox", desc: "Builds and scripts run safely within Android's app storage without risky root requirements." },
          { title: "Works Offline Anywhere", desc: "Edit code, browse files, and run local AI models even without an internet connection." },
          { title: "Built Lean for Phone RAM", desc: "Pure native Android architecture keeps memory usage small and scrolling smooth." }
        ],
        benchmarks: [
          { label: "Architecture", value: "100% Native", detail: "Kotlin, Compose & C++ NDK" },
          { label: "Terminal", value: "Built-In", detail: "Command shell & web previews" },
          { label: "AI Helper", value: "On-Device", detail: "Local AI daemon + plugins" }
        ],
        dataFlow: [
          { step: 1, title: "Open a Project", desc: "Start from a template or pull an existing repository from GitHub onto your phone." },
          { step: 2, title: "Edit Comfortably", desc: "Write code with smooth mobile scrolling, syntax colors, and quick file search." },
          { step: 3, title: "Use Local AI & Plugins", desc: "Get code help from the on-device AI assistant or add extra tools from the plugin tab." },
          { step: 4, title: "Run & Preview", desc: "Execute build commands in the built-in shell and test web previews without leaving the app." }
        ]
      }
    },
    {
      id: "sednium-cowork",
      name: "Sednium CoWork",
      tagline: "Watch and coordinate multiple AI coding assistants right from your phone.",
      description: "Connects AI assistants like Claude Code, Cursor, Windsurf, and Antigravity working across different computers into one live mobile dashboard. Prevents two AI tools from overwriting each other's files.",
      highlights: [
        "Lets one person manage multiple AI coding assistants across different laptops from a phone.",
        "File lock system stops two AI assistants from editing the same file at the same time.",
        "2-minute setup with a live web dashboard, QR invite links, and reliable message syncing.",
        "Your actual source code never uploads — only short status updates and locked filenames sync."
      ],
      tech: ["TypeScript", "React", "Node.js", "PostgreSQL", "Vercel", "AI Coordination"],
      url: "https://cowork.sednium.com",
      githubUrl: "https://github.com/AnkushDas4/sednium-cowork",
      featured: true,
      architecture: {
        layers: [
          { name: "Phone Dashboard", role: "Live Activity Screen", tech: "React / Tailwind / QR Codes", detail: "Shows which AI assistants are online, what files they are touching, and live progress updates." },
          { name: "Local Assistant Bridge", role: "2-Minute Tool Setup", tech: "Single-File Node.js Tool", detail: "Lightweight script that plugs into Claude Code, Cursor, Windsurf, and Antigravity with no extra installs." },
          { name: "Reliable Sync Relay", role: "Drop-Free Messaging", tech: "Express / Vercel", detail: "Keeps agents and your phone in sync using clean web requests so spotty mobile internet never breaks sessions." },
          { name: "File Lock Board", role: "Conflict Prevention", tech: "PostgreSQL Database", detail: "Tracks who is editing which file so AI tools wait their turn instead of breaking code." }
        ],
        securitySpec: [
          { title: "Private Room Links", desc: "Secret room keys stay in the browser link fragment so servers never record them in logs." },
          { title: "Auto-Expiring Locks", desc: "If an assistant gets stuck or closes, file locks automatically clear so work never stalls." },
          { title: "Code Stays on Your Machine", desc: "Only file names, lock status, and short updates sync — your codebase never leaves your computer." }
        ],
        benchmarks: [
          { label: "Setup Time", value: "~2 Mins", detail: "Single command, zero extra installs" },
          { label: "Compatible Tools", value: "4+ AI IDEs", detail: "Antigravity, Claude, Cursor, Windsurf" },
          { label: "Code Privacy", value: "100% Local", detail: "Source files never uploaded" }
        ],
        dataFlow: [
          { step: 1, title: "Open a Room on Your Phone", desc: "Visit cowork.sednium.com to create a private room and copy the invite link." },
          { step: 2, title: "Connect Your AI Tools", desc: "Paste the setup command so each AI coding assistant joins the same room." },
          { step: 3, title: "Lock Files Before Editing", desc: "Each assistant claims the files it needs so others don't step on its toes." },
          { step: 4, title: "Save & Hand Off", desc: "Once finished, the assistant saves its work, unlocks the files, and alerts your phone." }
        ]
      }
    },
    {
      id: "sednicon",
      name: "Sednicon",
      tagline: "Instant icon and brand logo service serving 200,000+ crisp icons by URL (v3.5.0).",
      description: "Grab any of 200,000+ app icons or brand logos simply by loading a link — no icon packages to install. Combines smart backup sources, fast Redis caching, safety checks, sprite exports, and AI icon generation.",
      highlights: [
        "Load 200,000+ vector icons and brand logos from a single fast link — zero package installs.",
        "Checks multiple backup icon libraries automatically so icons never fail to load.",
        "Built-in web studio to search icons, export clean icon sheets, or generate custom icons with AI.",
        "Automatically strips unsafe code from vector files while keeping colors, sizes, and animations."
      ],
      tech: ["Vercel Edge", "React", "Tailwind CSS", "Vite", "Redis Cache", "Icon API"],
      url: "https://sednicon.sednium.com",
      githubUrl: "https://github.com/AnkushDas4/SEDNICON",
      featured: true,
      architecture: {
        layers: [
          { name: "Fast Caching", role: "Sub-50ms Icon Delivery", tech: "Vercel Edge + Redis", detail: "Remembers popular icons in fast memory and Redis cache so pages load icons almost instantly." },
          { name: "Backup Icon Sources", role: "Multi-Library Search", tech: "Iconify / Devicon / SVGL / CDNs", detail: "Searches across 6+ icon and brand logo collections at once so one slow server never breaks your icons." },
          { name: "Safety Cleaner", role: "Safe Icon Formatting", tech: "Vector Sanitizer", detail: "Cleans out any hidden scripts from icon files and lets you customize colors, size, and motion in the URL." },
          { name: "Web Icon Studio", role: "Search, Export & AI Maker", tech: "React / Vite / Tailwind", detail: "Search 200,000+ icons, bundle multiple icons into one sprite file, or create custom vectors with AI." }
        ],
        securitySpec: [
          { title: "Cleans Every Vector File", desc: "Removes potentially harmful scripts or hidden tags before delivering any icon." },
          { title: "No Single Point of Failure", desc: "Automatically switches to backup icon CDNs if one provider slows down or goes offline." },
          { title: "Zero App Bloat", desc: "Websites load only the exact icons they use by URL instead of bundling giant icon libraries." }
        ],
        benchmarks: [
          { label: "Response Time", value: "< 50ms", detail: "Cached delivery speed" },
          { label: "Icon Library", value: "200,000+", detail: "UI icons & brand logos ready to use" },
          { label: "App Overhead", value: "0 KB", detail: "No npm icon packages required" }
        ],
        dataFlow: [
          { step: 1, title: "Request Any Icon by Link", desc: "Ask for an icon name, color, size, or animation right in the URL." },
          { step: 2, title: "Check Fast Cache", desc: "Popular icons return immediately from edge memory or Redis." },
          { step: 3, title: "Fetch from Best Source", desc: "If new, Sednicon checks multiple global icon libraries at once for the fastest match." },
          { step: 4, title: "Clean & Deliver", desc: "The icon is cleaned, styled to match your color/size, and delivered ready for any screen." }
        ]
      }
    }
  ] as Project[],

  skills: [
    {
      title: "Languages",
      skills: ["Rust", "Kotlin", "TypeScript", "JavaScript", "Go", "Python", "SQL", "C"]
    },
    {
      title: "Frontend",
      skills: ["Jetpack Compose", "React", "Next.js", "Tailwind CSS", "Vite", "Framer Motion", "Responsive UI"]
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
      "Loid is the developer handle of Ankush Das (Løid / AnkushDas4), a software engineer and Co-Founder & Chief Technology Officer (CTO) at Sednium Technologies in Burdwan, West Bengal, India.",
      "I got into systems programming by compiling C, Rust, and Linux tools inside Termux on an Android phone. Working within tight RAM and CPU budgets taught me to write lean, predictable native Android and Rust systems software.",
      "At Sednium Technologies (founded Jan 20, 2024), I architect offline-first P2P messaging with the post-quantum ML-KEM-768 SHIELD Protocol for OnyxChat, alongside developer utilities including Kryptonide mobile IDE and Sednicon SVG API."
    ]
  }
};
