"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  Github, Linkedin, FileText, Mail, Sparkles, ArrowRight, ExternalLink,
  Briefcase, FlaskConical, Code2, GraduationCap, Send, Menu, X, ChevronDown, Star,
} from "lucide-react";
import {
  links, hero, experience, independentStudy, volunteerResearch,
  projects, featuredProject, skills, education, type Role,
} from "./data/profile";

const nav = [
  { label: "Experience", href: "#experience" },
  { label: "Research", href: "#research" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

const fadeUp = {
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.4 },
};

function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-xs font-medium text-emerald-800">
      {children}
    </span>
  );
}

function SectionTitle({ icon: Icon, title, id }: { icon: React.ElementType; title: string; id: string }) {
  return (
    <h2 id={id} className="scroll-mt-24 flex items-center gap-2 text-2xl sm:text-3xl font-bold text-gray-900 mb-6">
      <Icon className="w-6 h-6 text-emerald-600" aria-hidden />
      {title}
    </h2>
  );
}

function RoleCard({ role, accent = "emerald" }: { role: Role; accent?: "emerald" | "sky" }) {
  const border = accent === "sky" ? "border-l-sky-500" : "border-l-emerald-500";
  return (
    <motion.article {...fadeUp} className={`rounded-2xl bg-white shadow-sm border border-gray-100 border-l-4 ${border} p-5 sm:p-6`}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h3 className="text-lg font-semibold text-gray-900">
          {role.title}
          {role.badge && (
            <span className="ml-2 align-middle rounded-full bg-gray-100 px-2 py-0.5 text-xs font-semibold text-gray-600">{role.badge}</span>
          )}
        </h3>
        <span className="text-sm text-gray-500">{role.dates}</span>
      </div>
      <p className="text-sm font-medium text-emerald-700">{role.org} · {role.place}</p>
      <ul className="mt-3 list-disc pl-5 space-y-1.5 text-sm text-gray-700">
        {role.bullets.map((b) => <li key={b}>{b}</li>)}
      </ul>
      <div className="mt-3 flex flex-wrap gap-1.5">{role.tags.map((t) => <Tag key={t}>{t}</Tag>)}</div>
    </motion.article>
  );
}

