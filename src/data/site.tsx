import type { ReactNode } from "react";
import {
  SiNodedotjs,
  SiExpress,
  SiTypescript,
  SiPostgresql,
  SiPrisma,
  SiRedis,
  SiMongodb,
  SiSupabase,
  SiHono,
  SiNextdotjs,
  SiReact,
  SiPython,
  SiFastapi,
  SiCloudflare,
  SiRazorpay,
  SiTurborepo,
  SiVercel,
  SiGit,
  SiPostman,
  SiTailwindcss,
} from "react-icons/si";

import postik from "@/assets/3d/project-postik.jpg";
import coologs from "@/assets/3d/project-coologs.jpg";
import talk2hire from "@/assets/3d/project-talk2hire.jpg";

export type TechStack = {
  name: string;
  icon: ReactNode;
  color: string;
  siteUrl: string;
};

export const TECH_STACKS: TechStack[] = [
  { name: "Node.js", icon: <SiNodedotjs />, color: "text-[#5FA04E]", siteUrl: "https://nodejs.org" },
  { name: "Express.js", icon: <SiExpress />, color: "text-accent", siteUrl: "https://expressjs.com" },
  { name: "Hono.js", icon: <SiHono />, color: "text-[#E36002]", siteUrl: "https://hono.dev" },
  { name: "TypeScript", icon: <SiTypescript />, color: "text-[#3178C6]", siteUrl: "https://www.typescriptlang.org" },
  { name: "PostgreSQL", icon: <SiPostgresql />, color: "text-[#4169E1]", siteUrl: "https://www.postgresql.org" },
  { name: "Prisma ORM", icon: <SiPrisma />, color: "text-[#2D3748]", siteUrl: "https://www.prisma.io" },
  { name: "Redis", icon: <SiRedis />, color: "text-[#FF4438]", siteUrl: "https://redis.io" },
  { name: "MongoDB", icon: <SiMongodb />, color: "text-[#47A248]", siteUrl: "https://www.mongodb.com" },
  { name: "Supabase", icon: <SiSupabase />, color: "text-[#3FCF8E]", siteUrl: "https://supabase.com" },
  { name: "Next.js", icon: <SiNextdotjs />, color: "text-accent", siteUrl: "https://nextjs.org" },
  { name: "React", icon: <SiReact />, color: "text-[#61DAFB]", siteUrl: "https://react.dev" },
  { name: "Tailwind CSS", icon: <SiTailwindcss />, color: "text-[#06B6D4]", siteUrl: "https://tailwindcss.com" },
  { name: "Python", icon: <SiPython />, color: "text-[#3776AB]", siteUrl: "https://www.python.org" },
  { name: "FastAPI", icon: <SiFastapi />, color: "text-[#009688]", siteUrl: "https://fastapi.tiangolo.com" },
  { name: "Cloudflare R2", icon: <SiCloudflare />, color: "text-[#F38020]", siteUrl: "https://developers.cloudflare.com/r2" },
  { name: "Razorpay", icon: <SiRazorpay />, color: "text-[#0C2451]", siteUrl: "https://razorpay.com" },
  { name: "Turborepo", icon: <SiTurborepo />, color: "text-[#EF4444]", siteUrl: "https://turbo.build" },
  { name: "Vercel", icon: <SiVercel />, color: "text-accent", siteUrl: "https://vercel.com" },
  { name: "Postman", icon: <SiPostman />, color: "text-[#FF6C37]", siteUrl: "https://www.postman.com" },
  { name: "Git", icon: <SiGit />, color: "text-[#F05032]", siteUrl: "https://git-scm.com" },
];

export const PROJECT_IMAGES: Record<string, string> = {
  "Postik Aahar": postik,
  Coologs: coologs,
  Talk2Hire: talk2hire,
};

export const QUOTE = {
  text: "This portfolio was built with the same care I put into every backend I ship — normalized schemas, sub-millisecond caches and hardened auth. It's not just a portfolio, it's a record of systems built from scratch.",
  author: "Vrund Upadhyay",
};

export const NAVIGATION_LINKS = [
  { name: "Home", href: "/" },
  { name: "Project", href: "/project" },
];
