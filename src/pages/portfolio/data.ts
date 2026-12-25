export const IMG = "https://zubs.me/images";

export const QUALIFICATIONS = [
  "Studying Computer Science at Western Sydney University",
  "Founder and developer of Zerogrove, the company behind ZBR, zOS, Track Birthdays and more",
  "Wiki contributor, translator and staff member at BDFD",
  "Shipped web apps, extensions, and mods used by real people",
  "Built and maintain verified Discord bots and public APIs",
];

export const OPEN_SOURCE = [
  "Maintainer of several personal open source projects across web tools, bots, and libraries",
  "Member of TypeSnippet & ZBRLang orgs on GitHub",
  "Contributed to rustlings, BDFD, and other open source projects",
  "Active in the open source community, helping others with code and project guidance",
];

export const TECH = [
  "TypeScript",
  "Rust",
  "Python",
  "Java",
  "C",
  "C++",
  "SQL",
  "HTML",
  "CSS",
  "React",
  "Next.js",
  "Node.js",
  "PyTorch",
  "Vosk",
  "Fabric API",
  "Vite",
  "Docker",
  "PostgreSQL",
  "Supabase",
  "Git",
  "AWS",
  "Android SDK",
];

export const FACTS = [
  { k: "name", v: "Zubariel" },
  { k: "pronouns", v: "he/him" },
  { k: "based in", v: "NSW, Australia" },
  { k: "speaks", v: "English, + a few more" },
  { k: "off the clock", v: "seinen anime, souls-likes, The 1975" },
  { k: "status", v: "online, probably working", live: true },
];

export const STATS = [
  { value: "5K+", label: "GitHub contributions" },
  { value: "40+", label: "Pull requests merged" },
  { value: "80+", label: "Repositories maintained" },
  { value: "331+", label: "GitHub stars received" },
  { value: "5", label: "Years coding" },
  { value: "Rust", label: "Top language" },
];

export const SKILLS = [
  { area: "Web apps", desc: "Full-stack sites, dashboards, and PWAs" },
  { area: "Language tooling", desc: "ZBR's interpreter and editor extensions" },
  { area: "Systems", desc: "Low-level and networking projects in Rust" },
  { area: "Bots & APIs", desc: "Verified Discord bots and public APIs" },
];

export const EXPERIENCE: {
  when: string;
  role: string;
  org: string;
  desc: string;
  href?: string;
}[] = [
  {
    when: "Current",
    role: "Computer Science Student",
    org: "Western Sydney University",
    desc: "Studying computer science alongside building and shipping my own projects.",
  },
  {
    when: "2026 – now",
    role: "Founder & Developer",
    org: "Zerogrove",
    href: "https://zerogrove.com",
    desc: "An independent company making bots, apps and tools. It's home to ZBR (a Rust-powered scripting language for Discord bots, started in 2025), zOS, Track Birthdays, scrobbler and BDTools.",
  },
  {
    when: "2025 – now",
    role: "Staff, Wiki Contributor & Translator",
    org: "Bot Designer for Discord",
    desc: "Writing and translating documentation and helping users on a platform for building Discord bots without code, plus building tools for its community.",
  },
  {
    when: "2023 – now",
    role: "Freelance Developer",
    org: "Independent",
    desc: "Turning client ideas into finished products across web, apps, bots, and developer tools.",
  },
  {
    when: "2021 – now",
    role: "Independent Developer",
    org: "Open Source",
    desc: "Building and maintaining 30+ public repositories, from web apps and Discord bots to developer tools, mods, and games.",
  },
];

export const TECH_ICONS: Record<string, string> = {
  TypeScript: "fa-solid fa-code",
  Rust: "fa-brands fa-rust",
  Python: "fa-brands fa-python",
  Java: "fa-brands fa-java",
  C: "fa-solid fa-code",
  "C++": "fa-solid fa-code",
  SQL: "fa-solid fa-database",
  HTML: "fa-brands fa-html5",
  CSS: "fa-brands fa-css3-alt",
  React: "fa-brands fa-react",
  "Next.js": "fa-solid fa-server",
  "Node.js": "fa-brands fa-node-js",
  PyTorch: "fa-solid fa-brain",
  Vosk: "fa-solid fa-wave-square",
  "Fabric API": "fa-solid fa-terminal",
  Vite: "fa-solid fa-bolt",
  Docker: "fa-brands fa-docker",
  PostgreSQL: "fa-solid fa-database",
  Supabase: "fa-solid fa-database",
  Git: "fa-brands fa-git-alt",
  AWS: "fa-brands fa-aws",
  "Android SDK": "fa-brands fa-android",
};