export default function Home() {
  const [query, setQuery] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  const askAI = (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    if (!q) return;
    window.location.href = `/chatbot?context=general&query=${encodeURIComponent(q)}`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50/70 via-white to-white text-gray-900">
      {/* Top navigation */}
      <header className="sticky top-0 z-40 bg-white/85 backdrop-blur border-b border-gray-100">
        <nav className="mx-auto max-w-5xl px-4 sm:px-6 h-16 flex items-center justify-between" aria-label="Main">
          <a href="#top" className="font-bold text-gray-900">Vivek Chenganassery</a>
          <div className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-600">
            {nav.map((n) => <a key={n.href} href={n.href} className="hover:text-emerald-700">{n.label}</a>)}
            <a href={links.resume} target="_blank" rel="noopener noreferrer" className="hover:text-emerald-700">Resume</a>
            <Link href="/chatbot" className="inline-flex items-center gap-1.5 rounded-full bg-emerald-600 px-3.5 py-1.5 text-white hover:bg-emerald-700">
              <Sparkles className="w-4 h-4" aria-hidden /> Ask my AI
            </Link>
          </div>
          <button className="md:hidden p-2" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu" aria-expanded={menuOpen}>
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </nav>
        {menuOpen && (
          <div className="md:hidden border-t border-gray-100 bg-white px-4 py-3 flex flex-col gap-3 text-sm font-medium">
            {nav.map((n) => <a key={n.href} href={n.href} onClick={() => setMenuOpen(false)}>{n.label}</a>)}
            <a href={links.resume} target="_blank" rel="noopener noreferrer">Resume</a>
            <Link href="/chatbot" className="text-emerald-700">Ask my AI</Link>
          </div>
        )}
      </header>

      <main id="top" className="mx-auto max-w-5xl px-4 sm:px-6">
        {/* Hero */}
        <section className="pt-10 sm:pt-16 pb-12 grid md:grid-cols-[1fr_auto] gap-8 items-center">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-3 py-1 text-xs sm:text-sm font-semibold text-emerald-800">
              <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden /> {hero.availability}
            </p>
            <h1 className="mt-4 text-4xl sm:text-5xl font-extrabold tracking-tight">
              Hi, I&apos;m <span className="text-emerald-600">Vivek</span>
            </h1>
            <p className="mt-2 text-lg sm:text-xl font-semibold text-gray-700">{hero.title}</p>
            <p className="mt-4 max-w-2xl text-gray-600 leading-relaxed">{hero.summary}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={links.resume} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white shadow hover:bg-emerald-700">
                <FileText className="w-4 h-4" aria-hidden /> Resume
              </a>
              <a href={links.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold hover:border-emerald-400">
                <Github className="w-4 h-4" aria-hidden /> GitHub
              </a>
              <a href={links.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold hover:border-emerald-400">
                <Linkedin className="w-4 h-4" aria-hidden /> LinkedIn
              </a>
              <a href={`mailto:${links.email}`} className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold hover:border-emerald-400">
                <Mail className="w-4 h-4" aria-hidden /> Email
              </a>
            </div>
          </div>
          <div className="hidden md:block">
            <Image src="/AppleMemojis1.jpg" alt="Vivek's memoji avatar" width={190} height={190} priority className="rounded-full border-4 border-emerald-400 shadow-lg bg-white" />
          </div>

          {/* Highlights */}
          <div className="md:col-span-2 grid grid-cols-3 gap-2 sm:gap-3">
            {hero.highlights.map((h) => (
              <div key={h.label} className="rounded-2xl bg-white border border-gray-100 shadow-sm p-3 sm:p-4">
                <div className="text-xl sm:text-2xl font-extrabold text-emerald-600">{h.value}</div>
                <div className="text-xs sm:text-sm text-gray-600 leading-snug">{h.label}</div>
              </div>
            ))}
          </div>

          {/* Ask the AI (optional) */}
          <form onSubmit={askAI} className="md:col-span-2 rounded-2xl border border-emerald-200 bg-emerald-50/60 p-3 sm:p-4 flex flex-col sm:flex-row gap-2 sm:items-center">
            <label htmlFor="ask" className="flex items-center gap-2 text-sm font-semibold text-emerald-900 sm:w-56 shrink-0">
              <Sparkles className="w-4 h-4 text-emerald-600" aria-hidden /> Have a specific question?
            </label>
            <input
              id="ask"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Ask my AI assistant, e.g. “What did you build at Bosch?”"
              className="flex-1 rounded-xl border border-white bg-white px-4 py-2.5 text-sm text-gray-900 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-emerald-400"
            />
            <button type="submit" disabled={!query.trim()} className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white disabled:opacity-50 hover:bg-emerald-700">
              Ask <Send className="w-4 h-4" aria-hidden />
            </button>
          </form>
        </section>

        {/* Experience */}
        <section className="py-10">
          <SectionTitle icon={Briefcase} title="Experience" id="experience" />
          <div className="space-y-4">
            {experience.map((r, i) => <RoleCard key={r.title} role={r} accent={i === 0 ? "sky" : "emerald"} />)}
          </div>
        </section>

        {/* Research */}
        <section className="py-10">
          <SectionTitle icon={FlaskConical} title="Research" id="research" />
          <motion.article {...fadeUp} className="rounded-2xl bg-white shadow-sm border-2 border-emerald-300 p-5 sm:p-6">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="text-lg font-semibold">🔬 {independentStudy.title}</h3>
              <span className="text-sm text-gray-500">{independentStudy.dates}</span>
            </div>
            <p className="text-sm font-medium text-emerald-700">{independentStudy.org}</p>
            <div className="mt-4 grid sm:grid-cols-2 gap-3">
              {independentStudy.items.map((it, i) => (
                <div key={it.name} className="rounded-xl bg-emerald-50/50 border border-emerald-100 p-4">
                  <h4 className="font-semibold text-gray-900 text-sm">{i + 1}. {it.name}</h4>
                  <p className="mt-1.5 text-sm text-gray-700 leading-relaxed">{it.text}</p>
                  <div className="mt-2 flex flex-wrap gap-1.5">{it.tags.map((t) => <Tag key={t}>{t}</Tag>)}</div>
                </div>
              ))}
            </div>
            <a href={links.independentStudyRepo} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 hover:underline">
              Full write-up, lessons and mistakes on GitHub <ArrowRight className="w-4 h-4" aria-hidden />
            </a>
          </motion.article>
          <div className="mt-4">
            <RoleCard role={volunteerResearch} />
          </div>
        </section>

        {/* Projects */}
        <section className="py-10">
          <SectionTitle icon={Code2} title="Projects" id="projects" />

          {/* Featured project */}
          <motion.article {...fadeUp} className="mb-4 rounded-2xl bg-white shadow-sm border-2 border-emerald-300 p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-lg sm:text-xl font-bold text-gray-900">{featuredProject.name}</h3>
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-600 px-2.5 py-0.5 text-xs font-semibold text-white">
                <Star className="w-3 h-3" aria-hidden /> Featured
              </span>
            </div>
            <p className="mt-2 text-sm sm:text-base text-gray-700 leading-relaxed">{featuredProject.summary}</p>
            <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3">
              {featuredProject.stats.map((st) => (
                <div key={st.label} className="rounded-xl bg-emerald-50 border border-emerald-100 p-3 text-center">
                  <div className="text-lg sm:text-xl font-extrabold text-emerald-700">{st.value}</div>
                  <div className="text-xs text-gray-600">{st.label}</div>
                </div>
              ))}
            </div>
            <div className="mt-4 flex flex-wrap gap-1.5">{featuredProject.tags.map((t) => <Tag key={t}>{t}</Tag>)}</div>
            <details className="group mt-4 rounded-xl border border-gray-100 bg-gray-50/60">
              <summary className="cursor-pointer list-none flex items-center justify-between px-4 py-3 text-sm font-semibold text-emerald-800">
                How it works
                <ChevronDown className="w-4 h-4 transition-transform group-open:rotate-180" aria-hidden />
              </summary>
              <div className="px-4 pb-4 grid md:grid-cols-2 gap-x-6 gap-y-4">
                {featuredProject.sections.map((sec) => (
                  <div key={sec.title}>
                    <h4 className="text-sm font-semibold text-gray-900">{sec.title}</h4>
                    <ul className="mt-1.5 list-disc pl-5 space-y-1 text-sm text-gray-700">
                      {sec.points.map((pt) => <li key={pt}>{pt}</li>)}
                    </ul>
                  </div>
                ))}
              </div>
            </details>
            <a href={featuredProject.repo} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 hover:underline">
              <Github className="w-4 h-4" aria-hidden /> View source on GitHub
            </a>
          </motion.article>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {projects.map((p) => (
              <motion.article key={p.name} {...fadeUp} className="flex flex-col rounded-2xl bg-white shadow-sm border border-gray-100 p-5 hover:shadow-md transition-shadow">
                <h3 className="font-semibold text-gray-900">{p.name}</h3>
                {p.metric && <p className="mt-1 text-sm font-semibold text-emerald-700">{p.metric}</p>}
                <p className="mt-2 text-sm text-gray-700 leading-relaxed flex-1">{p.text}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">{p.tags.map((t) => <Tag key={t}>{t}</Tag>)}</div>
                {p.demo && (
                  <a href={p.demo} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-emerald-700 hover:underline">
                    Live demo <ExternalLink className="w-3.5 h-3.5" aria-hidden />
                  </a>
                )}
              </motion.article>
            ))}
          </div>
        </section>

        {/* Skills + Education */}
        <section className="py-10 grid md:grid-cols-2 gap-8">
          <div>
            <SectionTitle icon={Code2} title="Skills" id="skills" />
            <div className="space-y-4">
              {skills.map((g) => (
                <div key={g.group}>
                  <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-2">{g.group}</h3>
                  <div className="flex flex-wrap gap-1.5">{g.items.map((s) => <Tag key={s}>{s}</Tag>)}</div>
                </div>
              ))}
            </div>
          </div>
          <div>
            <SectionTitle icon={GraduationCap} title="Education" id="education" />
            <div className="space-y-4">
              {education.map((e) => (
                <div key={e.school} className="rounded-2xl bg-white shadow-sm border border-gray-100 p-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                    <h3 className="font-semibold">{e.degree}</h3>
                    <span className="text-sm text-gray-500">{e.dates}</span>
                  </div>
                  <p className="text-sm text-emerald-700 font-medium">{e.school}</p>
                  {e.detail && <p className="mt-1 text-sm text-gray-600">{e.detail}</p>}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section className="py-12">
          <div id="contact" className="scroll-mt-24 rounded-3xl bg-gradient-to-br from-emerald-600 to-teal-600 p-8 sm:p-10 text-white text-center">
            <h2 className="text-2xl sm:text-3xl font-bold">Let&apos;s talk</h2>
            <p className="mt-2 text-emerald-50">{hero.availability}.</p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <a href={`mailto:${links.email}`} className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-emerald-700 hover:bg-emerald-50">
                <Mail className="w-4 h-4" aria-hidden /> {links.email}
              </a>
              <a href={links.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-white/60 px-4 py-2.5 text-sm font-semibold hover:bg-white/10">
                <Linkedin className="w-4 h-4" aria-hidden /> LinkedIn
              </a>
              <a href={links.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-white/60 px-4 py-2.5 text-sm font-semibold hover:bg-white/10">
                <Github className="w-4 h-4" aria-hidden /> GitHub
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="py-8 text-center text-sm text-gray-500">© 2026 Vivek Chenganassery</footer>

      {/* Floating AI assistant button */}
      <Link
        href="/chatbot"
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-emerald-600 px-4 py-3 text-sm font-semibold text-white shadow-lg hover:bg-emerald-700"
        aria-label="Ask my AI assistant"
      >
        <Sparkles className="w-4 h-4" aria-hidden /> <span className="hidden sm:inline">Ask my AI</span>
      </Link>
    </div>
  );
}
