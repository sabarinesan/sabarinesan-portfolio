import { FEATURED_PROJECTS } from "@/data/portfolio";
import { Container } from "@/components/layout/Container";
import { ProjectCarousel } from "@/components/ui/ProjectCarousel";

export function FeaturedProjects() {
  return (
    <section
      id="projects"
      className="scroll-mt-20 border-y border-border-subtle bg-surface-subtle py-16 sm:py-24"
    >
      <Container>
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium tracking-wide text-lava-600">
            {"// SELECTED WORK"}
          </p>
          <h2 className="mt-2.5 text-balance text-2xl font-semibold tracking-tight text-navy-900 sm:text-3xl">
            Featured Projects
          </h2>
          <p className="mt-3 text-base leading-7 text-slate-600">
            Production platforms, lakehouse migrations, and developer workflows
            built for reliability and clear downstream analytics.
          </p>
        </div>

        <ProjectCarousel projects={FEATURED_PROJECTS} />
      </Container>
    </section>
  );
}
