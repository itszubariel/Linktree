const DEFAULT_IMAGE = "https://zubs.me/images/1pfp.jpg";
const BASE_URL = "https://zubs.me";

interface RouteMeta {
  title: string;
  description: string;
}

const nowMeta: RouteMeta = {
  title: "what's going on now",
  description:
    "A living snapshot of what I'm focused on right now. Updated whenever things change.",
};

const ajMeta: RouteMeta = {
  title: "Ancient Japan",
  description:
    "A folklore wiki: yōkai, kami, creation myths, tsukumogami, onmyōdō, heroes, and early festivals of ancient Japan.",
};

function ajPageMeta(title: string): RouteMeta {
  return {
    title: `${title} | Ancient Japan`,
    description: `${title}. A page in the Ancient Japan wiki.`,
  };
}

const zubsLoreMeta: RouteMeta = {
  title: "zubs lore",
  description:
    "The short version of who zub is: a self-taught dev who builds bots and web tools, lists anime since 2015, and fell down a japan folklore rabbit hole.",
};

const greekMeta: RouteMeta = {
  title: "Greek Mythology",
  description:
    "A mythology wiki: the olympian gods, the titans, the heroes, the monsters, and the underworld of ancient greece.",
};

function greekPageMeta(title: string): RouteMeta {
  return {
    title: `${title} | Greek Mythology`,
    description: `${title}. A page in the Greek Mythology wiki.`,
  };
}

