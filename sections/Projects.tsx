import type { ComponentType } from "react";
import { ArrowUpRight } from "lucide-react";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import { BusyworkVisual, FrontDeskVisual, PaperTrailVisual } from "@/components/ProjectVisuals";
import { CONCEPTS, PROJECTS, type ConceptId } from "@/lib/data";

const VISUALS: Record<ConceptId, ComponentType> = {
  busywork: BusyworkVisual,
  "paper-trail": PaperTrailVisual,
  "front-desk": FrontDeskVisual,
};

export default function Projects() {
  return (
    <section id="projects" className="py-24 md:py-32">
      <Container>
        <SectionHeading
          index="02"
          eyebrow="Work"
          title={
            <>
              Try the work, <span className="text-muted">don&apos;t just look at it.</span>
            </>
          }
          description="Play with the demos, then open the finished projects."
        />

        {/* Sheets stack while scrolling, only when the whole sheet fits on screen */}
        <div className="space-y-6">
          {CONCEPTS.map((c, i) => {
            const Visual = VISUALS[c.id];
            return (
              <article
                key={c.id}
                style={{ top: `${92 + i * 20}px` }}
                className="grid gap-8 rounded-[2rem] border border-line-strong bg-surface-2 p-5 shadow-[0_-20px_50px_-30px_rgb(0_0_0/0.6)] md:p-10 lg:min-h-[540px] lg:grid-cols-[0.8fr_1.2fr] lg:gap-12 [@media(min-width:1024px)_and_(min-height:700px)]:sticky"
              >
                <div className="flex flex-col">
                  <h3 className="font-display text-4xl font-semibold tracking-tight md:text-5xl">{c.title}</h3>
                  <p className="mt-4 text-xl leading-snug">{c.tagline}</p>
                  <p className="mt-4 leading-relaxed text-muted">{c.description}</p>
                </div>
                <div className="min-h-[420px] [&>div]:min-h-[420px]">
                  <Visual />
                </div>
              </article>
            );
          })}
        </div>

        <Reveal className="mt-20">
          <h3 className="font-display text-2xl font-semibold tracking-tight">Finished projects</h3>
          <ul className="mt-5 divide-y divide-line border-y border-line">
            {PROJECTS.map((p) => (
              <li key={p.title}>
                <a
                  href={p.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group grid grid-cols-[1fr_auto] items-center gap-x-8 gap-y-1 py-5 md:grid-cols-[200px_1fr_auto_auto]"
                >
                  <span className="font-display text-xl font-medium tracking-tight">{p.title}</span>
                  <span className="col-start-1 text-sm text-muted md:col-start-auto md:text-base">{p.description}</span>
                  <span className="hidden font-mono text-xs text-muted md:block">{p.tech}</span>
                  <ArrowUpRight className="col-start-2 row-start-1 size-5 text-muted transition-colors group-hover:text-fg md:col-start-auto md:row-start-auto" />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}
