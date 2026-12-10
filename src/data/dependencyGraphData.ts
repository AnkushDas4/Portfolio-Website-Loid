export type GraphNodeKind = 'project' | 'tech';

export type GraphDomain = 'all' | 'web' | 'mobile' | 'systems';

export interface GraphNode {
  id: string;
  label: string;
  kind: GraphNodeKind;
  domain: Exclude<GraphDomain, 'all'>;
  subtitle: string;
  description: string;
  x: number;
  y: number;
  projectId?: string;
}

export interface GraphEdge {
  id: string;
  source: string;
  target: string;
  relation: string;
  isProjectLink?: boolean;
}

export const GRAPH_NODES: GraphNode[] = [
  // Row 1: Web, UI & Cloud Infrastructure Layer (8 nodes)
  {
    id: 'tech-svgo-cdn',
    label: 'Icon Libraries',
    kind: 'tech',
    domain: 'web',
    subtitle: '200K+ Icons & Logos',
    description: 'Searches across multiple public icon libraries at once so icons load fast and never break.',
    x: 100,
    y: 110,
  },
  {
    id: 'tech-redis-pg',
    label: 'Redis & Postgres',
    kind: 'tech',
    domain: 'web',
    subtitle: 'Fast Cache & Database',
    description: 'Stores popular icons in fast Redis memory and tracks shared file locks in PostgreSQL.',
    x: 230,
    y: 140,
  },
  {
    id: 'tech-node',
    label: 'Node.js & Express',
    kind: 'tech',
    domain: 'web',
    subtitle: 'Local Tool & Sync API',
    description: 'Runs the lightweight 2-minute assistant connector and handles reliable room updates.',
    x: 360,
    y: 95,
  },
  {
    id: 'tech-ts',
    label: 'TypeScript',
    kind: 'tech',
    domain: 'web',
    subtitle: 'Reliable Web Code',
    description: 'Keeps web dashboards and multi-agent coordination tools bug-free with strict type checks.',
    x: 490,
    y: 140,
  },
  {
    id: 'tech-react',
    label: 'React',
    kind: 'tech',
    domain: 'web',
    subtitle: 'Interactive Screens',
    description: 'Builds responsive dashboards and the interactive Sednicon icon catalog & sprite studio.',
    x: 620,
    y: 95,
  },
  {
    id: 'tech-tailwind',
    label: 'Tailwind CSS',
    kind: 'tech',
    domain: 'web',
    subtitle: 'Clean Visual Styling',
    description: 'Shapes crisp light and dark mode layouts across Sednium web dashboards and studios.',
    x: 750,
    y: 140,
  },
  {
    id: 'tech-vite',
    label: 'Vite',
    kind: 'tech',
    domain: 'web',
    subtitle: 'Fast App Bundler',
    description: 'Keeps web interfaces small, fast to open, and smooth on mobile browsers.',
    x: 880,
    y: 95,
  },
  {
    id: 'tech-vercel-edge',
    label: 'Vercel Cloud',
    kind: 'tech',
    domain: 'web',
    subtitle: 'Global Fast Delivery',
    description: 'Serves icons in milliseconds, syncs coding rooms, and delivers chat alerts without saving messages.',
    x: 1015,
    y: 135,
  },

  // Row 2: Sednium Projects (6 active projects evenly spaced across focal plane)
  {
    id: 'proj-sednicon',
    projectId: 'sednicon',
    label: 'Sednicon',
    kind: 'project',
    domain: 'web',
    subtitle: 'Instant Icon Service',
    description: 'Loads 200,000+ crisp icons and brand logos straight from a link — no extra libraries needed.',
    x: 120,
    y: 315,
  },
  {
    id: 'proj-cowork',
    projectId: 'sednium-cowork',
    label: 'Sednium CoWork',
    kind: 'project',
    domain: 'web',
    subtitle: 'AI Team Dashboard',
    description: 'Lets you watch and coordinate multiple AI coding assistants from your phone without file conflicts.',
    x: 296,
    y: 365,
  },
  {
    id: 'proj-kryptonide',
    projectId: 'kryptonide',
    label: 'Kryptonide',
    kind: 'project',
    domain: 'mobile',
    subtitle: 'Native Android IDE',
    description: 'Pure native Android code editor with Sora Editor, built-in shell, GitHub sync, and local AI.',
    x: 472,
    y: 305,
  },
  {
    id: 'proj-blade',
    projectId: 'blade-launcher',
    label: 'Blade Launcher',
    kind: 'project',
    domain: 'mobile',
    subtitle: 'Minecraft Java on Phone',
    description: 'One-handed Minecraft Java Edition launcher with 5 Java versions, smooth 3D graphics, and modpack search.',
    x: 648,
    y: 365,
  },
  {
    id: 'proj-onyxchat',
    projectId: 'onyxchat',
    label: 'OnyxChat',
    kind: 'project',
    domain: 'systems',
    subtitle: 'Private Messenger',
    description: 'Phone-number-free Android messenger where messages stay locked on your phone and never sit on servers.',
    x: 824,
    y: 305,
  },
  {
    id: 'proj-shield',
    projectId: 'shield-protocol',
    label: 'S.H.I.E.L.D.',
    kind: 'project',
    domain: 'systems',
    subtitle: '6-Layer Privacy Spec',
    description: 'The anonymous ID and quantum-safe encryption blueprint protecting OnyxChat.',
    x: 1000,
    y: 360,
  },

  // Row 3: Android, Native & Privacy Layer (7 evenly spaced nodes)
  {
    id: 'tech-mcp',
    label: 'AI Tool Bridge',
    kind: 'tech',
    domain: 'systems',
    subtitle: 'MCP Connectors',
    description: 'Standard bridge letting AI assistants check files, lock edits, and collaborate safely.',
    x: 125,
    y: 550,
  },
  {
    id: 'tech-ndk-sora',
    label: 'Sora, C++ & Local AI',
    kind: 'tech',
    domain: 'systems',
    subtitle: 'Native Editor & Shell',
    description: 'Fast native Sora code editor paired with C++ terminal tools and on-device AI assistance.',
    x: 270,
    y: 575,
  },
  {
    id: 'tech-android',
    label: 'Android Platform',
    kind: 'tech',
    domain: 'mobile',
    subtitle: 'OS & App Isolation',
    description: 'Connects native phone features, separates heavy game processes, and secures app storage.',
    x: 415,
    y: 540,
  },
  {
    id: 'tech-kotlin',
    label: 'Kotlin',
    kind: 'tech',
    domain: 'mobile',
    subtitle: 'Android App Language',
    description: 'Powers Blade Launcher, Kryptonide Native, and OnyxChat across Android devices.',
    x: 560,
    y: 575,
  },
  {
    id: 'tech-compose',
    label: 'Jetpack Compose',
    kind: 'tech',
    domain: 'mobile',
    subtitle: 'Smooth Android UI',
    description: 'Creates fluid 120Hz mobile screens and touch controls for Sednium Android apps.',
    x: 705,
    y: 540,
  },
  {
    id: 'tech-jvm-vulkan',
    label: 'Java & 3D Graphics',
    kind: 'tech',
    domain: 'systems',
    subtitle: 'Java 8–26 + Vulkan/GL',
    description: 'Automatic Java version switcher and hardware graphics drivers for desktop Minecraft on phones.',
    x: 850,
    y: 575,
  },
  {
    id: 'tech-pq-vault',
    label: 'Quantum-Safe Lock',
    kind: 'tech',
    domain: 'systems',
    subtitle: 'Device Chip + Fresh Keys',
    description: 'Combines future-proof encryption, fresh per-message locks, and your phone hardware chip.',
    x: 995,
    y: 540,
  },
];

