import { IS_WIKI_HOST, WIKI_HOME } from "../../pages/wikis/wikiContent";

export const NAV: { label: string; to: string; internal: boolean }[] = [
  { label: "Home", to: "/", internal: true },
  { label: "Portfolio", to: "/portfolio", internal: true },
  { label: "Wiki", to: WIKI_HOME, internal: true },
  { label: "Snippets", to: "/snippet", internal: true },
  { label: "Projects", to: "/projects", internal: true },
];

export const SOCIALS = [
  {
    label: "GitHub",
    icon: "fa-brands fa-github",
    href: "https://github.zubs.me",
  },
  {
    label: "Discord",
    icon: "fa-brands fa-discord",
    href: "https://discord.zubs.me",
  },
  {
    label: "LinkedIn",
    icon: "fa-brands fa-linkedin-in",
    href: "https://linkedin.zubs.me",
  },
  {
    label: "Instagram",
    icon: "fa-brands fa-instagram",
    href: "https://insta.zubs.me",
  },
  {
    label: "YouTube",
    icon: "fa-brands fa-youtube",
    href: "https://youtube.zubs.me",
  },
  {
    label: "Sponsor",
    icon: "fa-solid fa-heart",
    href: "https://sponsor.zubs.me",
  },
];

export function mainHref(to: string): string {
  return IS_WIKI_HOST ? `https://zubs.me${to}` : to;
}
