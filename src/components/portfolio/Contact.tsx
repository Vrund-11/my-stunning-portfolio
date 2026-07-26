import { Github, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { profile } from "@/data/portfolio";
import { Reveal, Section } from "./Section";
import { StarField } from "./StarField";

const contacts = [
  { icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
  { icon: Phone, label: "Phone", value: profile.phone, href: `tel:+919978803941` },
  { icon: MapPin, label: "Location", value: profile.location, href: null },
  { icon: Github, label: "GitHub", value: "Vrund-11", href: profile.github },
  { icon: Linkedin, label: "LinkedIn", value: "vrund-upadhyay", href: profile.linkedin },
];

export function Contact() {
  return (
    <div className="relative overflow-hidden">
      <StarField count={60} />
      <Section id="contact" eyebrow="Get in touch" title="Let's build something.">
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-center">
          <Reveal>
            <div className="rounded-4xl glass-card p-8">
              <p className="text-base leading-relaxed text-muted-foreground">
                I'm currently building backend systems across two internships and open to backend
                engineering roles, freelance API work and collaborations. The fastest way to reach
                me is email.
              </p>
              <ul className="mt-8 space-y-3">
                {contacts.map((c) => {
                  const Row = (
                    <span className="flex items-center gap-4">
                      <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-secondary text-primary">
                        <c.icon className="size-5" />
                      </span>
                      <span>
                        <span className="block text-xs uppercase tracking-widest text-muted-foreground">
                          {c.label}
                        </span>
                        <span className="block text-sm font-semibold">{c.value}</span>
                      </span>
                    </span>
                  );
                  return (
                    <li key={c.label}>
                      {c.href ? (
                        <a
                          href={c.href}
                          target={c.href.startsWith("http") ? "_blank" : undefined}
                          rel="noreferrer"
                          className="block rounded-2xl p-2 transition-colors hover:bg-secondary/60"
                        >
                          {Row}
                        </a>
                      ) : (
                        <div className="p-2">{Row}</div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="relative mx-auto grid aspect-square w-full max-w-sm place-items-center">
              <div className="absolute inset-8 rounded-full bg-primary/20 blur-3xl" />
              <div className="absolute inset-0 rounded-full border border-border spin-slow">
                <span className="absolute left-1/2 top-0 size-3 -translate-x-1/2 rounded-full glow-ring" />
              </div>
              <div className="absolute inset-10 rounded-full border border-border spin-slow">
                <span className="absolute bottom-0 left-1/2 size-2.5 -translate-x-1/2 rounded-full bg-accent" />
              </div>
              <div className="relative grid size-32 place-items-center rounded-full glow-ring text-center text-sm font-black uppercase tracking-widest text-primary-foreground float-slow">
                Vrund
                <br />
                Upadhyay
              </div>
            </div>
          </Reveal>
        </div>
      </Section>

      <footer className="relative border-t border-border py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 text-xs text-muted-foreground sm:flex-row">
          <p>
            © {new Date().getFullYear()} {profile.name} · {profile.role}
          </p>
          <p>Node.js · Express 5 · PostgreSQL · Redis</p>
        </div>
      </footer>
    </div>
  );
}
