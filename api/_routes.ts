export interface RouteMeta {
  title: string;
  description: string;
}

export const NOT_FOUND: RouteMeta = {
  title: "Page not found",
  description: "That page doesn't exist. Either it moved, or it never did.",
};

export const ROUTES: Record<string, RouteMeta> = {
  "/": {
    title: "Linktree",
    description:
      "Hi, I'm Zubariel. My portfolio, projects, wikis, and everywhere else you can find me.",
  },
  "/anime-list": {
    title: "Anime List",
    description: "Every anime I've watched, dropped, or queued since 2015.",
  },
  "/contact": {
    title: "Contact",
    description:
      "Got a project, a question, or just want to say hi? Send me a message.",
  },
  "/manga-list": {
    title: "Manga List",
    description: "Every manga I've read, dropped, or queued since 2015.",
  },
  "/mom": {
    title: "MISSING: Mom",
    description: "Have you seen my mom? Actually, never mind.",
  },
  "/now": {
    title: "what's going on now",
    description:
      "A living snapshot of what I'm focused on right now. Updated whenever things change.",
  },
  "/portfolio": {
    title: "Portfolio",
    description:
      "I'm a self-taught developer and CS student at Western Sydney University. Here's my experience, my skills, and some of my work.",
  },
  "/projects": {
    title: "Projects",
    description:
      "Everything I've built or contributed to, from bots and web apps to tools, mods, and games.",
  },
  "/snippet": {
    title: "Snippets",
    description:
      "Code snippets I've written for web development, Minecraft Fabric modding, and BDFD Discord bots. Copy, paste, and tweak.",
  },
  "/snippet/bdfd/bf-stock": {
    title: "Blox Fruits Stock",
    description:
      "This snippet lets you run an API-based command which shows Bloxfruit's normal and mirage stock at that specific time.",
  },
  "/snippet/bdfd/clicking": {
    title: "Clicking Game",
    description:
      "A Discord idle clicker with upgrades and item multipliers. Click to earn, spend clicks in the shop on items that boost your per-click multiplier. Built with BDScript for BDFD bots.",
  },
  "/snippet/bdfd/functions": {
    title: "Function & Callback Browser",
    description:
      "Search and browse BDFD Functions and Callbacks right inside your bot using modals and buttons. Auto-fetches the latest tags from the BDFD API for a fully dynamic paginated list.",
  },
  "/snippet/bdfd/giveaway": {
    title: "Simple Giveaway",
    description:
      "Run a giveaway using Discord buttons one to enter, one to end manually. Avoids timers entirely since BDFD limits timed events to 40 minutes max. Winner is DM’d automatically.",
  },
  "/snippet/bdfd/home": {
    title: "Server Home & Tour",
    description:
      "A complete welcome system with interactive buttons, server tour, rules, roles, FAQ, and support info. Uses $addContainer and $addTextDisplay for clean, organized embeds with navigation.",
  },
  "/snippet/bdfd/pokemon": {
    title: "Pokémon Game",
    description:
      "A Pokémon catching game in BDFD using the BDTools API. A random Pokémon is fetched and displayed, and users guess the name to catch it. Track your collection with !pinv.",
  },
  "/snippet/bdfd/voter-only": {
    title: "Voter-Only Command",
    description:
      "Prompt users to vote on Top.gg, then claim to unlock exclusive commands. Verified via the Top.gg API. Access expires after 12 hours and resets automatically.",
  },
  "/snippet/bdfd/wordle": {
    title: "Wordle Game",
    description:
      "A fully functional Wordle game for Discord bots with visual feedback using colored buttons. Uses $awaitFunc for real-time gameplay and $httpGet to fetch random words and validate guesses.",
  },
  "/snippet/mc/advancement": {
    title: "Custom Advancement",
    description:
      "A complete custom advancement setup with custom trigger. Includes the criterion class, registration code, and advancement JSON. Replace yourmod with your mod ID throughout.",
  },
  "/snippet/mc/block": {
    title: "Custom Block",
    description:
      "A complete custom block setup for Fabric mods. Includes the block class with on-use action, registration code, and language file entry. Replace yourmod with your mod ID.",
  },
  "/snippet/mc/item": {
    title: "Custom Item",
    description:
      "A complete custom item setup for Fabric mods. Includes the item class with tooltips and right-click action, registration code, and language file entry. Replace yourmod with your mod ID.",
  },
  "/snippet/mc/recipe": {
    title: "Custom Recipe",
    description:
      "A simple custom crafting recipe for Minecraft. This example brings back the Enchanted Golden Apple recipe using 8 gold blocks around a regular apple. Place in data/yourmod/recipes/.",
  },
  "/snippet/mc/trigger": {
    title: "Custom Trigger",
    description:
      "A complete custom trigger setup for advancement criteria. This example tracks breaking 10 logs. Replace yourmod with your mod ID throughout.",
  },
  "/snippet/web/background": {
    title: "Animated SVG Background",
    description:
      "A lightweight animated SVG wave background using <animateTransform>. Three layered waves with different speeds for depth, plus a parallax scroll effect.",
  },
  "/snippet/web/calculator": {
    title: "Simple Calculator",
    description:
      "A minimal dark-themed calculator with a 4-column grid layout. Supports +, −, ×, ÷, %, backspace, and decimal all in vanilla JS with eval().",
  },
  "/snippet/web/clicker": {
    title: "Simple Clicker Game",
    description:
      "A basic idle clicker with upgrades and localStorage persistence. Click to earn, spend clicks on upgrades that double your multiplier.",
  },
  "/snippet/web/darkmode-toggle": {
    title: "Dark & Light Mode Toggle",
    description:
      "A smooth dark & light mode toggle that persists via localStorage. Animates between ☀️ and 🌙 icons with a CSS transition on the body.",
  },
  "/snippet/web/dog": {
    title: "Dog & Cat API",
    description:
      "Displays random dog and cat images using two public APIs with fetch(). Users can load new images dynamically with a button click no dependencies needed.",
  },
  "/snippet/web/frosted-profile": {
    title: "Frosted-Glass Profile Card",
    description:
      "A glassmorphism profile card built with backdrop-filter: blur(). Animated background blobs, hover lift effect, and a glass button no JS needed.",
  },
  "/snippet/web/memory": {
    title: "Memory Match Game",
    description:
      "A 4×4 emoji memory match game. Cards flip on click, matched pairs stay revealed, unmatched pairs flip back. Fully self-contained no libraries needed.",
  },
  "/snippet/web/signup": {
    title: "Login & Signup Form",
    description:
      "A toggleable login and signup form with smooth transitions. Uses classList.toggle() to switch between views no libraries needed.",
  },
  "/snippet/web/toast-notification": {
    title: "Toast Notifications",
    description:
      "Lightweight toast notifications with success, error, warning, and info types. Auto-dismiss after 3 seconds no dependencies.",
  },
  "/wiki": {
    title: "Wikis",
    description:
      "Wikis I write about Greek mythology, Japanese folklore, and a few personal things.",
  },
  "/wiki/ancient-japan": {
    title: "Ancient Japan",
    description:
      "A folklore wiki: yōkai, kami, creation myths, tsukumogami, Onmyōdō, heroes, and early festivals of ancient Japan.",
  },
  "/wiki/ancient-japan/festivals": {
    title: "Early Festivals and Spirit Rituals | Ancient Japan",
    description:
      "Before temples and torii gates, early Japanese people honored the unseen through communal rites, seasonal festivals, and spirit rituals rooted in Shinto and folk animism. These ceremonies bridged the…",
  },
  "/wiki/ancient-japan/heroes": {
    title: "Heroes and Folktales | Ancient Japan",
    description:
      "Timeless and powerful, Japanese heroes and folktales blend myth, moral lessons, and national identity. From legendary warriors to mischievous children born from peaches. These stories shape the soul…",
  },
  "/wiki/ancient-japan/history": {
    title: "History of Japan | Ancient Japan",
    description:
      "The first human inhabitants of Japan date back to the Paleolithic period, around 38,000 years ago. This era was followed by the Jōmon period, known for its distinctive cord-marked pottery. The Yayoi…",
  },
  "/wiki/ancient-japan/kami": {
    title: "Kami and the Birth of Shinto | Ancient Japan",
    description:
      "The spiritual heart of ancient Japan lies in Shinto, a native belief system centered around Kami (神). Divine spirits or forces found in nature, objects, and ancestors. Unlike organized religions with…",
  },
  "/wiki/ancient-japan/main": {
    title: "Ancient Japan",
    description:
      "A folklore wiki: yōkai, kami, creation myths, tsukumogami, Onmyōdō, heroes, and early festivals of ancient Japan.",
  },
  "/wiki/ancient-japan/myths": {
    title: "The First Myths: Japan's Creation Legends | Ancient Japan",
    description:
      "Discover the foundational myths of Japan, where gods shaped the land, life emerged from divine ritual, and the origins of emperors were written in the stars. These ancient stories form the spiritual…",
  },
  "/wiki/ancient-japan/onmyodo": {
    title: "Onmyōdō: Magic, Exorcism, and Divination | Ancient Japan",
    description:
      'A fusion of natural philosophy, astronomy, and occult practices, Onmyōdō (陰陽道, "The Way of Yin and Yang") was ancient Japan’s official form of divination and spiritual regulation. Blending yin-yang…',
  },
  "/wiki/ancient-japan/references": {
    title: "References and Further Reading | Ancient Japan",
    description:
      "References and Further Reading. A page in the Ancient Japan wiki.",
  },
  "/wiki/ancient-japan/tsukumogami": {
    title: "Tsukumogami: Haunted Everyday Objects | Ancient Japan",
    description:
      "In Japanese folklore, even the mundane can awaken. Tsukumogami (付喪神) are ordinary objects given life after a hundred years, turning into playful, vengeful, or wise spirits that blur the line between…",
  },
  "/wiki/ancient-japan/yokai": {
    title: "Yōkai: Spirits and Strange Beings | Ancient Japan",
    description:
      'Yōkai (妖怪) are a broad class of supernatural beings in Japanese folklore. The term combines the kanji for "bewitching" (妖) and "mystery/strangeness" (怪), and can be translated as "strange apparition"…',
  },
  "/wiki/greek-mythology": {
    title: "Greek Mythology",
    description:
      "A mythology wiki: the Olympian gods, the Titans, the heroes, the monsters, and the underworld of ancient Greece.",
  },
  "/wiki/greek-mythology/heroes": {
    title: "Heroes | Greek Mythology",
    description:
      "Greek heroes are the characters everyone remembers even after they've forgotten who the gods are. They're mortal, mostly, but usually carrying a divine parent somewhere in the family tree, which…",
  },
  "/wiki/greek-mythology/legacy": {
    title: "The Legacy | Greek Mythology",
    description:
      "Greek mythology did something few myth systems manage: it outlived its own religion. The gods stopped getting worshipped, but the stories never left, and the myths ended up woven into the language…",
  },
  "/wiki/greek-mythology/main": {
    title: "Greek Mythology",
    description:
      "A mythology wiki: the Olympian gods, the Titans, the heroes, the monsters, and the underworld of ancient Greece.",
  },
  "/wiki/greek-mythology/monsters": {
    title: "Monsters | Greek Mythology",
    description:
      "Greek mythology has one of history's great monster catalogues. Part nightmare, part geography lesson, the creatures of the myths fill the edges of the ancient world, and they tend to be guarding…",
  },
  "/wiki/greek-mythology/myths": {
    title: "The Great Myths | Greek Mythology",
    description:
      "Some Greek myths are so central to everything else that they're impossible to avoid. They're the stories with explanations attached, the ones about why fire burns, why winter exists, or why you…",
  },
  "/wiki/greek-mythology/references": {
    title: "References and Further Reading | Greek Mythology",
    description:
      "The myths survive through a surprisingly small stack of written sources, and almost everything on this wiki comes out of a handful of poets, playwrights, and compilers. Everything here is condensed…",
  },
  "/wiki/greek-mythology/the-gods": {
    title: "The Gods of Olympus | Greek Mythology",
    description:
      'The Olympians (Greek: Ολύμπιοι) are the gods everyone means when they say "Greek gods." They make their home on mount Olympus, a real mountain in northern Greece that the myths upgraded with a…',
  },
  "/wiki/greek-mythology/the-underworld": {
    title: "The Underworld | Greek Mythology",
    description:
      "Almost every mortal ends up here, with a few exceptions worth getting into below. Hades rules it, and also shares his name with it, which keeps the grammar simple. The Greeks didn't picture the…",
  },
  "/wiki/greek-mythology/titans": {
    title: "Titans | Greek Mythology",
    description:
      "Before the Olympians there was another generation of gods, and before them, the first things that ever existed. The Greeks framed their entire divine order as a family history, and like most family…",
  },
  "/wiki/lore": {
    title: "zubs lore",
    description:
      "The short version of who I am: self-taught dev, anime and manga since 2015, and a japan folklore rabbit hole.",
  },
  "/wiki/lore/main": {
    title: "zubs lore",
    description:
      "The short version of who I am: self-taught dev, anime and manga since 2015, and a japan folklore rabbit hole.",
  },
  "/wiki/now": {
    title: "what's going on now",
    description:
      "A living snapshot of what I'm focused on right now. Updated whenever things change.",
  },
  "/wiki/now/main": {
    title: "what's going on now",
    description:
      "A living snapshot of what I'm focused on right now. Updated whenever things change.",
  },
};
