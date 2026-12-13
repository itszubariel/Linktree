import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Seo } from "../../components/layout/Seo";
import { highlight, type SnippetLang } from "../../lib/highlight";

export interface SnippetTag {
  icon: string;
  label: string;
}

export interface SnippetFile {
  name: string;
  lang: SnippetLang;
  code: string;
}

export interface SnippetInfoCard {
  head: string;
  body: string;
}

export interface SnippetDoc {
  slug: string;
  head: string;
  word: string;
  tail: string;
  badge: string;
  tags: SnippetTag[];
  subtitle: string;
  info: SnippetInfoCard[];
  files: SnippetFile[];
  prev?: { label: string; to: string };
  next?: { label: string; to: string };
}

function renderInline(text: string) {
  const parts = text.split("`");
  return parts.map((part, i) =>
    i % 2 === 1 ? (
      <code className="subtitle-code" key={i}>
        {part}
      </code>
    ) : (
      <span key={i}>{part}</span>
    ),
  );
}

const EXT: Record<string, string> = {
  html: "fa-brands fa-html5",
  css: "fa-brands fa-css3-alt",
  js: "fa-brands fa-js",
  java: "fa-brands fa-java",
  json: "fa-solid fa-code",
};

function fileIcon(name: string) {
  const ext = name.split(".").pop() ?? "";
  return EXT[ext] ?? "fa-regular fa-file-code";
}

export function SnippetDocShell({ doc }: { doc: SnippetDoc }) {
  const [active, setActive] = useState(0);
  const [copied, setCopied] = useState(false);
  const navigate = useNavigate();

  const file = doc.files[active];
  const docTitle = `${doc.head}${doc.word}${doc.tail}`;
  const lines = file.code.split("\n").length;

  async function copy() {
    try {
      await navigator.clipboard.writeText(file.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (t && t.closest("input, textarea, [contenteditable]")) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === "ArrowLeft" && doc.prev) navigate(doc.prev.to);
      if (e.key === "ArrowRight" && doc.next) navigate(doc.next.to);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [doc, navigate]);

  return (
    <main className="sd" key={doc.slug}>
      <Seo
        title={`Zubariel | ${docTitle}`}
        ogTitle={docTitle}
        description={doc.subtitle.replace(/`/g, "")}
      />

      <div className="sd-grid">
        <aside className="sd-side">
          <Link to="/snippet" className="sd-back mono">
            <i className="fa-solid fa-arrow-left" /> all snippets
          </Link>

          <div className="sd-meta mono">
            <span className="sd-badge">{doc.badge}</span>
            {doc.tags.map((t) => (
              <span key={t.label}>
                {t.icon && <i className={t.icon} />} {t.label}
              </span>
            ))}
          </div>

          <h1 className="sd-title">
            <span className="sd-title-line">{doc.head}</span>
            <span className="sd-title-line sd-title-word">
              {doc.word}
              {doc.tail}
            </span>
          </h1>

          <p className="sd-sub">{renderInline(doc.subtitle)}</p>

          <ol className="sd-notes">
            {doc.info.map((card, i) => (
              <li key={card.head}>
                <span className="sd-note-n mono">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h4 className="mono">{card.head.replace(/^\/\/\s*/, "")}</h4>
                  <p>{renderInline(card.body)}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="sd-files">
            <span className="sd-files-kick mono">
              {doc.files.length} file{doc.files.length === 1 ? "" : "s"}
            </span>
            {doc.files.map((f, i) => (
              <button
                key={f.name}
                className={`sd-file mono${i === active ? " on" : ""}`}
                onClick={() => {
                  setActive(i);
                  setCopied(false);
                }}
              >
                <i className={fileIcon(f.name)} />
                <span>{f.name}</span>
                <span className="sd-file-n">
                  {f.code.split("\n").length} lines
                </span>
              </button>
            ))}
          </div>
        </aside>

        <section className="sd-editor" aria-label="Code">
          <div className="sd-bar">
            <div className="sd-dots" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <div className="sd-tabs" role="tablist">
              {doc.files.map((f, i) => (
                <button
                  key={f.name}
                  role="tab"
                  aria-selected={i === active}
                  className={`sd-tab mono${i === active ? " on" : ""}`}
                  onClick={() => {
                    setActive(i);
                    setCopied(false);
                  }}
                >
                  {f.name}
                </button>
              ))}
            </div>
            <button
              className={`sd-copy mono${copied ? " done" : ""}`}
              onClick={copy}
            >
              <i
                className={copied ? "fa-solid fa-check" : "fa-regular fa-copy"}
              />
              {copied ? "copied!" : "copy"}
            </button>
          </div>

          <div className="sd-code" key={file.name}>
            <pre className="sd-gutter mono" aria-hidden="true">
              {Array.from({ length: lines }, (_, i) => i + 1).join("\n")}
            </pre>
            <pre className="sd-pre">
              <code>{highlight(file.code, file.lang)}</code>
            </pre>
          </div>

          <div className="sd-status mono">
            <span>{file.lang}</span>
            <span>{lines} lines</span>
            <span>utf-8</span>
            <span className="sd-status-r">
              <kbd>←</kbd>
              <kbd>→</kbd> to flip
            </span>
          </div>
        </section>
      </div>

      <nav className="sd-nav" aria-label="More snippets">
        {doc.prev ? (
          <Link to={doc.prev.to} className="sd-nav-a">
            <span className="mono">
              <i className="fa-solid fa-arrow-left" /> previous
            </span>
            <strong>{doc.prev.label}</strong>
          </Link>
        ) : (
          <span />
        )}
        {doc.next ? (
          <Link to={doc.next.to} className="sd-nav-a next">
            <span className="mono">
              next <i className="fa-solid fa-arrow-right" />
            </span>
            <strong>{doc.next.label}</strong>
          </Link>
        ) : (
          <span />
        )}
      </nav>
    </main>
  );
}
