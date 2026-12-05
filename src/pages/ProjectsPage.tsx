import type { CSSProperties } from "react";
import { projectGroups, type Project } from "../data/projects";
import { Seo } from "../components/Seo";

interface ProjectCardProps {
  project: Project;
  className?: string;
  style?: CSSProperties;
}

function ProjectCard({ project, className, style }: ProjectCardProps) {
  return (
    <article
      className={`project-card ${className || ""}`}
      style={style}
    >
      <div className="project-cover">
        <img src={project.image} alt={project.name} loading="lazy" />
      </div>

      <div className="project-body">
        <h3>{project.name}</h3>
        <p className="project-category">{project.category}</p>

        <p className="project-desc">{project.desc}</p>

        <div className="project-tech">
          {project.tech.map((t) => (
            <span key={t.label} className="tech-tag">
              <i className={t.icon} />
              {t.label}
            </span>
          ))}
        </div>

        <div className="project-actions">
          <a
            href={project.href}
            target={project.href.startsWith("http") ? "_blank" : undefined}
            rel={project.href.startsWith("http") ? "noreferrer" : undefined}
            className="btn btn-ghost project-view"
          >
            View Project
            <i className="fa-solid fa-arrow-up-right-from-square" />
          </a>
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="btn btn-ghost project-github"
              aria-label="GitHub repository"
            >
              <i className="fa-brands fa-github" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

interface SectionProps {
  kicker: string;
  title: string;
  count: number;
  items: Project[];
  staggered?: boolean;
}

function Section({
  kicker,
  title,
  count,
  items,
  staggered = true,
}: SectionProps) {
  return (
    <section className="section">
      <div className="section-head">
        <div>
          <p className="kicker">{kicker}</p>
          <h2>{title}</h2>
        </div>
        <span className="count">
          {String(count).padStart(2, "0")} project{count !== 1 ? "s" : ""}
        </span>
      </div>

      <div className="grid-projects">
        {items.map((p, i) => (
          <ProjectCard
            key={p.name}
            project={p}
            className={staggered ? "rise" : undefined}
            style={
              staggered ? { animationDelay: `${(i % 6) * 0.04}s` } : undefined
            }
          />
        ))}
      </div>
    </section>
  );
}

export function ProjectsPage() {
  const total = new Set(
    projectGroups.flatMap((g) => g.items.map((p) => p.name)),
  ).size;

  return (
    <main>
      <Seo
        title="Zubariel | Projects"
        ogTitle="Projects"
        description="Everything I've built or contributed to, from bots and web apps to tools, mods, and games."
        keywords="Zubariel, projects, developer, Rust, TypeScript, Discord bots, open source"
      />
      <section className="page-hero">
        <p className="kicker">// what I've built</p>
        <h1>
          My Projects &amp; <span className="gradient-word">Contributions</span>
        </h1>
        <p className="page-hero-sub">
          {total} things I've built, contributed to, or written, from a
          scripting language and a Rust kernel to bots, apps, mods, and a few
          games along the way.
        </p>
      </section>

      {projectGroups.map((g) => (
        <Section
          key={g.id}
          kicker={g.kicker}
          title={g.title}
          count={g.items.length}
          items={g.items}
        />
      ))}
    </main>
  );
}
