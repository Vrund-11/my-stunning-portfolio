import { ExternalLink } from "lucide-react";
import { projects } from "@/data/portfolio";
import { Reveal, Section } from "./Section";

export function Projects() {
  return (
    <Section id="projects" eyebrow="My work" title="Projects.">
      <Reveal>
        <p className="mb-12 max-w-3xl text-base leading-relaxed text-muted-foreground">
          Systems I designed and shipped end to end — monorepo SaaS platforms, hybrid ML
          classifiers and voice-driven AI tooling. Each one describes the real architecture behind
          it.
        </p>
      </Reveal>

      <div className="grid gap-8 lg:grid-cols-3">
        {projects.map((p, i) => (
          <Reveal key={p.name} delay={i * 0.1}>
            <article className="flex h-full flex-col rounded-3xl glass-card p-6 card-3d">
              <p className="text-xs uppercase tracking-widest text-muted-foreground">{p.period}</p>
              <h3 className="mt-3 text-2xl font-black">
                <span className="text-gradient">{p.name}</span>
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{p.summary}</p>

              <ul className="mt-5 space-y-3 border-t border-border pt-5">
                {p.highlights.map((h) => (
                  <li key={h} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              <ul className="mt-6 flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <li key={t} className="chip">
                    #{t}
                  </li>
                ))}
              </ul>

              {p.link && (
                <a
                  href={p.link}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
                >
                  Live demo <ExternalLink className="size-4" />
                </a>
              )}
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
