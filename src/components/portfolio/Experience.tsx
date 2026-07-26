import { Briefcase } from "lucide-react";
import { education, experiences } from "@/data/portfolio";
import { Reveal, Section } from "./Section";

export function Experience() {
  return (
    <>
      <Section id="experience" eyebrow="What I have done so far" title="Work experience.">
        <div className="relative">
          <div className="absolute left-5 top-2 hidden h-full w-px bg-gradient-to-b from-primary via-accent to-transparent sm:block" />
          <div className="space-y-8">
            {experiences.map((exp, i) => (
              <Reveal key={exp.company} delay={i * 0.08}>
                <div className="relative sm:pl-16">
                  <span className="absolute left-0 top-6 hidden size-10 place-items-center rounded-full glow-ring text-primary-foreground sm:grid">
                    <Briefcase className="size-5" />
                  </span>
                  <div className="rounded-3xl glass-card p-6 sm:p-8">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div>
                        <h3 className="text-xl font-bold">{exp.title}</h3>
                        <p className="text-sm font-semibold text-primary">{exp.company}</p>
                      </div>
                      <div className="text-right text-xs uppercase tracking-widest text-muted-foreground">
                        <p>{exp.period}</p>
                        <p>{exp.location}</p>
                      </div>
                    </div>
                    <ul className="mt-5 space-y-3">
                      {exp.points.map((p) => (
                        <li
                          key={p}
                          className="flex gap-3 text-sm leading-relaxed text-muted-foreground"
                        >
                          <span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
                          <span>{p}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      <Section id="education" eyebrow="Background" title="Education & certifications.">
        <div className="grid gap-6 md:grid-cols-2">
          {education.map((e, i) => (
            <Reveal key={e.title} delay={i * 0.1}>
              <div className="h-full rounded-3xl glass-card p-6 card-3d">
                <p className="text-xs uppercase tracking-widest text-muted-foreground">
                  {e.period}
                </p>
                <h3 className="mt-3 text-lg font-bold">{e.title}</h3>
                <p className="mt-1 text-sm text-primary">{e.org}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}
