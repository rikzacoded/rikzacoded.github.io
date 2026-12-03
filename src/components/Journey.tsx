import { LuBriefcase, LuGraduationCap, LuMapPin } from "react-icons/lu";
import { education, experience } from "@/data/portfolio";
import { Reveal, Section, SectionHeading } from "./ui";

export function Experience() {
  return (
    <Section id="experience">
      <SectionHeading
        eyebrow="Experience"
        title="Career timeline"
        intro="Where I've built real-world applications and grown as a software engineer."
      />
      <ol className="relative space-y-10 border-l border-white/10 pl-8 sm:pl-10">
        {experience.map((job) => (
          <li key={job.company + job.period} className="relative">
            <span className="absolute -left-[45px] top-1 flex h-7 w-7 items-center justify-center rounded-full border border-mint/40 bg-space-900 text-mint shadow-[0_0_16px_-2px_var(--color-mint)] sm:-left-[53px]">
              <LuBriefcase size={13} />
            </span>
            <Reveal>
              <div className="glass p-6 sm:p-8">
                <p className="text-sm font-semibold text-mint">{job.period}</p>
                <h3 className="mt-2 font-display text-2xl font-medium text-white">{job.role}</h3>
                <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
                  <span className="font-semibold tracking-wide text-slate-200">{job.company}</span>
                  <span className="flex items-center gap-1 text-slate-400">
                    <LuMapPin size={13} /> {job.location}
                  </span>
                </p>
                <ul className="mt-5 space-y-3">
                  {job.points.map((pt) => (
                    <li key={pt.slice(0, 24)} className="flex gap-3 text-sm leading-relaxed text-slate-300 sm:text-[15px]">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-mint/70" />
                      {pt}
                    </li>
                  ))}
                </ul>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {job.stack.map((s) => (
                    <li key={s} className="chip">{s}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}

export function Education() {
  return (
    <Section id="education">
      <SectionHeading eyebrow="Education" title="Academic background" />
      {education.map((ed) => (
        <Reveal key={ed.degree}>
          <div className="glass flex flex-col gap-6 p-6 sm:flex-row sm:p-8">
            <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-nebula/25 bg-nebula/10 text-nebula">
              <LuGraduationCap size={22} />
            </span>
            <div>
              <p className="text-sm font-semibold text-amber-300/90">{ed.period}</p>
              <h3 className="mt-1 font-display text-2xl font-medium text-white">{ed.degree}</h3>
              <p className="mt-1 text-sm font-medium text-mint">{ed.school}</p>
              <p className="mb-3 mt-6 text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                Key coursework
              </p>
              <ul className="flex flex-wrap gap-2">
                {ed.courses.map((c) => (
                  <li key={c} className="chip">{c}</li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      ))}
    </Section>
  );
}
