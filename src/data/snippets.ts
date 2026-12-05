export interface Snippet {
  title: string;
  desc: string;
  tags: string[];
  link: string;
}

export interface SnippetCategory {
  id: string;
  label: string;
  kicker: string;
  snippets: Snippet[];
}

export const SNIPPET_CATEGORIES: SnippetCategory[] = [
  {
    id: "web",
    label: "Web",
    kicker: "// frontend bits",
    snippets: [
      {
        title: "Dog & Cat API",
        desc: "Fetch and display random dog and cat images from public APIs, with basic DOM updates.",
        tags: ["JavaScript"],
        link: "web/dog",
      },
      {
        title: "Login & Signup Form",
        desc: "A login and signup form that switches between modes with smooth transitions.",
        tags: ["JavaScript", "HTML", "CSS"],
        link: "web/signup",
      },
      {
        title: "Frosted-Glass Profile Card",
        desc: "A frosted-glass profile card with animated background blobs, hover lift effect, and a glass button. Built with CSS backdrop-filter.",
        tags: ["HTML", "CSS"],
        link: "web/frosted-profile",
      },
      {
        title: "Dark & Light Mode Toggle",
        desc: "Smooth dark/light mode toggle that remembers the user's preference and animates between sun and moon icons.",
        tags: ["JavaScript", "HTML", "CSS"],
        link: "web/darkmode-toggle",
      },
      {
        title: "Toast Notification System",
        desc: "Lightweight toast notifications with success, error, warning, and info types that auto-dismiss.",
        tags: ["JavaScript", "HTML", "CSS"],
        link: "web/toast-notification",
      },
      {
        title: "Animated SVG Background",
        desc: "A lightweight, animated SVG wave background for adding subtle visual interest to a page.",
        tags: ["HTML", "CSS"],
        link: "web/background",
      },
      {
        title: "Simple Calculator",
        desc: "A minimal calculator in vanilla JS with a grid layout, backspace, and percentage support.",
        tags: ["JavaScript", "HTML", "CSS"],
        link: "web/calculator",
      },
      {
        title: "Memory Match Game",
        desc: "A 4×4 card-flipping memory game where matched pairs stay revealed. No libraries needed.",
        tags: ["JavaScript", "HTML", "CSS"],
        link: "web/memory",
      },
      {
        title: "Simple Clicker Game",
        desc: "A basic clicker game that tracks clicks and saves progress to LocalStorage.",
        tags: ["JavaScript", "HTML", "LocalStorage"],
        link: "web/clicker",
      },
    ],
  },
  {
    id: "mc",
    label: "Minecraft Mods",
    kicker: "// fabric bits",
    snippets: [
      {
        title: "Custom Advancement",
        desc: "Custom advancement setup using a custom trigger. Includes advancement JSON, criterion class, and registration.",
        tags: ["Java", "Fabric API"],
        link: "mc/advancement",
      },
      {
        title: "Custom Block",
        desc: "Custom block setup for Fabric mods with on-use actions, registration, and lang entries.",
        tags: ["Java", "Fabric API"],
        link: "mc/block",
      },
      {
        title: "Custom Item",
        desc: "Custom item setup for Fabric mods, including registration, tooltip, and right-click actions.",
        tags: ["Java", "Fabric API"],
        link: "mc/item",
      },
      {
        title: "Custom Recipe",
        desc: "Custom recipe setup for Fabric mods. Example: Enchanted Golden Apple recipe using 8 gold blocks around an apple.",
        tags: ["Java", "Fabric API"],
        link: "mc/recipe",
      },
      {
        title: "Custom Trigger",
        desc: "Custom trigger for Fabric mods that tracks breaking 10 logs. Includes registration and advancement setup.",
        tags: ["Java", "Fabric API"],
        link: "mc/trigger",
      },
    ],
  },
  {
    id: "bdfd",
    label: "BDFD",
    kicker: "// discord bot bits",
    snippets: [
      {
        title: "Simple Giveaway",
        desc: "A giveaway command for BDFD that uses buttons for entry and manual winner drawing.",
        tags: ["BDScript 2"],
        link: "bdfd/giveaway",
      },
      {
        title: "Pokémon Game",
        desc: "A 'guess the Pokémon' game for Discord bots using the BDTools API to fetch random Pokémon data.",
        tags: ["BDScript 2"],
        link: "bdfd/pokemon",
      },
      {
        title: "Voter-Only Command",
        desc: "Restrict command access to users who have voted for your bot on top.gg.",
        tags: ["BDScript 2"],
        link: "bdfd/voter-only",
      },
      {
        title: "Clicking Game",
        desc: "An interactive clicking game for Discord bots, complete with an upgrade shop.",
        tags: ["BDScript 2"],
        link: "bdfd/clicking",
      },
      {
        title: "Blox Fruits Stock",
        desc: "A clean and simple command to display the current Blox Fruits stock in a Discord server.",
        tags: ["BDScript 2"],
        link: "bdfd/bf-stock",
      },
      {
        title: "Function & Callback Browser",
        desc: "This snippet lets you search and browse through BDFD Functions and Callbacks right inside your bot.",
        tags: ["BDScript 2"],
        link: "bdfd/functions",
      },
      {
        title: "Server Home & Tour",
        desc: "A complete welcome system with interactive buttons, server tour, rules, roles, FAQ, and support info using containers.",
        tags: ["BDScript 2"],
        link: "bdfd/home",
      },
      {
        title: "Wordle Game",
        desc: "A fully functional Wordle game with color-coded feedback, 5 attempts to guess, and real-time word validation via API.",
        tags: ["BDScript 2"],
        link: "bdfd/wordle",
      },
    ],
  },
];
