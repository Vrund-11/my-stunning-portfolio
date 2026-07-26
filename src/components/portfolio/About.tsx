import { Database, Gauge, ShieldCheck, Workflow } from "lucide-react";
import { profile, services, skillGroups } from "@/data/portfolio";
import { Reveal, Section } from "./Section";

const icons = [Workflow, Database, Gauge, ShieldCheck];

export function About() {
  return (
    <>
      <Section id="about" eyebrow="Introduction" title="Overview.">
        <Reveal>
          <p className="max-w-3xl text-base leading-relaxed text-muted-foreground">
            {profile.about}
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => {
            const Icon = icons[i % icons.length];
            return (
              <Reveal key={s.title} delay={i * 0.1}>
                <div className="h-full rounded-3xl p-[1px] glow-ring">
                  <div className="flex h-full flex-col items-start gap-4 rounded-3xl bg-card p-6 card-3d">
                    <span className="grid size-12 place-items-center rounded-2xl bg-secondary text-primary">
                      <Icon className="size-6" />
                    </span>
                    <h3 className="text-lg font-bold">{s.title}</h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">{s.description}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Section>

      <Section id="skills" eyebrow="What I work with" title="Skills & tooling.">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((g, i) => (
            <Reveal key={g.title} delay={i * 0.06}>
              <div className="h-full rounded-3xl glass-card p-6 card-3d">
                <h3 className="text-base font-bold text-gradient">{g.title}</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {g.items.map((item) => (
                    <li key={item} className="chip">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}
