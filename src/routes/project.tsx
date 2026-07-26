import { createFileRoute } from "@tanstack/react-router";
import { BsGithub } from "react-icons/bs";
import { IoMdOpen } from "react-icons/io";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import SectionHeader from "@/components/section-header";
import MotionWrapper from "@/components/motion-wrapper";
import { projects } from "@/data/portfolio";
import { PROJECT_IMAGES } from "@/data/site";

const title = "Projects — Vrund Upadhyay, Backend Developer";
const description =
  "Backend projects by Vrund Upadhyay: Postik Aahar multi-tenant restaurant SaaS, Coologs hybrid log classifier and Talk2Hire AI interviewer.";

export const Route = createFileRoute("/project")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProjectPage,
});

function ProjectPage() {
  return (
    <>
      <Navbar />
      <div className="dk-safe-layout">
        <section className="dk-safe-x-padding mt-10 mb-[172px]">
          <SectionHeader
            title="Projects"
            description="Systems I have designed and shipped end to end — schemas, APIs, caches and integrations."
            className="text-center"
            animate
          />
          <div className="mt-[50px] grid grid-cols-1 xl:grid-cols-2 gap-[26px]">
            {projects.map((project, index) => (
              <MotionWrapper
                key={project.name}
                className="bg-gray rounded-[36px] p-6 md:p-[36px]"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="bg-white rounded-[25px] p-4 overflow-hidden">
                  <img
                    className="object-contain w-full h-auto"
                    src={PROJECT_IMAGES[project.name]}
                    alt={`${project.name} project illustration`}
                    width={441}
                    height={261}
                    loading="lazy"
                  />
                </div>
                <h2 className="mt-6 text-2xl font-bold font-montserrat dk-gradient-text">
                  {project.name}
                </h2>
                <p className="mt-1 text-sm font-medium text-accent2">{project.period}</p>
                <p className="mt-4 text-sm font-medium md:text-base text-accent">{project.summary}</p>
                <ul className="mt-4 space-y-2 list-disc list-outside pl-5">
                  {project.highlights.map((highlight) => (
                    <li key={highlight} className="text-sm font-medium text-accent">
                      {highlight}
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-2 mt-4">
                  {project.tags.map((tag) => (
                    <span key={tag} className="px-3 py-1 text-sm font-medium bg-white rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex flex-row gap-4 mt-6 text-3xl">
                  {project.link && (
                    <a
                      className="p-4 transition-all duration-300 ease-in-out bg-white rounded-2xl hover:text-white hover:bg-linear-to-r hover:from-primary hover:to-secondary"
                      href={project.link}
                      target="_blank"
                      rel="noreferrer"
                      title="Demo"
                    >
                      <IoMdOpen />
                    </a>
                  )}
                  <a
                    className="p-4 transition-all duration-300 ease-in-out bg-white rounded-2xl hover:text-white hover:bg-linear-to-r hover:from-primary hover:to-secondary"
                    href="https://github.com/Vrund-11"
                    target="_blank"
                    rel="noreferrer"
                    title="GitHub"
                  >
                    <BsGithub />
                  </a>
                </div>
              </MotionWrapper>
            ))}
          </div>
        </section>
        <Footer />
      </div>
    </>
  );
}
