export interface SocialLink {
  id: string;
  label: string;
  value: string;
  href?: string;
  copyValue?: string;
  note?: string;
}

export interface DomainArea {
  title: string;
  description: string;
  stack: string;
}

export interface ProjectMetric {
  label: string;
  value: string;
  detail: string;
}

export interface ProjectImage {
  path: string;
  width: number;
  height: number;
  alt: string;
}

export type ProjectCategory = 'Android' | 'Desktop' | 'Web';
export type ProjectTier = 'flagship' | 'featured' | 'archive';

export interface ProjectLink {
  label: string;
  href: string;
  variant: 'primary' | 'secondary';
}

export interface ProjectItem {
  id: string;
  title: string;
  category: ProjectCategory;
  tier: ProjectTier;
  summary: string;
  stack: string[];
  links: ProjectLink[];
  metrics?: ProjectMetric[];
  metricsNote?: string;
  highlights?: string[];
  image?: ProjectImage;
  animatedImage?: ProjectImage;
  staticFallbackImage?: ProjectImage;
}

export interface TechGroup {
  category: string;
  description: string;
  items: {
    name: string;
    iconKey: string;
  }[];
}

export interface CertificateItem {
  id: string;
  name: string;
  issuer: string;
  description: string;
  image: ProjectImage;
}

export const PROFILE = {
  name: 'Afrizz',
  fullName: "Yusufa Fariz Zahro'i",
  role: 'Full-Stack & Software Developer',
  location: 'Indonesia',
  email: 'yusufafaris@gmail.com',
  discord: 'ucupp_19',
  githubUrl: 'https://github.com/afrizz19',
  portfolioRepoUrl: 'https://github.com/afrizz19/portfolio',
  linkedinUrl: 'https://www.linkedin.com/in/yusufa-fariz-zahro-i-zahro-i-75517a33b',
  instagramUrl: 'https://www.instagram.com/afrizz19',
  threadsUrl: 'https://www.threads.net/@afrizzz19',
  saweriaUrl: 'https://saweria.co/afrizzz19',
  availability: 'Open to open-source and full-stack collaboration',
} as const;

export const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'stack', label: 'Stack' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'contact', label: 'Contact' },
] as const;

export const SNAPSHOT_ITEMS = [
  {
    label: 'Based in',
    value: 'Indonesia',
  },
  {
    label: 'Primary stack',
    value: 'TypeScript, Rust, Kotlin',
  },
  {
    label: 'Latest releases',
    value: 'Docs View, Status Bar Lyric v1.2.1',
  },
  {
    label: 'Focus',
    value: 'Web apps, Android modules, Windows overlays',
  },
] as const;

