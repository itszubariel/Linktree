import { Link } from "react-router-dom";
import { themeDef, useSeason } from "../../themes";
import { SantaHat } from "../../themes";
import { LocalTime, Marquee, SpinBadge, SplitText } from "../../lib/fx";

const TICKER_A = [
  "discord bots",
  "web apps",
  "developer tools",
  "public apis",
  "language tooling",
  "mods",
];
const TICKER_B = [
  "rust",
  "typescript",
  "react",
  "open source",
  "self-taught",
  "cs student",
  "press ? for secrets",
];

export function Hero() {
  const season = useSeason();
  const hi = themeDef(season)?.hello() ?? "Hi, I'm";
  return (
    <>
      <section id="home" className="hx">
        <div className="hx-top rise" style={{ animationDelay: "0s" }}>
          <span className="hx-status">
            <span className="pulse-dot" />
            <span className="mono">
              it's <LocalTime /> in sydney
            </span>
          </span>
          <span className="hx-coord mono">33.87° S · 151.21° E</span>
        </div>

        <h1 className="hx-title">
          <span className="hx-hi">
            <SplitText key={hi} text={hi} delay={0.05} step={0.035} />
          </span>
          <span className="hx-name fx-repel" data-cursor="big">
            <SplitText text="Zubariel" delay={0.25} step={0.06} />
            <SantaHat className="hat-name" />
          </span>
        </h1>

        <div className="hx-bottom">
          <p className="hx-sub rise" style={{ animationDelay: "0.8s" }}>
            CS student and founder of{" "}
            <a
              href="https://zerogrove.com"
              target="_blank"
              rel="noreferrer"
              style={{ color: "var(--txt)", textDecoration: "underline" }}
            >
              Zerogrove
            </a>
            . I make bots, web apps, tools, and pretty much whatever else I get
            into.
          </p>

          <div className="hx-actions rise" style={{ animationDelay: "0.9s" }}>
            <Link to="/portfolio" className="btn btn-primary">
              View my portfolio <i className="fa-solid fa-arrow-right" />
            </Link>
            <Link to="/projects" className="btn btn-ghost">
              Browse projects
            </Link>
          </div>

          <div className="hx-badge rise" style={{ animationDelay: "1s" }}>
            <SpinBadge
              text="scroll down · scroll down · scroll down · "
              onClick={() =>
                document
                  .getElementById("explore")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            />
          </div>
        </div>
      </section>

      <div className="fx-cross">
        <Marquee items={TICKER_A} className="fx-cross-a" />
        <Marquee items={TICKER_B} reverse className="fx-cross-b" />
      </div>
    </>
  );
}
