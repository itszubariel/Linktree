import { redirectFor } from "./src/data/redirects";

export const config = {
  matcher: [
    "/",
    "/((?!api|assets|images|_next/static|_next/image|favicon.ico|favicon-.*|apple-touch-icon.png|robots.txt|sitemap.xml|.*\\.(?:png|jpg|jpeg|ico|svg|webp|json|txt|xml)$).*)",
  ],
};

const BOT_PATTERNS = [
  "discordbot",
  "twitterbot",
  "facebookexternalhit",
  "linkedinbot",
  "slackbot",
  "telegrambot",
  "whatsapp",
  "redditbot",
  "embedly",
  "pinterestbot",
  "skypeuripreview",
  "iframely",
  "mastodon",
  "cardyb",
  "vkshare",
];

export default function middleware(request: Request) {
  const ua = request.headers.get("user-agent")?.toLowerCase() || "";
  const isBot = BOT_PATTERNS.some((bot) => ua.includes(bot));

  if (!isBot) {
    return;
  }

  const url = new URL(request.url);
  const target = redirectFor(url.hostname);
  if (target) return Response.redirect(target.to, 301);
  const redirectUrl = new URL("/api/meta", request.url);
  redirectUrl.searchParams.set("path", url.pathname);

  return Response.redirect(redirectUrl, 307);
}