export const GRAPH_EDGES: GraphEdge[] = [
  // Sednicon
  { id: 'e-sednicon-cdn', source: 'proj-sednicon', target: 'tech-svgo-cdn', relation: 'Searches 6+ backup icon libraries' },
  { id: 'e-sednicon-redis', source: 'proj-sednicon', target: 'tech-redis-pg', relation: 'Caches hot icons in Redis' },
  { id: 'e-sednicon-react', source: 'proj-sednicon', target: 'tech-react', relation: 'Runs the web icon studio' },
  { id: 'e-sednicon-tailwind', source: 'proj-sednicon', target: 'tech-tailwind', relation: 'Styles catalog & sprite builder' },
  { id: 'e-sednicon-vite', source: 'proj-sednicon', target: 'tech-vite', relation: 'Fast web app build' },
  { id: 'e-sednicon-edge', source: 'proj-sednicon', target: 'tech-vercel-edge', relation: 'Delivers icons under 50ms' },

  // Sednium CoWork
  { id: 'e-cowork-redis-pg', source: 'proj-cowork', target: 'tech-redis-pg', relation: 'Tracks locked files in Postgres' },
  { id: 'e-cowork-node', source: 'proj-cowork', target: 'tech-node', relation: 'Runs local connector & relay API' },
  { id: 'e-cowork-ts', source: 'proj-cowork', target: 'tech-ts', relation: 'Powers sync & locking logic' },
  { id: 'e-cowork-react', source: 'proj-cowork', target: 'tech-react', relation: 'Live phone room dashboard' },
  { id: 'e-cowork-tailwind', source: 'proj-cowork', target: 'tech-tailwind', relation: 'Mobile-friendly room design' },
  { id: 'e-cowork-vite', source: 'proj-cowork', target: 'tech-vite', relation: 'Fast dashboard loading' },
  { id: 'e-cowork-edge', source: 'proj-cowork', target: 'tech-vercel-edge', relation: 'Keeps phone & laptops synced' },
  { id: 'e-cowork-mcp', source: 'proj-cowork', target: 'tech-mcp', relation: 'Connects Claude, Cursor & more' },

  // Kryptonide (Native Android only)
  { id: 'e-krypton-ndk', source: 'proj-kryptonide', target: 'tech-ndk-sora', relation: 'Sora editor, shell & local AI' },
  { id: 'e-krypton-android', source: 'proj-kryptonide', target: 'tech-android', relation: 'Runs builds safely on phone' },
  { id: 'e-krypton-kotlin', source: 'proj-kryptonide', target: 'tech-kotlin', relation: 'Core native Android IDE' },
  { id: 'e-krypton-compose', source: 'proj-kryptonide', target: 'tech-compose', relation: 'Smooth native Android interface' },

  // Blade Launcher
  { id: 'e-blade-android', source: 'proj-blade', target: 'tech-android', relation: 'Keeps game separate from menu' },
  { id: 'e-blade-kotlin', source: 'proj-blade', target: 'tech-kotlin', relation: 'Core launcher & login engine' },
  { id: 'e-blade-compose', source: 'proj-blade', target: 'tech-compose', relation: 'One-handed portrait controls' },
  { id: 'e-blade-jvm', source: 'proj-blade', target: 'tech-jvm-vulkan', relation: 'Matches Java 8–26 & 3D drivers' },

  // OnyxChat
  { id: 'e-onyx-shield', source: 'proj-onyxchat', target: 'proj-shield', relation: 'Uses S.H.I.E.L.D. privacy blueprint', isProjectLink: true },
  { id: 'e-onyx-edge', source: 'proj-onyxchat', target: 'tech-vercel-edge', relation: 'Sends alerts without saving texts' },
  { id: 'e-onyx-mcp', source: 'proj-onyxchat', target: 'tech-mcp', relation: 'Built-in AI connector endpoint' },
  { id: 'e-onyx-android', source: 'proj-onyxchat', target: 'tech-android', relation: 'Push wakes & device chip lock' },
  { id: 'e-onyx-kotlin', source: 'proj-onyxchat', target: 'tech-kotlin', relation: 'Fast Android messaging client' },
  { id: 'e-onyx-compose', source: 'proj-onyxchat', target: 'tech-compose', relation: 'Smooth 120Hz chat screens' },
  { id: 'e-onyx-pq', source: 'proj-onyxchat', target: 'tech-pq-vault', relation: 'Locks local history & backups' },

  // S.H.I.E.L.D. Protocol
  { id: 'e-shield-edge', source: 'proj-shield', target: 'tech-vercel-edge', relation: 'No-storage blind relay rule' },
  { id: 'e-shield-pq', source: 'proj-shield', target: 'tech-pq-vault', relation: 'Quantum-safe keys & phone lock' },
];