export const DOMAINS: DomainArea[] = [
  {
    title: 'Web Applications',
    description:
      'Responsive interfaces and full-stack apps with typed APIs, relational schemas, and containerized deployments.',
    stack: 'Next.js, React, TypeScript, Tailwind CSS, Node.js, MySQL',
  },
  {
    title: 'Android & SystemUI',
    description:
      'Native Android apps and LSPosed modules, plus Rust core libraries bridged into Kotlin via UniFFI.',
    stack: 'Kotlin, Android Views, Jetpack Compose, LSPosed, UniFFI',
  },
  {
    title: 'Native Windows Desktop',
    description:
      'Low-overhead taskbar and desktop overlays hooked into Windows media sessions and hardware rendering.',
    stack: 'Rust, Win32 API, Direct2D, Tokio, Electron',
  },
  {
    title: 'Infrastructure & Tooling',
    description:
      'Automated builds, static hosting, reverse proxies, and self-hosted Docker Compose environments.',
    stack: 'Docker, Nginx, Linux, Bash, GitHub Actions',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'docs-view',
    title: 'Docs View',
    category: 'Android',
    tier: 'flagship',
    summary:
      'Offline, view-only Android document reader built with Kotlin (Android Views), Rust (docs_core), and UniFFI. Opens PDF, Markdown, code, XLSX/CSV, DOCX/ODT, PPTX/ODP, sandboxed EPUB, RTF, and legacy DOC/PPT files locally without requesting network or storage permissions.',
    stack: ['Rust', 'Kotlin', 'Android Views', 'UniFFI', 'cargo-ndk'],
    metrics: [
      {
        label: 'arm64-v8a APK',
        value: '2.26 MB',
        detail: 'Release split (2,369,873 B)',
      },
      {
        label: 'Cold start',
        value: '272-290 ms',
        detail: 'Measured across 3 runs',
      },
      {
        label: 'Network perms',
        value: '0',
        detail: 'Strictly offline via SAF picker',
      },
      {
        label: 'Rust tests',
        value: '38 passed',
        detail: '0 failed, 0 warnings',
      },
    ],
    metricsNote: 'Measured on Xiaomi 2201116SG (arm64-v8a, Android 17 / SDK 37). Source: DocsView README.',
    links: [
      {
        label: 'Source Code',
        href: 'https://github.com/afrizz19/DocsView',
        variant: 'primary',
      },
      {
        label: 'Release APK',
        href: 'https://github.com/afrizz19/DocsView/releases/tag/release',
        variant: 'secondary',
      },
    ],
  },
  {
    id: 'status-bar-lyric',
    title: 'Status Bar Lyric',
    category: 'Android',
    tier: 'flagship',
    summary:
      'Xposed and LSPosed module that renders live synced and word-by-word karaoke lyrics inside the Android status bar. Works with existing music players directly inside SystemUI without requiring a separate companion app.',
    stack: ['Kotlin', 'Jetpack Compose', 'Android', 'LSPosed'],
    animatedImage: {
      path: 'projects/statusbar-lyric-demo.gif',
      width: 900,
      height: 87,
      alt: 'Live per-word karaoke lyrics sweeping across the Android status bar',
    },
    staticFallbackImage: {
      path: 'projects/statusbar-lyric-settings.png',
      width: 540,
      height: 1200,
      alt: 'Status Bar Lyric appearance settings screen on Android',
    },
    links: [
      {
        label: 'Source Code',
        href: 'https://github.com/afrizz19/io.github.afrizz19.statusbarlyric',
        variant: 'primary',
      },
      {
        label: 'Release v1.2.1',
        href: 'https://github.com/afrizz19/io.github.afrizz19.statusbarlyric/releases/latest',
        variant: 'secondary',
      },
    ],
  },
  {
    id: 'spicetify-android',
    title: 'Spicetify for Android',
    category: 'Android',
    tier: 'featured',
    summary:
      'Native Android companion inspired by desktop Spicetify. Parses color.ini themes into Material 3 and browses the Spicetify Marketplace while controlling unmodified Spotify through the official Spotify Web API.',
    stack: ['Kotlin', 'Jetpack Compose', 'Material 3', 'Spotify Web API'],
    image: {
      path: 'projects/spicetify-android.png',
      width: 2204,
      height: 668,
      alt: 'Screens from Spicetify for Android showing themed player and marketplace views',
    },
    links: [
      {
        label: 'Source Code',
        href: 'https://github.com/afrizz19/spicetify-android',
        variant: 'primary',
      },
    ],
  },
  {
    id: 'taskbar-lyrics',
    title: 'Taskbar Lyrics',
    category: 'Desktop',
    tier: 'featured',
    summary:
      'Lightweight native Windows 10 and 11 taskbar karaoke lyrics overlay written in Rust with Direct2D and DirectWrite. Tracks playback via Windows SMTC across Spotify, browsers, and local players, and hides during fullscreen apps.',
    stack: ['Rust', 'Win32 API', 'Direct2D', 'Tokio', 'SMTC'],
    highlights: [
      'Antialiased Direct2D and DirectWrite premultiplied-alpha overlay at 60 fps',
      'Adapts to Windows light and dark taskbars, PerMonitorV2 DPI, and auto-hide',
      'Local memory and disk cache with BetterLyrics API fallback pipeline',
    ],
    links: [
      {
        label: 'Source Code',
        href: 'https://github.com/afrizz19/taskbar-lyrics',
        variant: 'primary',
      },
      {
        label: 'Release v0.1.1',
        href: 'https://github.com/afrizz19/taskbar-lyrics/releases/tag/v0.1.1',
        variant: 'secondary',
      },
    ],
  },
  {
    id: 'lyrics-on-wallpaper',
    title: 'Lyrics On Wallpaper',
    category: 'Desktop',
    tier: 'featured',
    summary:
      'Windows desktop app that overlays synchronized song lyrics onto your wallpaper using a transparent Electron window fed by WebNowPlaying and Spicetify WebSocket events.',
    stack: ['TypeScript', 'Electron', 'WebSockets', 'Node.js'],
    highlights: [
      'Transparent background window with system tray controls',
      'WebNowPlaying and Spicetify integration over local WebSockets',
      'Configurable lyrics API endpoint with live playback position sync',
    ],
    links: [
      {
        label: 'Source Code',
        href: 'https://github.com/afrizz19/Lyrics-On-Wallpaper',
        variant: 'primary',
      },
      {
        label: 'Release',
        href: 'https://github.com/afrizz19/Lyrics-On-Wallpaper/releases/tag/lyrics-wallpaper',
        variant: 'secondary',
      },
    ],
  },
  {
    id: 'money-tracker',
    title: 'Money Tracker',
    category: 'Web',
    tier: 'featured',
    summary:
      'Full-stack personal finance tracker for logging income and expenses with live balance calculation, transaction history management, and a containerized MySQL 8 database.',
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'MySQL', 'Docker'],
    highlights: [
      'Real-time balance, total income, and expense overview',
      'Auto-initialized MySQL 8 schema for transactions and settings',
      'Docker Compose setup for local database and development',
    ],
    links: [
      {
        label: 'Source Code',
        href: 'https://github.com/afrizz19/money-tracker',
        variant: 'primary',
      },
    ],
  },
  {
    id: 'lyrics-visualizer',
    title: 'Lyrics Visualizer',
    category: 'Web',
    tier: 'archive',
    summary:
      'Browser-based lyrics visualizer built for local experimentation with synchronized playback cues.',
    stack: ['TypeScript', 'React'],
    image: {
      path: 'projects/LyricsVisualizer.png',
      width: 1919,
      height: 1079,
      alt: 'Screenshot of the Lyrics Visualizer web interface',
    },
    links: [
      {
        label: 'Source Code',
        href: 'https://github.com/afrizz19/lyrics-visualizer',
        variant: 'secondary',
      },
    ],
  },
  {
    id: 'malaz-bott',
    title: 'MALAZ-BOTT',
    category: 'Web',
    tier: 'archive',
    summary:
      'Discord bot built with discord.js featuring autoplay music playback, moderation utilities, and interactive commands.',
    stack: ['JavaScript', 'Node.js', 'discord.js'],
    image: {
      path: 'projects/DiscordBot.png',
      width: 1919,
      height: 1079,
      alt: 'Screenshot of MALAZ-BOTT commands and playback output in Discord',
    },
    links: [
      {
        label: 'Source Code',
        href: 'https://github.com/afrizz19/MALAZ-BOTT',
        variant: 'secondary',
      },
    ],
  },
];

