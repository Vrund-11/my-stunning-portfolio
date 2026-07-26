import { useInView } from "react-intersection-observer";
import MotionWrapper from "@/components/motion-wrapper";
import SectionHeader from "@/components/section-header";
import { TECH_STACKS } from "@/data/site";

const TechStackSection = () => {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section ref={ref} className="dk-safe-x-padding dk-section-distance">
      <SectionHeader
        title="Technology Stack"
        description="I am concerned about security and performance for my clients. That's why I always keep updating and use the best technologies in a product."
        inViewport={inView}
        className="text-center"
        animate
      />
      <div className="flex items-center justify-center mt-12">
        <div className="flex flex-row gap-[50px] max-w-[864px] flex-wrap justify-center items-center">
          {TECH_STACKS.map((item, index) => (
            <div key={item.name} className="relative h-full">
              <MotionWrapper
                className="flex justify-center items-center size-[100px]"
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <a href={item.siteUrl} target="_blank" rel="noreferrer" title={`Figure out about ${item.name}`}>
                  <span className={`${item.color} **:size-20 lg:**:size-[100px]`}>
                    {item.icon}
                    <span className="sr-only">{item.name} Technology</span>
                  </span>
                </a>
              </MotionWrapper>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStackSection;
