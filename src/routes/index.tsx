import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/portfolio/Navbar";
import { Hero } from "@/components/portfolio/Hero";
import { About } from "@/components/portfolio/About";
import { Experience } from "@/components/portfolio/Experience";
import { Projects } from "@/components/portfolio/Projects";
import { Contact } from "@/components/portfolio/Contact";

const title = "Vrund Upadhyay — Backend Developer Portfolio";
const description =
  "Backend developer in Ahmedabad building Node.js, Express 5, PostgreSQL and Redis systems: API architecture, schema design, caching and security hardening.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: "Vrund Upadhyay",
          jobTitle: "Backend Developer",
          email: "mailto:vrundupadhyay1103@gmail.com",
          address: { "@type": "PostalAddress", addressLocality: "Ahmedabad", addressCountry: "IN" },
          sameAs: [
            "https://github.com/Vrund-11",
            "https://www.linkedin.com/in/vrund-upadhyay",
          ],
          alumniOf: "Silver Oak University",
          knowsAbout: ["Node.js", "Express.js", "PostgreSQL", "Redis", "Prisma ORM", "TypeScript"],
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="relative overflow-x-hidden bg-background">
      <Navbar />
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Contact />
    </main>
  );
}