const ROUTES: Record<string, RouteMeta> = {
  "/": {
    title: "Linktree",
    description:
      "Self-taught developer. Links to my projects, portfolio, socials and more.",
  },
  "/portfolio": {
    title: "Portfolio",
    description:
      "Self-taught dev with 5 years of experience. I build Discord bots, web tools, scripting languages, mods and apps. Open to freelance.",
  },
  "/projects": {
    title: "Projects",
    description:
      "A collection of projects I've built and contributed to across web, Discord bots, Minecraft mods, extensions and more.",
  },
  "/snippet": {
    title: "Snippets",
    description:
      "Small projects, examples and reusable code for web development, BDFD bot development and Minecraft modding.",
  },
  "/snippet/web/dog": {
    title: "Dog/Cat API Snippet",
    description:
      "Displays random dog and cat images using two public APIs with fetch(). Users can load new images dynamically with a button click no dependencies needed.",
  },
  "/snippet/web/signup": {
    title: "Login/Signup Form",
    description:
      "A toggleable login and signup form with smooth transitions. Uses classList.toggle() to switch between views no libraries needed.",
  },
  "/snippet/web/frosted-profile": {
    title: "Frosted-Glass Profile Card",
    description:
      "A glassmorphism profile card built with backdrop-filter: blur(). Animated background blobs, hover lift effect, and a glass button no JS needed.",
  },
  "/snippet/web/darkmode-toggle": {
    title: "Dark/Light Mode Toggle",
    description:
      "A smooth dark/light mode toggle that persists via localStorage. Animates between sun and moon icons with a CSS transition on the body.",
  },
  "/snippet/web/toast-notification": {
    title: "Toast Notifications",
    description:
      "Lightweight toast notifications with success, error, warning, and info types. Auto-dismiss after 3 seconds no dependencies.",
  },
  "/snippet/web/background": {
    title: "Animated SVG Background",
    description:
      "A lightweight animated SVG wave background using animateTransform. Three layered waves with different speeds for depth, plus a parallax scroll effect.",
  },
  "/snippet/web/calculator": {
    title: "Simple Calculator",
    description:
      "A minimal dark-themed calculator with a 4-column grid layout. Supports +, −, ×, ÷, %, backspace, and decimal all in vanilla JS with eval().",
  },
  "/snippet/web/memory": {
    title: "Memory Match Game",
    description:
      "A 4×4 emoji memory match game. Cards flip on click, matched pairs stay revealed, unmatched pairs flip back. Fully self-contained no libraries needed.",
  },
  "/snippet/web/clicker": {
    title: "Simple Clicker Game",
    description:
      "A basic idle clicker with upgrades and localStorage persistence. Click to earn, spend clicks on upgrades that double your multiplier.",
  },
  "/snippet/mc/advancement": {
    title: "Custom Advancement Snippet",
    description:
      "A complete custom advancement setup with custom trigger. Includes the criterion class, registration code, and advancement JSON. Replace yourmod with your mod ID throughout.",
  },
  "/snippet/mc/block": {
    title: "Custom Block Snippet",
    description:
      "A complete custom block setup for Fabric mods. Includes the block class with on-use action, registration code, and language file entry. Replace yourmod with your mod ID.",
  },
  "/snippet/mc/item": {
    title: "Custom Item Snippet",
    description:
      "A complete custom item setup for Fabric mods. Includes the item class with tooltips and right-click action, registration code, and language file entry. Replace yourmod with your mod ID.",
  },
  "/snippet/mc/recipe": {
    title: "Custom Recipe Snippet",
    description:
      "A simple custom crafting recipe for Minecraft. This example brings back the Enchanted Golden Apple recipe using 8 gold blocks around a regular apple. Place in data/yourmod/recipes/.",
  },
  "/snippet/mc/trigger": {
    title: "Custom Trigger Snippet",
    description:
      "A complete custom trigger setup for advancement criteria. This example tracks breaking 10 logs. Replace yourmod with your mod ID throughout.",
  },
  "/snippet/bdfd/giveaway": {
    title: "Simple Giveaway",
    description:
      "Run a giveaway using Discord buttons one to enter, one to end manually. Avoids timers entirely since BDFD limits timed events to 40 minutes max. Winner is DM'd automatically.",
  },
  "/snippet/bdfd/pokemon": {
    title: "Pokémon Game",
    description:
      "A Pokémon catching game in BDFD using the BDTools API. A random Pokémon is fetched and displayed, and users guess the name to catch it. Track your collection with !pinv.",
  },
  "/snippet/bdfd/voter-only": {
    title: "Voter Only Commands",
    description:
      "Prompt users to vote on Top.gg, then claim to unlock exclusive commands. Verified via the Top.gg API. Access expires after 12 hours and resets automatically.",
  },
  "/snippet/bdfd/clicking": {
    title: "Clicking Game",
    description:
      "A Discord idle clicker with upgrades and item multipliers. Click to earn, spend clicks in the shop on items that boost your per-click multiplier. Built with BDScript for BDFD bots.",
  },
  "/snippet/bdfd/bf-stock": {
    title: "BloxFruits Stock",
    description:
      "This snippet lets you run an API-based command which shows Bloxfruit's normal and mirage stock at that specific time.",
  },
  "/snippet/bdfd/functions": {
    title: "Functions / Callback",
    description:
      "Search and browse BDFD Functions and Callbacks right inside your bot using modals and buttons. Auto-fetches the latest tags from the BDFD API for a fully dynamic paginated list.",
  },
  "/snippet/bdfd/home": {
    title: "Server Home & Tour",
    description:
      "A complete welcome system with interactive buttons, server tour, rules, roles, FAQ, and support info. Uses $addContainer and $addTextDisplay for clean, organized embeds with navigation.",
  },
  "/snippet/bdfd/wordle": {
    title: "Wordle Game",
    description:
      "A fully functional Wordle game for Discord bots with visual feedback using colored buttons. Uses $awaitFunc for real-time gameplay and $httpGet to fetch random words and validate guesses.",
  },
  "/now": nowMeta,
  "/contact": {
    title: "Contact",
    description:
      "Have a project, a question or just want to connect? My inbox is open.",
  },
  "/anime-list": {
    title: "Anime List",
    description:
      "My personal anime list tracked since 2015. Favorites include Code Geass, Bleach and Vinland Saga.",
  },
  "/manga-list": {
    title: "Manga List",
    description:
      "My personal manga list tracked since 2015. Favorites include Bleach and Blue Box.",
  },
  "/wiki": {
    title: "Wikis",
    description:
      "Random wikis I keep writing. Right now that's a 'now' page, a folklore wiki about ancient Japan, a wiki of zubs lore, and a mythology wiki about greek gods.",
  },
  "/wiki/now": nowMeta,
  "/wiki/now/main": nowMeta,
  "/wiki/ancient-japan": ajMeta,
  "/wiki/ancient-japan/main": ajMeta,
  "/wiki/ancient-japan/history": ajPageMeta("History of Japan"),
  "/wiki/ancient-japan/yokai": ajPageMeta("Yōkai: Spirits and Strange Beings"),
  "/wiki/ancient-japan/kami": ajPageMeta("Kami and the Birth of Shinto"),
  "/wiki/ancient-japan/myths": ajPageMeta(
    "The First Myths: Japan's Creation Legends",
  ),
  "/wiki/ancient-japan/tsukumogami": ajPageMeta(
    "Tsukumogami: Haunted Everyday Objects",
  ),
  "/wiki/ancient-japan/onmyodo": ajPageMeta(
    "Onmyōdō: Magic, Exorcism, and Divination",
  ),
  "/wiki/ancient-japan/heroes": ajPageMeta("Heroes and Folktales"),
  "/wiki/ancient-japan/festivals": ajPageMeta(
    "Early Festivals and Spirit Rituals",
  ),
  "/wiki/ancient-japan/references": ajPageMeta(
    "References and Further Reading",
  ),
  "/wiki/lore": zubsLoreMeta,
  "/wiki/lore/main": zubsLoreMeta,
  "/wiki/greek-mythology": greekMeta,
  "/wiki/greek-mythology/main": greekMeta,
  "/wiki/greek-mythology/the-gods": greekPageMeta("The Gods of Olympus"),
  "/wiki/greek-mythology/titans": greekPageMeta("Titans"),
  "/wiki/greek-mythology/heroes": greekPageMeta("Heroes"),
  "/wiki/greek-mythology/monsters": greekPageMeta("Monsters"),
  "/wiki/greek-mythology/the-underworld": greekPageMeta("The Underworld"),
  "/wiki/greek-mythology/myths": greekPageMeta("The Great Myths"),
  "/wiki/greek-mythology/legacy": greekPageMeta("The Legacy"),
  "/wiki/greek-mythology/references": greekPageMeta(
    "References and Further Reading",
  ),
};

function metaHtml(pathname: string, meta: RouteMeta): string {
  const { title, description } = meta;
  const url = `${BASE_URL}${pathname}`;
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>${title}</title>
  <meta name="description" content="${description}" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Zubariel" />
  <meta property="og:title" content="${title}" />
  <meta property="og:description" content="${description}" />
  <meta property="og:image" content="${DEFAULT_IMAGE}" />
  <meta property="og:url" content="${url}" />
  <meta name="twitter:card" content="summary" />
  <meta name="twitter:title" content="${title}" />
  <meta name="twitter:description" content="${description}" />
  <meta name="twitter:image" content="${DEFAULT_IMAGE}" />
  <meta name="theme-color" content="#ffffff" />
</head>
<body></body>
</html>`;
}

export const config = { runtime: "edge" };

export default async function handler(req: Request): Promise<Response> {
  const url = new URL(req.url);
  let pathname = url.searchParams.get("path") ?? "/";
  if (!pathname || pathname === "//") pathname = "/";
  const meta = ROUTES[pathname] ?? ROUTES["/"];
  return new Response(metaHtml(pathname, meta), {
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}
