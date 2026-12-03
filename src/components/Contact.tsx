"use client";

import { useState } from "react";
import { LuCheck, LuMail, LuMapPin, LuPhone, LuSend } from "react-icons/lu";
import { SiGithub } from "react-icons/si";
import { FaLinkedinIn } from "react-icons/fa6";
import { site } from "@/data/portfolio";
import { Reveal, Section, SectionHeading } from "./ui";

type Status = "idle" | "sending" | "sent" | "error";

const details = [
  { icon: LuMail, label: "Email", value: site.email, href: `mailto:${site.email}` },
  { icon: LuPhone, label: "Phone", value: site.phone, href: `tel:${site.phone.replace(/\s/g, "")}` },
  { icon: LuMapPin, label: "Location", value: site.location },
  { icon: FaLinkedinIn, label: "LinkedIn", value: "in/rikzafaf", href: site.linkedin },
  { icon: SiGithub, label: "GitHub", value: "rikzacoded", href: site.github },
];

const field =
  "w-full rounded-xl border border-white/10 bg-space-950/60 px-4 py-3 text-sm text-white placeholder:text-slate-500 outline-none transition focus:border-mint/50 focus:ring-2 focus:ring-mint/20";

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    // No form key yet: hand the message to the visitor's email app instead.
    if (!site.web3formsKey) {
      const subject = encodeURIComponent(`Portfolio message from ${data.get("name")}`);
      const body = encodeURIComponent(`${data.get("message")}\n\nFrom: ${data.get("name")} (${data.get("email")})`);
      window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
      return;
    }

    setStatus("sending");
    data.append("access_key", site.web3formsKey);
    data.append("subject", `Portfolio message from ${data.get("name")}`);
    try {
      const res = await fetch("https://api.web3forms.com/submit", { method: "POST", body: data });
      const json = await res.json();
      if (json.success) {
        setStatus("sent");
        form.reset();
      } else setStatus("error");
    } catch {
      setStatus("error");
    }
  }

  return (
    <Section id="contact">
      <div className="grid gap-12 lg:grid-cols-2">
        <div>
          <SectionHeading
            eyebrow="Let's connect"
            title="Start a conversation"
            intro="Open to software development roles, freelance projects and collaborations on useful digital products."
          />
          <Reveal>
            <ul className="space-y-4">
              {details.map(({ icon: Icon, label, value, href }) => (
                <li key={label} className="flex items-center gap-4">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-mint/20 bg-mint/10 text-mint">
                    <Icon size={18} />
                  </span>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400">{label}</p>
                    {href ? (
                      <a
                        href={href}
                        target={href.startsWith("http") ? "_blank" : undefined}
                        rel="noreferrer"
                        className="text-sm font-medium text-white hover:text-mint sm:text-base"
                      >
                        {value}
                      </a>
                    ) : (
                      <p className="text-sm font-medium text-white sm:text-base">{value}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <form onSubmit={onSubmit} className="glass space-y-5 p-6 sm:p-8">
            <div>
              <label htmlFor="name" className="mb-2 block text-sm font-medium text-slate-200">Name</label>
              <input id="name" name="name" required autoComplete="name" placeholder="Your name" className={field} />
            </div>
            <div>
              <label htmlFor="email" className="mb-2 block text-sm font-medium text-slate-200">Email</label>
              <input id="email" name="email" type="email" required autoComplete="email" placeholder="you@example.com" className={field} />
            </div>
            <div>
              <label htmlFor="message" className="mb-2 block text-sm font-medium text-slate-200">Message</label>
              <textarea id="message" name="message" required rows={5} placeholder="Tell me about your project or role..." className={`${field} resize-y`} />
            </div>
            {/* spam trap for bots */}
            <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />
            <button
              type="submit"
              disabled={status === "sending"}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-mint px-6 py-3.5 text-sm font-semibold text-space-950 transition hover:bg-mint-soft disabled:opacity-60"
            >
              {status === "sending" ? "Sending..." : status === "sent" ? <><LuCheck /> Message sent</> : <><LuSend /> Send message</>}
            </button>
            <p aria-live="polite" className="text-center text-sm">
              {status === "sent" && <span className="text-mint">Thanks! I&apos;ll get back to you soon.</span>}
              {status === "error" && (
                <span className="text-rose-300">
                  Something went wrong. Please email me at {site.email}.
                </span>
              )}
            </p>
          </form>
        </Reveal>
      </div>
    </Section>
  );
}