export const PROJECTS = [
  {
    img: "zbr-website.png",
    alt: "ZBR",
    label: "Custom Scripting Language · Zerogrove",
    title: "ZBR",
    desc: "The scripting language for Discord bots. Write commands as plain .zbr files, no boilerplate, no event handlers, no framework knowledge required.",
    tags: [
      { icon: "fa-brands fa-rust", label: "Rust" },
      { icon: "fa-brands fa-discord", label: "Serenity" },
      { icon: "fa-solid fa-database", label: "SQLite" },
    ],
    href: "https://zbrlang.org",
  },
  {
    img: "zos.png",
    alt: "zOS",
    label: "Operating System · Zerogrove",
    title: "zOS",
    desc: "An operating system in Rust that draws every pixel itself: its own kernel, drivers, TCP/IP, TLS, window manager, package manager and a tiny browser.",
    tags: [
      { icon: "fa-brands fa-rust", label: "Rust" },
      { icon: "fa-solid fa-microchip", label: "Assembly" },
      { icon: "fa-solid fa-network-wired", label: "TCP/IP & TLS" },
    ],
    href: "https://zosrs.com",
  },
  {
    img: "trackbirthdays.png",
    alt: "Track Birthdays",
    label: "PWA & Android App · Zerogrove",
    title: "Track Birthdays",
    desc: "Never miss a birthday again. Track birthdays with push notifications, group organisation, AI gift ideas, and a clean dark UI.",
    tags: [
      { icon: "fa-solid fa-code", label: "TypeScript" },
      { icon: "fa-solid fa-bolt", label: "Vite" },
      { icon: "fa-solid fa-database", label: "Supabase" },
    ],
    href: "https://trackbirthdays.com/",
  },
  {
    img: "bdtools.png",
    alt: "BDTools",
    label: "Web Application · Zerogrove",
    title: "BDTools",
    desc: "Collection of free and open source web-based tools for Bot Designer for Discord (BDFD).",
    tags: [
      { icon: "fa-brands fa-js", label: "JavaScript" },
      { icon: "fa-brands fa-html5", label: "HTML" },
      { icon: "fa-brands fa-css3-alt", label: "Tailwind CSS" },
    ],
    href: "https://bdtools.xyz",
  },
  {
    img: "scrobbler.png",
    alt: "scrobbler",
    label: "Verified Discord Bot · Zerogrove",
    title: "scrobbler",
    desc: "A Last.fm-powered Discord bot for tracking music activity, stats, and listening history.",
    tags: [
      { icon: "fa-solid fa-code", label: "TypeScript" },
      { icon: "fa-brands fa-discord", label: "Discord.js" },
      { icon: "fa-solid fa-database", label: "Prisma & PostgreSQL" },
    ],
    href: "https://scrobbler.top/invite",
  },
  {
    img: "statify.png",
    alt: "Statify",
    label: "VS Code Extension",
    title: "Statify",
    desc: "A Visual Studio Code extension that provides useful project statistics and insights directly inside your editor.",
    tags: [
      { icon: "fa-solid fa-code", label: "TypeScript" },
      { icon: "fa-brands fa-js", label: "JavaScript" },
      { icon: "fa-solid fa-code", label: "VS Code" },
    ],
    href: "https://marketplace.visualstudio.com/items?itemName=Statify.statify-vsc",
  },
];

export const SOCIALS = [
  {
    href: "https://github.zubs.me",
    icon: "fa-brands fa-github",
    label: "GitHub",
  },
  {
    href: "https://linkedin.zubs.me",
    icon: "fa-brands fa-linkedin-in",
    label: "LinkedIn",
  },
  {
    href: "https://discord.zubs.me",
    icon: "fa-brands fa-discord",
    label: "Discord",
  },
];
