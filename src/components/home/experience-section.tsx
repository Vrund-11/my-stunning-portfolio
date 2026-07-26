import { useInView } from "react-intersection-observer";
import MotionWrapper from "@/components/motion-wrapper";
import SectionHeader from "@/components/section-header";
import { experiences, education, skillGroups, profile } from "@/data/portfolio";

const ExperienceSection = () => {
  const { ref, inView } = useInView({ threshold: 0.05, triggerOnce: true });

  return (
    <section ref={ref} className="dk-safe-x-padding dk-section-distance" aria-label="Experience Section">
      <SectionHeader
        title="Experience & Skills"
        description={profile.about}
        inViewport={inView}
        className="text-center"
        animate
      />

      <div className="mt-[50px] grid grid-cols-1 gap-[26px]">
        {experiences.map((exp, index) => (
          <MotionWrapper
            key={exp.company}
            className="bg-gray rounded-[36px] p-6 md:p-[36px]"
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 * index }}
          >
            <div className="flex flex-col gap-1 md:flex-row md:items-center md:justify-between">
              <h3 className="text-xl font-bold md:text-2xl font-montserrat">
                {exp.title} · <span className="dk-gradient-text">{exp.company}</span>
              </h3>
              <p className="text-sm font-medium md:text-base text-accent2">
                {exp.period} · {exp.location}
              </p>
            </div>
            <ul className="mt-4 space-y-3 list-disc list-outside pl-5">
              {exp.points.map((point) => (
                <li key={point} className="text-sm font-medium md:text-base text-accent">
                  {point}
                </li>
              ))}
            </ul>
          </MotionWrapper>
        ))}
      </div>

      <div className="mt-[26px] grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-[26px]">
        {skillGroups.map((group, index) => (
          <MotionWrapper
            key={group.title}
            className="bg-gray rounded-[36px] p-6"
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.05 * index }}
          >
            <h3 className="text-lg font-bold md:text-xl font-montserrat dk-gradient-text">{group.title}</h3>
            <div className="flex flex-wrap gap-2 mt-4">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="px-3 py-1 text-sm font-medium bg-white rounded-full text-accent"
                >
                  {item}
                </span>
              ))}
            </div>
          </MotionWrapper>
        ))}
      </div>

      <div className="mt-[26px] grid grid-cols-1 md:grid-cols-2 gap-[26px]">
        {education.map((item, index) => (
          <MotionWrapper
            key={item.title}
            className="bg-gray rounded-[36px] p-6"
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.05 * index }}
          >
            <h3 className="text-lg font-bold md:text-xl font-montserrat">{item.title}</h3>
            <p className="mt-2 text-sm font-medium md:text-base text-accent2">
              {item.org} · {item.period}
            </p>
          </MotionWrapper>
        ))}
      </div>
    </section>
  );
};

export default ExperienceSection;
