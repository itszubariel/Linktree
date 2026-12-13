import type { ReactNode } from "react";
import { CountUp, Lines } from "../../lib/fx";
import { HeroScene } from "../../themes";

interface Stat {
  value: number | string;
  label: string;
}

export function BigHero({
  kicker,
  lines,
  sub,
  stats,
  children,
}: {
  kicker: string;
  lines: ReactNode[];
  sub?: ReactNode;
  stats?: Stat[];
  children?: ReactNode;
}) {
  return (
    <section className="bh">
      <HeroScene />
      <div className="bh-meta rise">
        <span className="mono bh-kicker">
          <span className="pulse-dot" /> {kicker}
        </span>
        {stats && (
          <span className="bh-stats">
            {stats.map((s) => (
              <span key={s.label} className="bh-stat">
                <CountUp value={String(s.value)} />
                <span className="mono">{s.label}</span>
              </span>
            ))}
          </span>
        )}
      </div>

      <h1 className="bh-title">
        <Lines lines={lines} delay={0.05} step={0.1} />
      </h1>

      {(sub || children) && (
        <div className="bh-foot">
          {sub && (
            <p className="bh-sub rise" style={{ animationDelay: "0.35s" }}>
              {sub}
            </p>
          )}
          {children}
        </div>
      )}
    </section>
  );
}
