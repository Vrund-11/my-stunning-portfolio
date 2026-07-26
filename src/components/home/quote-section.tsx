import { motion } from "motion/react";
import { useInView } from "react-intersection-observer";
import MotionWrapper from "@/components/motion-wrapper";
import { QUOTE } from "@/data/site";
import teaCup from "@/assets/3d/tea-cup.webp";
import bulb from "@/assets/3d/bulb.webp";
import paintKit from "@/assets/3d/paint-kit.webp";
import heart from "@/assets/3d/heart.webp";

const AnimatedImage = motion.img;

const QuoteSection = () => {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  const animatedFloatingImages = [
    {
      className:
        "absolute -z-10 -top-20 left-10 md:left-36 lg:left-48 lg:-top-24 w-[70px] h-[70px] lg:w-[100px] lg:h-[100px]",
      src: teaCup,
      initial: { y: 50, x: -50, opacity: 0 },
      animate: inView ? { y: 0, x: 0, opacity: 1 } : {},
      transition: { duration: 0.5, delay: 0.2 },
    },
    {
      className:
        "absolute -z-10 -top-20 right-10 md:right-36 lg:right-48 lg:-top-24 w-[70px] h-[70px] lg:w-[100px] lg:h-[100px]",
      src: bulb,
      initial: { y: 50, x: 50, opacity: 0 },
      animate: inView ? { y: 0, x: 0, opacity: 1 } : {},
      transition: { duration: 0.5, delay: 0.4 },
    },
    {
      className:
        "absolute -z-10 -bottom-40 md:-bottom-20 left-8 md:left-32 lg:-bottom-24 xl:left-72 w-[70px] h-[70px] lg:w-[100px] lg:h-[100px]",
      src: paintKit,
      initial: { y: 50, x: -50, opacity: 0 },
      animate: inView ? { y: 0, x: 0, opacity: 1 } : {},
      transition: { duration: 0.5, delay: 0.6 },
    },
    {
      className:
        "absolute -z-10 -bottom-36 md:-bottom-20 right-8 md:right-28 xl:right-72 w-[70px] h-[70px] lg:w-[100px] lg:h-[100px]",
      src: heart,
      initial: { y: 50, x: 50, opacity: 0 },
      animate: inView ? { y: 0, x: 0, opacity: 1 } : {},
      transition: { duration: 0.5, delay: 0.8 },
    },
  ];

  return (
    <section ref={ref} className="dk-safe-x-padding dk-section-distance" aria-label="Quote Section">
      <div className="relative">
        <MotionWrapper
          as="p"
          initial={{ y: 100, opacity: 0 }}
          animate={inView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 0.5 }}
          className="font-medium text-base md:text-xl leading-[38px] lg:text-2xl text-accent max-w-[933px] mx-auto text-justify"
        >
          {QUOTE.text}
        </MotionWrapper>

        {animatedFloatingImages.map((item, index) => (
          <AnimatedImage
            key={index.toString()}
            className={item.className}
            src={item.src}
            width={100}
            height={100}
            alt=""
            initial={item.initial}
            animate={item.animate}
            transition={item.transition}
          />
        ))}
      </div>
      <MotionWrapper
        as="p"
        initial={{ y: 100, opacity: 0 }}
        animate={inView ? { y: 0, opacity: 1 } : {}}
        transition={{ duration: 0.5, delay: 0.5 }}
        className="font-script font-medium text-6xl lg:text-7xl text-accent text-center mt-5"
      >
        {QUOTE.author}
      </MotionWrapper>
    </section>
  );
};

export default QuoteSection;
