import { LuMapPin } from "react-icons/lu";
import { about, site } from "@/data/portfolio";
import { Reveal, Section } from "./ui";

// Small syntax-coloured "editor" card that replaces the template mockup.
function CodeCard() {
  const k = "text-nebula"; // keywords
  const p = "text-sky"; // properties
  const s = "text-mint-soft"; // strings
  const v = "text-amber-300"; // values

  return (
    <div className="glass overflow-hidden shadow-2xl shadow-black/40">
      <div className="flex items-center gap-2 border-b border-white/[0.06] bg-white/[0.02] px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
        <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
        <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        <span className="ml-3 font-mono text-xs text-slate-400">rikza.ts</span>
      </div>
      <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-7 text-slate-300 sm:p-6 sm:text-sm">
        <code>
          <span className={k}>const</span> <span className="text-white">developer</span> = {"{"}
          {"\n"}  <span className={p}>name</span>: <span className={s}>&quot;{site.name}&quot;</span>,
          {"\n"}  <span className={p}>role</span>: <span className={s}>&quot;{site.title}&quot;</span>,
          {"\n"}  <span className={p}>based</span>: <span className={s}>&quot;{site.location}&quot;</span>,
          {"\n"}  <span className={p}>stack</span>: [<span className={s}>&quot;React&quot;</span>, <span className={s}>&quot;Next.js&quot;</span>,
          {"\n"}          <span className={s}>&quot;TypeScript&quot;</span>, <span className={s}>&quot;Node.js&quot;</span>],
          {"\n"}  <span className={p}>focus</span>: [<span className={s}>&quot;Responsive UI&quot;</span>,
          {"\n"}          <span className={s}>&quot;API integration&quot;</span>,
          {"\n"}          <span className={s}>&quot;State management&quot;</span>],
          {"\n"}  <span className={p}>openToWork</span>: <span className={v}>{String(site.openToWork)}</span>,
          {"\n"}{"}"};
          {"\n"}
          {"\n"}<span className={k}>export default</span> developer;<span className="caret ml-0.5 inline-block h-4 w-2 translate-y-0.5 bg-mint" />
        </code>
      </pre>
    </div>
  );
}

export default function About() {
  return (
    <Section id="about">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal className="order-2 lg:order-1">
          <CodeCard />
        </Reveal>

        <div className="order-1 lg:order-2">
          <Reveal>
            <p className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-mint">
              <span className="h-1.5 w-1.5 rounded-full bg-mint shadow-[0_0_10px_var(--color-mint)]" />
              About me
            </p>
            <h2 className="font-display text-3xl font-medium leading-tight tracking-tight text-white sm:text-4xl">
              {about.heading}
            </h2>
            <p className="mt-4 flex items-center gap-2 text-sm text-slate-400">
              <LuMapPin className="text-mint" /> {site.location}
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            {about.paragraphs.map((para) => (
              <p key={para.slice(0, 20)} className="mt-5 text-base leading-relaxed text-slate-300">
                {para}
              </p>
            ))}
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
