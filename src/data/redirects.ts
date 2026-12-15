export interface RedirectTarget {
  name: string;
  to: string;
  icon: string;
  handle: string;
}

export const REDIRECTS: Record<string, RedirectTarget> = {
  discord: {
    name: "discord",
    to: "https://discord.com/users/860384146778226699",
    icon: "fa-brands fa-discord",
    handle: "@_zubr.l",
  },
  github: {
    name: "github",
    to: "https://github.com/itszubariel",
    icon: "fa-brands fa-github",
    handle: "itszubariel",
  },
  spotify: {
    name: "spotify",
    to: "https://open.spotify.com/user/31kp6ucolzeg4azdeva6w72ghvje",
    icon: "fa-brands fa-spotify",
    handle: "zubariel",
  },
  youtube: {
    name: "youtube",
    to: "https://www.youtube.com/@itszubariel",
    icon: "fa-brands fa-youtube",
    handle: "@itszubariel",
  },
  insta: {
    name: "instagram",
    to: "https://www.instagram.com/itszubariel/",
    icon: "fa-brands fa-instagram",
    handle: "@itszubariel",
  },
  sponsor: {
    name: "github sponsors",
    to: "https://github.com/sponsors/itszubariel",
    icon: "fa-solid fa-heart",
    handle: "itszubariel",
  },
  linkedin: {
    name: "linkedin",
    to: "https://www.linkedin.com/in/zubariel-no-8b4ab4366/",
    icon: "fa-brands fa-linkedin",
    handle: "zubariel",
  },
};

export function redirectFor(hostname: string): RedirectTarget | null {
  const host = hostname.toLowerCase().replace(/^www\./, "");
  const [sub, ...rest] = host.split(".");
  if (rest.join(".") !== "zubs.me" && rest.join(".") !== "localhost")
    return null;
  return REDIRECTS[sub] ?? null;
}
