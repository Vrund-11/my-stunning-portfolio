import { motion } from "motion/react";
import { useInView } from "react-intersection-observer";
import MotionWrapper from "@/components/motion-wrapper";
import SectionHeader from "@/components/section-header";
import { profile } from "@/data/portfolio";
import avatarBigSmile from "@/assets/3d/avatar-big-smile.png";
import linkedinImg from "@/assets/3d/linkedin.webp";
import instagramImg from "@/assets/3d/instagram.webp";
import githubImg from "@/assets/3d/github.webp";
import gmailImg from "@/assets/3d/gmail.webp";

const AnimatedImage = motion.img;

export default function LetsConnectSection() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  const socialMediaLinks = [
    {
      initial: { y: 50, opacity: 0 },
      animate: inView ? { y: 0, opacity: 1 } : {},
      transition: { duration: 0.5, delay: 0.4 },
      whileHover: { scale: 1.1, transition: { duration: 0.2 } },
      className:
        "hidden lg:block absolute hover:cursor-pointer top-14 left-14 xl:left-24 w-10 h-10 md:w-[168px] md:h-[168px] z-10",
      src: linkedinImg,
      onClick: () => window.open(profile.linkedin, "_blank"),
    },
    {
      initial: { y: 50, opacity: 0 },
      animate: inView ? { y: 0, opacity: 1 } : {},
      transition: { duration: 0.5, delay: 0.6 },
      whileHover: { scale: 1.1, transition: { duration: 0.2 } },
      className:
        "hidden lg:block absolute hover:cursor-pointer top-14 right-14 xl:right-24 w-10 h-10 md:w-[168px] md:h-[168px] z-10",
      src: instagramImg,
      onClick: () => window.open(profile.linkedin, "_blank"),
    },
    {
      initial: { y: -50, opacity: 0 },
      animate: inView ? { y: 0, opacity: 1 } : {},
      transition: { duration: 0.5, delay: 1 },
      whileHover: { scale: 1.1, transition: { duration: 0.2 } },
      className:
        "hidden lg:block absolute hover:cursor-pointer bottom-14 right-36 xl:right-44 md:right-24 w-10 h-10 md:w-[168px] md:h-[168px] z-10",
      src: githubImg,
      onClick: () => window.open(profile.github, "_blank"),
    },
    {
      initial: { y: 100, opacity: 0 },
      animate: inView ? { y: 0, opacity: 1 } : {},
      transition: { duration: 0.5, delay: 0 },
      whileHover: { scale: 1.1, transition: { duration: 0.2 } },
      className:
        "hidden lg:block absolute hover:cursor-pointer -bottom-64 w-10 h-10 md:w-[310px] md:h-[310px] z-10",
      src: gmailImg,
      onClick: () => window.open(`mailto:${profile.email}`, "_self"),
    },
  ];

  return (
    <section
      ref={ref}
      className="dk-safe-x-padding dk-section-distance overflow-y-hidden lg:h-[1000px]"
      aria-label="Let's Connect Section"
    >
      <SectionHeader
        title="Let's Connect"
        description="Do you have any questions or a backend project in mind? Let's connect! I am here to help and excited to hear from you. You can also take a look at my work."
        inViewport={inView}
        className="text-center"
        animate
      />
      <div className="h-full mt-4">
        <div className="relative flex flex-col items-center justify-center">
          <div className="absolute hidden lg:block animate-ping -z-2">
            <MotionWrapper
              initial={{ scale: 0.8, opacity: 0 }}
              animate={inView ? { scale: 1, opacity: 1 } : {}}
              transition={{ duration: 0.5, delay: 1 }}
              className="rounded-full dk-gradient-bg h-96 w-96"
            />
          </div>
          <AnimatedImage
            initial={{ y: 50, opacity: 0 }}
            animate={inView ? { y: 0, opacity: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="size-52 md:w-[330px] md:h-[330px] lg:w-[530px] lg:h-[530px] rounded-full bg-gray lg:bg-transparent object-contain"
            src={avatarBigSmile}
            alt="3D illustration of Vrund Upadhyay smiling"
            width={530}
            height={530}
          />
          {/* desktop only */}
          {socialMediaLinks.map((link, index) => (
            <AnimatedImage
              key={index.toString()}
              className={link.className}
              src={link.src}
              alt=""
              width={168}
              height={168}
              tabIndex={0}
              initial={link.initial}
              animate={link.animate}
              transition={link.transition}
              whileHover={link.whileHover}
              onClick={link.onClick}
            />
          ))}
          {/* mobile only */}
          <div className="flex flex-row flex-wrap items-center justify-center gap-3 mt-4 lg:hidden">
            {socialMediaLinks.map((link, index) => (
              <AnimatedImage
                key={index.toString()}
                initial={{ y: 0, opacity: 0 }}
                animate={inView ? { y: 0, opacity: 1 } : {}}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="hover:cursor-pointer size-[100px]"
                src={link.src}
                alt=""
                width={100}
                height={100}
                tabIndex={0}
                onClick={link.onClick}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
