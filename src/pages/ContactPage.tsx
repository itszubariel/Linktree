import { useState } from "react";
import type { FormEvent, ChangeEvent } from "react";
import { Seo } from "../components/Seo";
import { Lines, LocalTime } from "../lib/fx";

const EMAIL = "hi@zubs.me";

const SOCIALS = [
  { label: "GitHub", icon: "fa-brands fa-github", href: "https://github.zubs.me" },
  {
    label: "LinkedIn",
    icon: "fa-brands fa-linkedin-in",
    href: "https://linkedin.zubs.me",
  },
  { label: "Discord", icon: "fa-brands fa-discord", href: "https://discord.zubs.me" },
  {
    label: "Instagram",
    icon: "fa-brands fa-instagram",
    href: "https://insta.zubs.me",
  },
];

function sydneyHour() {
  return Number(
    new Intl.DateTimeFormat("en-AU", {
      timeZone: "Australia/Sydney",
      hour: "numeric",
      hourCycle: "h23",
    }).format(new Date()),
  );
}

const initial = { username: "", email: "", subject: "", message: "" };

export function ContactPage() {
  const [form, setForm] = useState(initial);
  const [copied, setCopied] = useState(false);
  const hour = sydneyHour();
  const asleep = hour < 8;

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  }

  const update =
    (field: keyof typeof initial) =>
    (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [field]: e.target.value }));

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const { username, email, subject, message } = form;
    const mailto = `mailto:${EMAIL}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(
      `Username: ${username}\nEmail: ${email}\n\nMessage:\n${message}`,
    )}`;
    window.location.href = mailto;
  }

  return (
    <main>
      <Seo
        title="Zubariel | Contact"
        ogTitle="Contact"
        description="Got a project, a question, or just want to say hi? Send me a message."
      />
      <section className="ct">
        <div className="ct-l">
          <p className="ct-kicker mono rise">
            <span className="pulse-dot" /> // reach out
          </p>
          <h1 className="ct-title">
            <Lines lines={["Say", <span className="pfx-dim">hello.</span>]} />
          </h1>
          <p className="ct-sub rise" style={{ animationDelay: "0.3s" }}>
            Have a project, a question, or just want to connect? My inbox is
            always open.
          </p>

          <button
            type="button"
            className="ct-mail rise"
            style={{ animationDelay: "0.4s" }}
            onClick={copyEmail}
            data-cursor="big"
          >
            <span className="ct-mail-addr">{EMAIL}</span>
            <span className="ct-mail-hint mono">
              {copied ? "copied ✓" : "click to copy"}
            </span>
          </button>

          <p className="ct-status mono rise" style={{ animationDelay: "0.5s" }}>
            it's <LocalTime /> for me, so I'm probably{" "}
            {asleep ? "asleep. I'll reply in the morning" : "awake"}.
          </p>

          <div className="ct-socials">
            {SOCIALS.map((so, i) => (
              <a
                key={so.href}
                href={so.href}
                target="_blank"
                rel="noreferrer"
                className="ct-social rise"
                style={{ animationDelay: `${0.55 + i * 0.05}s` }}
              >
                <i className={so.icon} />
                <span data-scramble>{so.label}</span>
                <i className="fa-solid fa-arrow-up-right ct-social-arrow" />
              </a>
            ))}
          </div>
        </div>

        <form className="ct-form" onSubmit={handleSubmit}>
            <label className="ct-field rise" style={{ animationDelay: "0.2s" }}>
              <span className="ct-label mono">
                <b>01</b> what's your name?
              </span>
              <input
                id="username"
                type="text"
                placeholder="Your name"
                required
                value={form.username}
                onChange={update("username")}
              />
            </label>
            <label className="ct-field rise" style={{ animationDelay: "0.28s" }}>
              <span className="ct-label mono">
                <b>02</b> where can I reach you?
              </span>
              <input
                id="email"
                type="email"
                placeholder="your@email.com"
                required
                value={form.email}
                onChange={update("email")}
              />
            </label>
            <label className="ct-field rise" style={{ animationDelay: "0.36s" }}>
              <span className="ct-label mono">
                <b>03</b> what's it about?
              </span>
              <input
                id="subject"
                type="text"
                placeholder="A project, a question, a hi"
                required
                value={form.subject}
                onChange={update("subject")}
              />
            </label>
            <label className="ct-field rise" style={{ animationDelay: "0.44s" }}>
              <span className="ct-label mono">
                <b>04</b> tell me more
              </span>
              <textarea
                id="message"
                rows={4}
                placeholder="Your message here..."
                required
                value={form.message}
                onChange={update("message")}
              />
            </label>
            <button
              type="submit"
              className="ct-send rise fx-magnet"
              style={{ animationDelay: "0.52s" }}
            >
              <span>Send it</span>
              <i className="fa-solid fa-paper-plane" />
            </button>
        </form>
      </section>
    </main>
  );
}
