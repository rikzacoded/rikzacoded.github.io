import type { IconType } from "react-icons";
import {
  SiReact, SiNextdotjs, SiTypescript, SiJavascript, SiHtml5, SiCss, SiTailwindcss, SiShadcnui,
  SiFramer, SiRedux, SiNodedotjs, SiExpress, SiPostgresql, SiPostman, SiGit, SiGithub, SiVercel, SiFigma,
} from "react-icons/si";
import { LuCode, LuLayers, LuServer } from "react-icons/lu";
import { capabilities, tools } from "@/data/portfolio";
import { Reveal, Section, SectionHeading } from "./ui";

const toolIcons: Record<(typeof tools)[number], { icon: IconType; color: string }> = {
  React: { icon: SiReact, color: "#61DAFB" },
  "Next.js": { icon: SiNextdotjs, color: "#ffffff" },
  TypeScript: { icon: SiTypescript, color: "#3178C6" },
  JavaScript: { icon: SiJavascript, color: "#F7DF1E" },
  HTML5: { icon: SiHtml5, color: "#E34F26" },
  CSS: { icon: SiCss, color: "#663399" },
  "Tailwind CSS": { icon: SiTailwindcss, color: "#38BDF8" },
  "shadcn/ui": { icon: SiShadcnui, color: "#ffffff" },
  "Framer Motion": { icon: SiFramer, color: "#ffffff" },
  "Redux Toolkit": { icon: SiRedux, color: "#9B6EE0" },
  "Node.js": { icon: SiNodedotjs, color: "#5FA04E" },
  "Express.js": { icon: SiExpress, color: "#ffffff" },
  PostgreSQL: { icon: SiPostgresql, color: "#6C9BD2" },
  Postman: { icon: SiPostman, color: "#FF6C37" },
  Git: { icon: SiGit, color: "#F05032" },
  GitHub: { icon: SiGithub, color: "#ffffff" },
  Vercel: { icon: SiVercel, color: "#ffffff" },
  Figma: { icon: SiFigma, color: "#F24E1E" },
};

const capIcons: Record<string, IconType> = { layers: LuLayers, code: LuCode, server: LuServer };

export default function Skills() {
  return (
    <Section id="skills">
      <SectionHeading
        eyebrow="Skills"
        title="What I bring to a project"
        intro="The technical strengths behind the apps I build, and the tools I use every day."
      />

      <div className="grid gap-5 md:grid-cols-3">
        {capabilities.map((c, i) => {
          const Icon = capIcons[c.icon];
          return (
            <Reveal key={c.title} delay={i * 0.08} className="h-full">
              <article className="glass card-hover flex h-full flex-col p-6">
                <span className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-mint/20 bg-mint/10 text-mint">
                  <Icon size={20} />
                </span>
                <h3 className="font-display text-xl font-medium text-white">{c.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">{c.text}</p>
                <ul className="mt-5 flex flex-wrap gap-2 pt-1">
                  {c.tags.map((t) => (
                    <li key={t} className="chip">{t}</li>
                  ))}
                </ul>
              </article>
            </Reveal>
          );
        })}
      </div>

      <Reveal className="mt-16">
        <h3 className="mb-6 text-sm font-semibold uppercase tracking-[0.18em] text-slate-400">Tech stack</h3>
        <ul className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-6">
          {tools.map((name) => {
            const { icon: Icon, color } = toolIcons[name];
            return (
              <li
                key={name}
                className="glass card-hover group flex flex-col items-center justify-center gap-3 px-2 py-5 text-center"
              >
                <Icon size={28} style={{ color }} className="opacity-85 transition group-hover:scale-110 group-hover:opacity-100" />
                <span className="text-xs font-medium text-slate-300">{name}</span>
              </li>
            );
          })}
        </ul>
      </Reveal>
    </Section>
  );
}