export const TECH_GROUPS: TechGroup[] = [
  {
    category: 'Languages',
    description: 'Daily languages across web, Android, and native desktop.',
    items: [
      { name: 'Rust', iconKey: 'rust' },
      { name: 'Kotlin', iconKey: 'kotlin' },
      { name: 'TypeScript', iconKey: 'typescript' },
      { name: 'JavaScript', iconKey: 'javascript' },
      { name: 'Python', iconKey: 'python' },
      { name: 'HTML5', iconKey: 'html5' },
      { name: 'CSS3', iconKey: 'css3' },
    ],
  },
  {
    category: 'Web & Data',
    description: 'Frontend frameworks, API runtimes, and relational storage.',
    items: [
      { name: 'React', iconKey: 'react' },
      { name: 'Next.js', iconKey: 'nextjs' },
      { name: 'Tailwind CSS', iconKey: 'tailwindcss' },
      { name: 'Vite', iconKey: 'vite' },
      { name: 'Node.js', iconKey: 'nodejs' },
      { name: 'MySQL', iconKey: 'mysql' },
    ],
  },
  {
    category: 'Android & Desktop',
    description: 'Native mobile UI, system hooks, and desktop overlays.',
    items: [
      { name: 'Android', iconKey: 'android' },
      { name: 'Jetpack Compose', iconKey: 'compose' },
      { name: 'Gradle', iconKey: 'gradle' },
      { name: 'Electron', iconKey: 'electron' },
      { name: 'Windows / Win32', iconKey: 'windows' },
    ],
  },
  {
    category: 'Infrastructure & Tooling',
    description: 'Build automation, hosting, containers, and bot tooling.',
    items: [
      { name: 'Docker', iconKey: 'docker' },
      { name: 'Nginx', iconKey: 'nginx' },
      { name: 'Linux', iconKey: 'linux' },
      { name: 'Bash', iconKey: 'bash' },
      { name: 'Git', iconKey: 'git' },
      { name: 'GitHub Actions', iconKey: 'githubactions' },
      { name: 'discord.js', iconKey: 'discord' },
    ],
  },
];

