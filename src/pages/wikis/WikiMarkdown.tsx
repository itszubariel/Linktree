import { createElement, useMemo, type ReactNode } from "react";
import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeRaw from "rehype-raw";
import { Link } from "react-router-dom";
import { expandWikilinks, pageSlugs, slugify, wikiHref } from "./wikiContent";

interface WikiMarkdownProps {
  wiki: string;
  body: string;
}

function plainText(node: ReactNode): string {
  if (node == null || typeof node === "boolean") return "";
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(plainText).join("");
  if (typeof node === "object" && "props" in node) {
    return plainText(
      (node as { props?: { children?: ReactNode } }).props?.children,
    );
  }
  return "";
}

function headingId(children: ReactNode): string {
  return slugify(plainText(children));
}

export function WikiMarkdown({ wiki, body }: WikiMarkdownProps) {
  const slugs = useMemo(() => pageSlugs(wiki), [wiki]);
  const md = useMemo(() => expandWikilinks(body), [body]);

  const components = useMemo<Components>(
    () => ({
      h1: ({ node: _node, children }) =>
        createElement("h1", { id: headingId(children) }, children),
      h2: ({ node: _node, children }) =>
        createElement("h2", { id: headingId(children) }, children),
      h3: ({ node: _node, children }) =>
        createElement("h3", { id: headingId(children) }, children),
      h4: ({ node: _node, children }) =>
        createElement("h4", { id: headingId(children) }, children),
      h5: ({ node: _node, children }) =>
        createElement("h5", { id: headingId(children) }, children),
      h6: ({ node: _node, children }) =>
        createElement("h6", { id: headingId(children) }, children),
      a: ({ node: _node, href, children, ...rest }) => {
        if (href?.startsWith("WIKILINK-")) {
          const raw = decodeURIComponent(href.slice("WIKILINK-".length));
          const [target, anchor] = raw.split("#");
          const slug = slugify(target ?? "");
          if (!slug) return <a {...rest}>{children}</a>;
          if (slugs.has(slug)) {
            return (
              <Link
                to={`${wikiHref(wiki, slug)}${anchor ? `#${anchor.toLowerCase()}` : ""}`}
              >
                {children}
              </Link>
            );
          }
          return (
            <span
              className="wiki-redlink"
              title={`${target.trim()} doesn't exist yet`}
            >
              {children}
            </span>
          );
        }
        if (href?.startsWith("http")) {
          return (
            <a href={href} target="_blank" rel="noreferrer">
              {children}
            </a>
          );
        }
        return (
          <a href={href} {...rest}>
            {children}
          </a>
        );
      },
    }),
    [wiki, slugs],
  );

  return (
    <div className="wikimd">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeRaw]}
        components={components}
      >
        {md}
      </ReactMarkdown>
    </div>
  );
}
