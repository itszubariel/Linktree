import { Hero } from "../components/Hero";
import { LinkGrid } from "../components/LinkGrid";
import { Seo } from "../components/Seo";

export function Linktree() {
  return (
    <main>
      <Seo
        title="@_zubr.l"
        ogTitle="Linktree"
        description="Hi, I'm Zubariel. My portfolio, projects, wikis, and everywhere else you can find me."
        keywords="Zubariel, developer, portfolio, projects, links"
      />
      <Hero />
      <LinkGrid />
    </main>
  );
}