export const CERTIFICATES: CertificateItem[] = [
  {
    id: 'dicoding-python',
    name: 'Dicoding Python',
    issuer: 'Dicoding',
    description: 'Python programming fundamentals and practical problem solving.',
    image: {
      path: 'certificates/python.png',
      width: 2339,
      height: 1654,
      alt: 'Dicoding Python certification issued to Afrizz',
    },
  },
  {
    id: 'fcc-js',
    name: 'JavaScript Algorithms & Data Structures',
    issuer: 'freeCodeCamp',
    description: 'Core JavaScript syntax, algorithmic thinking, and data structures.',
    image: {
      path: 'certificates/javascripts.png',
      width: 1111,
      height: 748,
      alt: 'freeCodeCamp JavaScript Algorithms and Data Structures certificate',
    },
  },
  {
    id: 'fcc-rwd',
    name: 'Responsive Web Design',
    issuer: 'freeCodeCamp',
    description: 'Semantic HTML, CSS layout systems, and responsive page structure.',
    image: {
      path: 'certificates/freecodecamp.png',
      width: 1107,
      height: 747,
      alt: 'freeCodeCamp Responsive Web Design certificate',
    },
  },
  {
    id: 'cisco-networking-basics',
    name: 'Networking Basics',
    issuer: 'Cisco Networking Academy',
    description: 'Network protocols, IP addressing, routing, and core architecture.',
    image: {
      path: 'certificates/networkingbasic.png',
      width: 2584,
      height: 1750,
      alt: 'Cisco Networking Academy Networking Basics certificate',
    },
  },
  {
    id: 'cisco-networking-devices',
    name: 'Networking Devices & Initial Configuration',
    issuer: 'Cisco Networking Academy',
    description: 'Router and switch initial setup, verification, and troubleshooting.',
    image: {
      path: 'certificates/networkingdevice.png',
      width: 2584,
      height: 1750,
      alt: 'Cisco Networking Academy Networking Devices and Initial Configuration certificate',
    },
  },
];

export const CONTACT_LINKS: SocialLink[] = [
  {
    id: 'github',
    label: 'GitHub',
    value: 'github.com/afrizz19',
    href: PROFILE.githubUrl,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    value: PROFILE.fullName,
    href: PROFILE.linkedinUrl,
  },
  {
    id: 'discord',
    label: 'Discord',
    value: PROFILE.discord,
    copyValue: PROFILE.discord,
    note: 'Handle',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    value: '@afrizz19',
    href: PROFILE.instagramUrl,
  },
  {
    id: 'threads',
    label: 'Threads',
    value: '@afrizzz19',
    href: PROFILE.threadsUrl,
  },
  {
    id: 'saweria',
    label: 'Saweria',
    value: 'saweria.co/afrizzz19',
    href: PROFILE.saweriaUrl,
  },
];
