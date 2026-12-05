import { Link } from "react-router-dom";

export function Hero() {
  return (
    <section id="home" className="hero" style={{ paddingBottom: "2rem" }}>
      <h1
        className="rise"
        style={{
          animationDelay: "0.05s",
          marginBottom: "1rem",
          marginTop: "6rem",
        }}
      >
        Hi, I'm <span className="gradient-word">Zubariel</span>
        <br />
      </h1>

      <p className="hero-sub rise" style={{ animationDelay: "0.1s" }}>
        Currently studying CS at uni. I make bots, web apps, tools, and pretty
        much whatever else I get into.
      </p>

      <div
        className="hero-actions rise"
        style={{ animationDelay: "0.15s", marginBottom: "0" }}
      >
        <Link to="/portfolio" className="btn btn-primary">
          View my portfolio <i className="fa-solid fa-arrow-right" />
        </Link>
        <Link to="/projects" className="btn btn-ghost">
          Browse projects
        </Link>
      </div>
    </section>
  );
}
