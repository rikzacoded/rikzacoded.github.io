import { LuArrowUpRight, LuLock } from "react-icons/lu";
import { SiGithub } from "react-icons/si";
import { projects, type Project } from "@/data/portfolio";
import { Reveal, Section, SectionHeading } from "./ui";

// Cover for NDA projects: an abstract admin-dashboard sketch instead of a real screenshot.
function NdaCover({ title }: { title: string }) {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#0b1a33] via-space-800 to-[#1a1236]">
      <div className="absolute inset-0 flex gap-3 p-5 opacity-40" aria-hidden>
        <div className="w-1/5 space-y-2 rounded-lg bg-white/[0.06] p-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className={`h-2 rounded ${i === 1 ? "bg-mint/60" : "bg-white/15"}`} />
          ))}
        </div>
        <div className="flex-1 space-y-3">
          <div className="h-6 rounded-lg bg-white/[0.08]" />
          <div className="grid grid-cols-4 gap-2">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="aspect-video rounded-md bg-white/[0.07]" />
            ))}
          </div>
          <div className="space-y-2">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="h-3 rounded bg-white/[0.06]" />
            ))}
          </div>
        </div>
      </div>
      <div className="relative flex flex-col items-center gap-2 rounded-2xl border border-white/10 bg-space-950/70 px-6 py-4 backdrop-blur">
        <LuLock className="text-mint" size={20} />
        <span className="font-display text-lg font-medium text-white">{title}</span>
        <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-400">NDA protected</span>
      </div>
    </div>
  );
}

function ProjectCard({ p, featured }: { p: Project; featured?: boolean }) {
  return (
    <article className={`glass card-hover group flex h-full flex-col overflow-hidden ${featured ? "lg:flex-row" : ""}`}>
      <div className={`relative aspect-video overflow-hidden border-b border-white/[0.06] ${featured ? "lg:aspect-auto lg:w-1/2 lg:border-b-0 lg:border-r" : ""}`}>
        {p.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={p.image}
            alt={p.imageAlt ?? p.title}
            loading="lazy"
            className={`h-full w-full transition duration-500 group-hover:scale-[1.03] ${
              p.imageFit === "contain" ? "bg-white object-contain p-[8%]" : "object-cover object-top"
            }`}
          />
        ) : (
          <NdaCover title={p.title} />
        )}
        <span className="absolute right-3 top-3 rounded-md bg-space-950/75 px-2 py-1 text-[11px] font-medium text-slate-300 backdrop-blur">
          {p.years}
        </span>
      </div>

      <div className={`flex flex-1 flex-col p-6 ${featured ? "lg:p-8" : ""}`}>
        <div className="flex flex-wrap gap-2">
          {p.tags.map((t, i) => (
            <span
              key={t}
              className={`rounded-md border px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide ${
                i === 0 ? "border-mint/25 bg-mint/10 text-mint" : "border-nebula/25 bg-nebula/10 text-nebula"
              }`}
            >
              {t}
            </span>
          ))}
        </div>

        <h3 className="mt-4 font-display text-2xl font-medium text-white">{p.title}</h3>
        {p.subtitle && <p className="mt-1 text-sm text-slate-400">{p.subtitle} · {p.context}</p>}

        <p className="mt-4 text-sm leading-relaxed text-slate-300">{p.description}</p>

        <ul className="mt-5 flex flex-wrap gap-2">
          {p.stack.map((s) => (
            <li key={s} className="chip">{s}</li>
          ))}
        </ul>

        <div className="mt-auto pt-6">
          {p.nda ? (
            <p className="flex items-start gap-2 text-xs text-slate-400">
              <LuLock className="mt-0.5 shrink-0 text-mint" /> {p.nda}
            </p>
          ) : (
            <div className="flex flex-wrap gap-5">
              {p.liveUrl && (
                <a
                  href={p.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-mint hover:text-mint-soft"
                >
                  Live demo <LuArrowUpRight />
                </a>
              )}
              {p.codeUrl && (
                <a
                  href={p.codeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-300 hover:text-white"
                >
                  <SiGithub /> Source code
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  const [first, ...rest] = projects;
  return (
    <Section id="projects">
      <SectionHeading
        eyebrow="Work"
        title="Projects"
        intro="Production work from my internship and projects I've built to sharpen my full-stack skills."
      />
      <div className="grid gap-6">
        <Reveal>
          <ProjectCard p={first} featured />
        </Reveal>
        <div className="grid gap-6 md:grid-cols-2">
          {rest.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.08} className="h-full">
              <ProjectCard p={p} />
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
