"use client";

import { motion, useReducedMotion } from "framer-motion";
import { LuArrowRight, LuDownload } from "react-icons/lu";
import { SiGithub } from "react-icons/si";
import { FaLinkedinIn } from "react-icons/fa6";
import { site, stats } from "@/data/portfolio";

export default function Hero() {
  const reduce = useReducedMotion();
  const fade = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section id="top" className="relative flex min-h-[100svh] flex-col items-center overflow-hidden px-5 pt-32 sm:px-8">
      <div className="grid-overlay pointer-events-none absolute inset-0" aria-hidden />

      <div className="relative z-10 flex max-w-3xl flex-col items-center text-center">
        {site.openToWork && (
          <motion.span
            {...fade(0)}
            className="mb-8 inline-flex items-center gap-2 rounded-full border border-mint/25 bg-mint/[0.07] px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-mint"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-mint opacity-60 motion-reduce:hidden" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-mint" />
            </span>
            Open to work
          </motion.span>
        )}

        <motion.h1
          {...fade(0.08)}
          className="font-display text-6xl font-medium tracking-tight text-white sm:text-7xl md:text-8xl"
        >
          {site.name}
        </motion.h1>

        <motion.p {...fade(0.16)} className="mt-4 font-display text-2xl font-medium text-mint sm:text-3xl">
          {site.title}
        </motion.p>

        <motion.p {...fade(0.24)} className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
          {site.tagline}
        </motion.p>

        <motion.div {...fade(0.32)} className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <a
            href="#projects"
            className="group inline-flex items-center gap-2 rounded-xl bg-mint px-6 py-3 text-sm font-semibold text-space-950 shadow-[0_0_30px_-6px_var(--color-mint)] transition hover:bg-mint-soft"
          >
            View my work
            <LuArrowRight className="transition group-hover:translate-x-0.5" />
          </a>
          {site.resumeUrl ? (
            <a
              href={site.resumeUrl}
              download
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.03] px-6 py-3 text-sm font-semibold text-white transition hover:border-mint/40 hover:text-mint"
            >
              <LuDownload /> Download resume
            </a>
          ) : (
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.03] px-6 py-3 text-sm font-semibold text-white transition hover:border-mint/40 hover:text-mint"
            >
              Get in touch
            </a>
          )}
        </motion.div>

        <motion.div {...fade(0.4)} className="mt-6 flex items-center gap-3">
          <a
            href={site.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub profile"
            className="rounded-lg border border-white/10 p-2.5 text-slate-300 transition hover:border-mint/40 hover:text-mint"
          >
            <SiGithub size={18} />
          </a>
          <a
            href={site.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn profile"
            className="rounded-lg border border-white/10 p-2.5 text-slate-300 transition hover:border-mint/40 hover:text-mint"
          >
            <FaLinkedinIn size={18} />
          </a>
        </motion.div>

        <motion.dl {...fade(0.5)} className="mt-14 flex w-full max-w-2xl justify-center divide-x divide-white/10">
          {stats.map((s) => (
            <div key={s.label} className="max-w-[15rem] flex-1 px-2 sm:px-6">
              <dt className="sr-only">{s.label}</dt>
              <dd className="font-display text-3xl font-medium text-white sm:text-4xl">
                {s.value}
                {s.unit && <span className="ml-1 text-base text-slate-400 sm:text-lg">{s.unit}</span>}
              </dd>
              <dd className="mt-1.5 text-[11px] font-medium uppercase leading-snug tracking-wider text-slate-400 sm:text-xs">
                {s.label}
              </dd>
            </div>
          ))}
        </motion.dl>
      </div>

      {/* planet horizon */}
      <div className="pointer-events-none relative mt-auto h-40 w-full sm:h-56" aria-hidden>
        <div className="planet absolute left-1/2 top-10 aspect-square w-[260vw] -translate-x-1/2 rounded-full sm:w-[180vw] lg:w-[140vw]" />
        {/* fade the planet into the page so the section has no hard bottom edge */}
        <div className="absolute inset-x-0 bottom-0 h-3/4 bg-gradient-to-b from-transparent to-space-950" />
      </div>
    </section>
  );
}
