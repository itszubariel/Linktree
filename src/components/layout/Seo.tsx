import { useEffect } from "react";

const SITE_NAME = "Zubariel";
const OG_IMAGE = "https://zubs.me/images/1pfp.jpg";
const THEME_COLOR = "#fffffe";
const AUTHOR = "Zubariel";
const DEFAULT_DESCRIPTION =
  "Hi, I'm Zubariel. My portfolio, projects, wikis, and everywhere else you can find me.";

export const META_KEYS = {
  description: "description",
  ogTitle: "og:title",
  ogDescription: "og:description",
  keyword: "keywords",
};

function setMeta(attr: "name" | "property", key: string, content: string) {
  let el = document.head.querySelector(
    `meta[${attr}="${key}"]`,
  ) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function setCanonical(href: string) {
  let el = document.head.querySelector(
    'link[rel="canonical"]',
  ) as HTMLLinkElement | null;
  if (!el) {
    el = document.createElement("link");
    el.rel = "canonical";
    document.head.appendChild(el);
  }
  el.href = href;
}

interface SeoProps {
  title: string;
  ogTitle?: string;
  description?: string;
  ogDescription?: string;
  keywords?: string;
}

export function Seo({
  title,
  ogTitle,
  description = DEFAULT_DESCRIPTION,
  ogDescription,
  keywords,
}: SeoProps) {
  const og = ogTitle || title;
  useEffect(() => {
    document.title = title;

    setMeta("property", META_KEYS.ogTitle, og);
    setMeta("property", "og:type", "website");
    setMeta("property", "og:image", OG_IMAGE);
    const url = `${window.location.origin}${window.location.pathname}`;
    setMeta("property", "og:url", url);
    setCanonical(url);
    setMeta("name", "twitter:card", "summary");
    setMeta("name", "twitter:title", og);
    setMeta("name", "twitter:description", ogDescription || description);
    setMeta("name", "twitter:image", OG_IMAGE);
    setMeta("property", "og:site_name", SITE_NAME);
    setMeta("name", META_KEYS.description, description);
    setMeta("property", META_KEYS.ogDescription, ogDescription || description);
    setMeta("name", META_KEYS.keyword, keywords || "");
    setMeta("name", "author", AUTHOR);
    setMeta("name", "theme-color", THEME_COLOR);
  }, [title, og, description, ogDescription, keywords]);

  return null;
}
