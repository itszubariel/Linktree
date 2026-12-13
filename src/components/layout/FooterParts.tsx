import { Link } from "react-router-dom";
import { IS_WIKI_HOST } from "../../pages/wikis/wikiContent";
import { NUMBERS } from "./footer-data";

export function Numbers() {
  return (
    <div className="ft-nums">
      <span className="mono ft-kick">// by the numbers</span>
      {NUMBERS.map((x) => (
        <p key={x.label} className="ft-num">
          <b>{x.n}</b> <span>{x.label}</span>
        </p>
      ))}
    </div>
  );
}

export function PageLink({
  to,
  children,
  className,
}: {
  to: string;
  children: React.ReactNode;
  className?: string;
}) {
  return IS_WIKI_HOST ? (
    <a href={`https://zubs.me${to}`} className={className}>
      {children}
    </a>
  ) : (
    <Link to={to} className={className}>
      {children}
    </Link>
  );
}
