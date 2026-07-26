import { motion } from "motion/react";
import { ArrowUpRight, Github, Linkedin, Mail, MapPin } from "lucide-react";
import heroImage from "@/assets/hero-3d.jpg";
import { profile, stats } from "@/data/portfolio";
import { StarField } from "./StarField";

export function Hero() {
  return (
    <section id="hero" className="relative min-h-screen overflow-hidden hero-surface pt-28">
      <StarField />

      <div className="relative mx-auto grid max-w-6xl gap-12 px-6 pb-20 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <div className="flex gap-6">
          <div className="mt-2 hidden flex-col items-center sm:flex">
            <span className="size-4 rounded-full glow-ring" />
            <span className="h-56 w-px bg-gradient-to-b from-primary to-transparent lg:h-72" />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <p className="chip">
              <MapPin className="size-3.5" /> {profile.location} · Open to backend roles
            </p>

            <h1 className="mt-6 text-5xl font-black leading-[1.05] sm:text-6xl lg:text-7xl">
              Hi, I'm <span className="text-gradient">{profile.firstName}</span>
            </h1>
            <p className="mt-4 text-2xl font-semibold text-muted-foreground sm:text-3xl">
              {profile.role}
            </p>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground">
              {profile.tagline}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-full glow-ring px-6 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.03]"
              >
                View my work <ArrowUpRight className="size-4" />
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-6 py-3 text-sm font-semibold transition-colors hover:bg-secondary"
              >
                <Mail className="size-4" /> Get in touch
              </a>
              <div className="flex items-center gap-2">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub profile"
                  className="grid size-11 place-items-center rounded-full border border-border bg-surface transition-colors hover:bg-secondary"
                >
                  <Github className="size-5" />
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn profile"
                  className="grid size-11 place-items-center rounded-full border border-border bg-surface transition-colors hover:bg-secondary"
                >
                  <Linkedin className="size-5" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="relative mx-auto w-full max-w-md"
        >
          <div className="absolute -inset-10 rounded-full bg-primary/25 blur-3xl" />
          <div className="relative overflow-hidden rounded-4xl glass-card float-slow">
            <img
              src={heroImage}
              alt="Isometric render of an API server and database stack with glowing service nodes"
              width={1024}
              height={1024}
              className="h-full w-full object-cover"
            />
          </div>
        </motion.div>
      </div>

      <div className="relative mx-auto grid max-w-6xl grid-cols-2 gap-4 px-6 pb-24 lg:grid-cols-4">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 + i * 0.08 }}
            className="rounded-3xl glass-card p-5 card-3d"
          >
            <p className="text-3xl font-black text-gradient">{s.value}</p>
            <p className="mt-1 text-xs uppercase tracking-widest text-muted-foreground">
              {s.label}
            </p>
          </motion.div>
        ))}
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-6 flex justify-center">
        <span className="grid h-11 w-7 place-items-start rounded-full border-2 border-border p-1">
          <span className="size-2 rounded-full bg-primary scroll-dot" />
        </span>
      </div>
    </section>
  );
}
