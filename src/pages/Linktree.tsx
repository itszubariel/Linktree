import { Hero } from "../components/home/Hero";
import { LinkGrid } from "../components/home/LinkGrid";
import { Seo } from "../components/layout/Seo";

export function Linktree() {
  return (
    <main>
      <Seo
        title="@_zubr.l"
        ogTitle="Zubariel (@_zubr.l)"
        description="Hi, I'm Zubariel. My portfolio, projects, wikis, and everywhere else you can find me."
        keywords="Zubariel, developer, portfolio, projects, links"
      />
      <Hero />
      <LinkGrid />
    </main>
  );
}
