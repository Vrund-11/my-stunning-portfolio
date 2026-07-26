import { createFileRoute } from "@tanstack/react-router";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import HeroSection from "@/components/home/hero-section";
import TechStackSection from "@/components/home/tech-stack-section";
import ExperienceSection from "@/components/home/experience-section";
import MyLatestProjectSection from "@/components/home/my-latest-project-section";
import LetsConnectSection from "@/components/home/lets-connect-section";
import QuoteSection from "@/components/home/quote-section";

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
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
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
          sameAs: ["https://github.com/Vrund-11", "https://www.linkedin.com/in/vrund-upadhyay"],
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
    <>
      <Navbar />
      <div className="dk-safe-layout">
        <HeroSection />
        <TechStackSection />
        <ExperienceSection />
        <MyLatestProjectSection />
        <LetsConnectSection />
        <QuoteSection />
        <Footer />
      </div>
    </>
  );
}
