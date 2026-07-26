import { motion } from "motion/react";
import { useCallback } from "react";
import { useInView } from "react-intersection-observer";
import MotionWrapper from "@/components/motion-wrapper";
import { profile } from "@/data/portfolio";
import avatarSmile from "@/assets/3d/avatar-smile.jpg";
import zigZag from "@/assets/3d/zig-zag.webp";
import twistedTorus from "@/assets/3d/twisted-torus.webp";
import quadrilateral from "@/assets/3d/quadrilateral.webp";
import triangle from "@/assets/3d/triangle.webp";

const AnimatedImage = motion.img;

const HeroSection = () => {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  const getDecorativeImages = useCallback(() => {
    return [
      {
        className: "w-[140px] lg:w-[180px] lg:h-[120px] top-3 -left-16",
        src: zigZag,
        width: 180,
        height: 120,
        initial: { x: -100 },
        animate: inView ? { opacity: 1, x: 0 } : {},
        transition: { duration: 0.8 },
      },
      {
        className: "w-[110px] lg:w-[150px] lg:h-[140px] top-6 -right-12",
        src: twistedTorus,
        width: 150,
        height: 140,
        initial: { x: 100 },
        animate: inView ? { opacity: 1, x: 0 } : {},
        transition: { duration: 0.8 },
      },
      {
        className: "w-[130px] lg:w-[170px] lg:h-[170px] bottom-6 -left-14",
        src: quadrilateral,
        width: 170,
        height: 170,
        initial: { x: -100 },
        animate: inView ? { opacity: 1, x: 0 } : {},
        transition: { duration: 0.8 },
      },
      {
        className: "w-[192px] lg:w-[242px] lg:h-[202px] bottom-8 -right-24",
        src: triangle,
        width: 242,
        height: 202,
        initial: { x: 100 },
        animate: inView ? { opacity: 1, x: 0 } : {},
        transition: { duration: 0.8 },
      },
    ].map((item, index) => ({
      ...item,
      className: `absolute z-[1] h-auto ${item.className}`,
      initial: { ...item.initial, opacity: 0 },
      animate: { ...item.animate, opacity: inView ? 1 : 0 },
      transition: { ...item.transition, delay: 0.6 + index * 0.2 },
    }));
  }, [inView]);

  return (
    <section ref={ref} className="dk-safe-x-padding mt-10 mb-[172px]" aria-label="Hero Section">
      <div className="grid grid-flow-row gap-10 xl:grid-cols-2 xl:grid-flow-col xl:gap-0">
        <div className="flex flex-col items-center justify-center order-2 xl:items-start xl:order-1">
          <MotionWrapper
            as="p"
            className="font-montserrat font-bold text-2xl md:text-[28px] lg:text-[32px] text-accent mb-3 text-center xl:text-left"
          >
            Welcome to {profile.firstName}&apos;s Portfolio
          </MotionWrapper>
          <MotionWrapper
            as="h1"
            className="font-montserrat font-extrabold text-5xl md:text-[64px] md:leading-14 lg:text-[66px] lg:leading-[88px] dk-gradient-text mb-6 text-center xl:text-left"
          >
            {profile.role}
          </MotionWrapper>
          <MotionWrapper
            as="p"
            className="text-base font-medium text-center md:text-xl lg:text-2xl text-accent xl:text-left"
          >
            I&apos;m {profile.name}. A passionate {profile.role} based in {profile.location}.
          </MotionWrapper>
        </div>
        {/* illustration */}
        <div className="xl:order-2">
          <div className="relative flex items-center justify-center order-1 xl:justify-end">
            <div className="relative">
              <MotionWrapper className="relative w-[280px] h-[280px] md:w-[330px] md:h-[330px] lg:w-[480px] lg:h-[480px] bg-gray rounded-3xl overflow-clip">
                <AnimatedImage
                  className="w-[280px] h-[280px] md:w-[330px] md:h-[330px] lg:w-[480px] lg:h-[480px] absolute top-0 bottom-0 left-0 right-0 object-cover"
                  src={avatarSmile}
                  width={480}
                  height={480}
                  alt="3D illustration of Vrund Upadhyay waving with a laptop"
                  initial={{ opacity: 0.5, y: 500 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.2, duration: 1 }}
                />
              </MotionWrapper>
              {getDecorativeImages().map((item, index) => (
                <AnimatedImage
                  key={`decorative-image-${index.toString()}`}
                  className={item.className}
                  src={item.src}
                  width={item.width}
                  height={item.height}
                  alt=""
                  initial={item.initial}
                  animate={item.animate}
                  transition={item.transition}
                  aria-hidden={!inView}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
