import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Award,
  Code2,
  ExternalLink,
  FileText,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
} from "lucide-react";
import ContactModal from "./ContactModal";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import { education, heroData, socialLinks, statsData } from "../data/profile";
import { projects } from "../data/projects";
import { certifications } from "../data/certifications";
import { skillColumns } from "../data/skills";
import "../styles/portfolio.css";

function LeetCodeIcon({ className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z" />
    </svg>
  );
}

const SOCIAL_ICONS = {
  github: Github,
  linkedin: Linkedin,
  leetcode: LeetCodeIcon,
  email: Mail,
};

const CARD_BASE =
  "min-w-0 rounded-2xl border border-white/10 bg-zinc-900/80 p-3.5 sm:p-4 lg:p-3 backdrop-blur-sm transition-colors duration-200 hover:border-indigo-400/35";

const VISIBLE_CERTS_COUNT = 2;

export default function Portfolio() {
  const [contactOpen, setContactOpen] = useState(false);
  const [certsOpen, setCertsOpen] = useState(false);

  // Clear any leftover hash (e.g. #achievements) from the previous multi-slide layout.
  useEffect(() => {
    if (typeof window !== "undefined" && window.location.hash) {
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
    }
  }, []);

  const visibleCerts = certifications.slice(0, VISIBLE_CERTS_COUNT);
  const primaryEdu = education.find((e) => e.primary) || education[0];
  const secondaryEdu = education.filter((e) => e !== primaryEdu);

  return (
    <div className="bento-shell bento-viewport min-h-[100dvh] w-full overflow-x-clip bg-[#09090b] text-zinc-100">
      <div className="bento-bg" aria-hidden="true" />
      <div className="bento-grid-overlay" aria-hidden="true" />

      <main className="bento-viewport relative z-10 mx-auto flex min-h-[100dvh] w-full max-w-none flex-col gap-3 px-3.5 py-3 pb-[max(0.9rem,env(safe-area-inset-bottom))] sm:px-5 sm:py-4 lg:gap-2.5 lg:px-4 lg:py-2.5 2xl:gap-3 2xl:px-6 2xl:py-3.5">
        {/* Top Row: Hero (col-span-2) + Problem Solving (col-span-1) */}
        <div className="grid shrink-0 grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3 lg:gap-2.5 2xl:gap-3">
          {/* Primary Hero Card */}
          <section
            aria-label="Introduction"
            className={`${CARD_BASE} flex flex-col justify-between gap-3 md:col-span-2 lg:col-span-2 lg:gap-2 lg:px-4 lg:py-3`}
          >
            <div className="space-y-2 lg:space-y-1.5">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-300">
                <span className="relative flex h-1.5 w-1.5 shrink-0" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75 motion-reduce:animate-none" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
                </span>
                <span>{heroData.availability}</span>
              </div>

              <h1 className="text-2xl font-bold tracking-tight text-zinc-50 sm:text-3xl lg:text-[2rem] lg:leading-tight 2xl:text-[2.25rem]">
                {heroData.name}
              </h1>
              <p className="max-w-2xl text-[13px] leading-relaxed text-zinc-300 sm:text-sm sm:leading-snug 2xl:text-[15px]">
                {heroData.bio}
              </p>
            </div>

            <div className="flex flex-col gap-3 pt-0.5 sm:flex-row sm:items-center sm:justify-between sm:gap-2.5">
              <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center">
                <a
                  href={heroData.resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-indigo-500 px-3.5 py-2.5 text-xs font-medium text-white shadow-sm transition-colors hover:bg-indigo-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-900 sm:py-2 sm:text-sm"
                >
                  <FileText className="h-3.5 w-3.5 shrink-0" />
                  <span>View Resume</span>
                </a>
                <button
                  type="button"
                  onClick={() => setContactOpen(true)}
                  className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-xs font-medium text-zinc-100 transition-colors hover:border-indigo-400/40 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-900 sm:py-2 sm:text-sm"
                >
                  <Mail className="h-3.5 w-3.5 shrink-0" />
                  <span>Contact Me</span>
                </button>
              </div>

              <div
                className="flex items-center justify-start gap-2 sm:justify-end sm:gap-1.5"
                aria-label="Social links"
              >
                {socialLinks.map((social) => {
                  const Icon = SOCIAL_ICONS[social.id] || Mail;
                  return (
                    <a
                      key={social.id}
                      href={social.href}
                      aria-label={social.label}
                      title={social.label}
                      {...(social.external ? { target: "_blank", rel: "noreferrer" } : {})}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-zinc-950/60 text-zinc-300 transition-colors hover:border-indigo-400/45 hover:bg-indigo-500/10 hover:text-indigo-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 sm:h-9 sm:w-9 sm:rounded-lg"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Problem Solving Card */}
          <section
            aria-label="Problem solving ratings"
            className={`${CARD_BASE} flex flex-col justify-between gap-2 md:col-span-2 lg:col-span-1`}
          >
            <div className="flex items-center justify-between">
              <h2 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-400">
                Problem Solving
              </h2>
              <Code2 className="h-3.5 w-3.5 text-indigo-400" aria-hidden="true" />
            </div>

            <div className="grid flex-1 grid-cols-1 gap-2 md:grid-cols-[1.2fr_1fr] lg:flex lg:flex-col">
              <a
                href={statsData.featured.href}
                target="_blank"
                rel="noreferrer"
                className="group flex flex-1 items-center justify-between gap-3 rounded-xl border border-indigo-400/20 bg-indigo-500/[0.06] px-3.5 py-2.5 transition-colors hover:border-indigo-400/45 hover:bg-indigo-500/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <LeetCodeIcon className="h-5 w-5 shrink-0 text-indigo-300" />
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-zinc-100">
                      {statsData.featured.platform}
                    </div>
                    <div className="text-[11px] text-zinc-400">{statsData.featured.sublabel}</div>
                  </div>
                </div>
                <div className="flex shrink-0 items-center gap-1">
                  <span className="font-mono text-2xl font-bold tabular-nums text-indigo-300">
                    {statsData.featured.value}
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-zinc-500 transition-colors group-hover:text-indigo-300" />
                </div>
              </a>

              <div className="grid grid-cols-2 gap-2">
                {statsData.secondary.map((item) => (
                  <a
                    key={item.platform}
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex min-w-0 items-center justify-between gap-1.5 rounded-xl border border-white/[0.08] bg-zinc-950/60 px-2.5 py-2 transition-colors hover:border-indigo-400/40 hover:bg-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 sm:px-3"
                  >
                    <div className="min-w-0">
                      <div className="truncate text-[11px] font-medium text-zinc-400 transition-colors group-hover:text-zinc-200">
                        {item.platform}
                      </div>
                      <div className="font-mono text-base font-bold tabular-nums text-zinc-100">
                        {item.rating}
                      </div>
                    </div>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-zinc-600 transition-colors group-hover:text-indigo-300" />
                  </a>
                ))}
              </div>
            </div>
          </section>
        </div>

        {/* Middle Row: Projects (col-span-2) + Education & Certifications (col-span-1) */}
        <div className="bento-middle-row grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3 lg:gap-2.5 2xl:gap-3">
          {/* Projects 2x2 Grid */}
          <section
            id="projects"
            aria-label="Projects"
            className={`${CARD_BASE} bento-fill-card flex flex-col gap-2.5 overflow-hidden md:col-span-2 lg:col-span-2 lg:gap-2`}
          >
            <div className="flex shrink-0 items-center justify-between gap-2">
              <h2 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-400">
                Projects
              </h2>
            </div>

            <div className="bento-projects-grid grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:gap-2">
              {projects.map((project) => {
                const hasLiveDemo = project.demo && project.demo !== project.github;
                const displayTitle = project.shortTitle || project.title.split("–")[0].trim();
                const subtitle = project.title.includes("–")
                  ? project.title.split("–").slice(1).join("–").trim()
                  : "";
                const tags = (project.displayTags || project.tech).slice(0, 5);

                return (
                  <article
                    key={project.title}
                    className="flex min-h-0 flex-col justify-between gap-2 overflow-hidden rounded-xl border border-white/[0.08] bg-zinc-950/60 p-3 transition-colors duration-200 hover:border-indigo-400/40 lg:gap-1.5"
                  >
                    <div className="min-w-0 space-y-1 lg:space-y-0.5">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <h3 className="text-sm font-semibold leading-tight text-zinc-50 sm:truncate">
                            {displayTitle}
                          </h3>
                          {subtitle ? (
                            <p className="text-[10px] font-medium leading-tight text-indigo-300/80 sm:truncate">
                              {subtitle}
                            </p>
                          ) : null}
                        </div>
                        <div className="flex shrink-0 items-center gap-2">
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 rounded-md border border-white/10 bg-white/[0.04] px-2 py-1 text-[11px] font-medium text-zinc-200 transition-colors hover:border-indigo-400/40 hover:text-indigo-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 sm:py-0.5"
                          >
                            <Github className="h-3 w-3" />
                            GitHub
                          </a>
                          {hasLiveDemo ? (
                            <a
                              href={project.demo}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1 rounded-md border border-indigo-400/25 bg-indigo-500/10 px-2 py-1 text-[11px] font-medium text-indigo-300 transition-colors hover:border-indigo-400/50 hover:text-indigo-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 sm:py-0.5"
                            >
                              <ExternalLink className="h-3 w-3" />
                              Demo
                            </a>
                          ) : null}
                        </div>
                      </div>
                      <p className="text-xs leading-snug text-zinc-400 lg:line-clamp-3 lg:text-[11.5px] 2xl:text-xs">
                        {project.summary || project.aim}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-1 border-t border-white/[0.07] pt-1.5">
                      {tags.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-indigo-400/20 bg-indigo-500/10 px-1.5 py-0.5 font-mono text-[10px] font-medium text-indigo-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          {/* Education & Certifications Column */}
          <div className="flex min-w-0 flex-col gap-3 md:col-span-2 md:grid md:grid-cols-2 lg:col-span-1 lg:flex lg:min-h-0 lg:flex-col lg:gap-2.5 2xl:gap-3">
            {/* Compact Education Card */}
            <section aria-label="Education" className={`${CARD_BASE} shrink-0 space-y-2`}>
              <div className="flex items-center justify-between">
                <h2 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-400">
                  Education
                </h2>
                <GraduationCap className="h-3.5 w-3.5 text-indigo-400" aria-hidden="true" />
              </div>

              <div className="rounded-xl border border-white/[0.08] bg-zinc-950/60 px-3 py-2">
                <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5">
                  <h3 className="text-xs font-semibold text-zinc-50 sm:truncate">
                    {primaryEdu.school}
                  </h3>
                  <span className="shrink-0 font-mono text-[10px] text-zinc-400">
                    {primaryEdu.duration}
                  </span>
                </div>
                <div className="mt-0.5 flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5">
                  <p className="text-[11px] text-zinc-300 sm:truncate">{primaryEdu.degree}</p>
                  <span className="shrink-0 font-mono text-[10px] font-medium text-indigo-300">
                    {primaryEdu.grade}
                  </span>
                </div>
              </div>

              {secondaryEdu.length > 0 ? (
                <div className="grid grid-cols-2 gap-1.5">
                  {secondaryEdu.map((entry) => (
                    <div
                      key={entry.school}
                      className="min-w-0 rounded-lg border border-white/[0.06] bg-zinc-950/45 px-2.5 py-1.5"
                    >
                      <p className="text-[11px] font-medium leading-snug text-zinc-200 sm:truncate">
                        {entry.school}
                      </p>
                      <div className="mt-0.5 flex flex-wrap items-center justify-between gap-1 font-mono text-[10px]">
                        <span className="text-indigo-300">{entry.grade}</span>
                        <span className="text-zinc-500">{entry.duration}</span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : null}
            </section>

            {/* Certifications Card (visible preview + View all modal) */}
            <section
              aria-label="Certifications"
              className={`${CARD_BASE} bento-fill-card flex flex-col gap-2`}
            >
              <div className="flex shrink-0 items-center justify-between gap-2">
                <h2 className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-400">
                  <Award className="h-3.5 w-3.5 text-indigo-400" aria-hidden="true" />
                  Certifications
                </h2>
                <button
                  type="button"
                  onClick={() => setCertsOpen(true)}
                  className="cursor-pointer rounded-md border border-white/10 bg-zinc-950/60 px-2 py-0.5 font-mono text-[10px] font-medium text-indigo-300 transition-colors hover:border-indigo-400/40 hover:bg-indigo-500/10 hover:text-indigo-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                >
                  View all {certifications.length}
                </button>
              </div>

              <ul className="flex flex-col gap-1.5">
                {visibleCerts.map((cert) => (
                  <li
                    key={`${cert.title}-${cert.issuer}-${cert.year}`}
                    className="flex shrink-0 items-start justify-between gap-2.5 rounded-lg border border-white/[0.06] bg-zinc-950/50 px-2.5 py-2 sm:items-center sm:py-1.5"
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-medium leading-snug text-zinc-200 sm:truncate">
                        {cert.title}
                      </p>
                      <p className="text-[10px] leading-snug text-zinc-500 sm:truncate">
                        {cert.issuer}
                      </p>
                    </div>
                    <span className="shrink-0 whitespace-nowrap font-mono text-[10px] text-zinc-400">
                      {cert.year}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>

        {/* Bottom Compact Strip: Tech Stack (3 columns with inline rows) */}
        <section aria-label="Tech stack" className={`${CARD_BASE} shrink-0 px-3.5 py-3 lg:px-3 lg:py-2.5`}>
          <h2 className="mb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-400 lg:mb-1.5">
            Tech Stack
          </h2>

          <div className="grid grid-cols-1 gap-x-6 gap-y-2.5 md:grid-cols-2 lg:grid-cols-3 lg:gap-y-2 lg:divide-x lg:divide-white/10">
            {skillColumns.map((column, idx) => (
              <div
                key={column.id}
                className={`flex min-w-0 flex-col gap-1.5 ${
                  idx > 0 ? "lg:pl-5" : ""
                } ${idx === 2 ? "md:col-span-2 lg:col-span-1" : ""}`}
              >
                {column.rows.map((row) => (
                  <div key={row.label} className="flex flex-wrap items-baseline gap-1.5 sm:gap-2">
                    <span className="shrink-0 text-[10px] font-semibold uppercase tracking-wider text-zinc-400">
                      {row.label}:
                    </span>
                    {row.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[11px] text-zinc-200 transition-colors hover:border-indigo-400/40 hover:text-white"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Contact Modal (server-only Resend form + mailto) */}
      <ContactModal open={contactOpen} onOpenChange={setContactOpen} />

      {/* All Certifications Modal */}
      <Dialog open={certsOpen} onOpenChange={setCertsOpen}>
        <DialogContent className="dark-scrollbar max-h-[90dvh] w-[calc(100%-1.5rem)] overflow-y-auto border-white/10 bg-zinc-900 p-4 text-zinc-100 sm:max-w-lg sm:rounded-2xl sm:p-6">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-lg font-semibold text-zinc-50">
              <Award className="h-4 w-4 text-indigo-400" aria-hidden="true" />
              All Certifications ({certifications.length})
            </DialogTitle>
            <DialogDescription className="text-zinc-400">
              Complete list of certifications, virtual internships, and hackathons.
            </DialogDescription>
          </DialogHeader>

          <ul className="dark-scrollbar max-h-[60dvh] space-y-2 overflow-y-auto pr-1">
            {certifications.map((cert) => (
              <li
                key={`${cert.title}-${cert.issuer}-${cert.year}`}
                className="flex items-start justify-between gap-3 rounded-xl border border-white/[0.08] bg-zinc-950/60 px-3.5 py-2.5"
              >
                <div className="min-w-0">
                  <p className="text-sm font-medium leading-snug text-zinc-100">{cert.title}</p>
                  <p className="mt-0.5 text-xs text-zinc-400">{cert.issuer}</p>
                </div>
                <span className="shrink-0 whitespace-nowrap font-mono text-xs text-zinc-400">
                  {cert.year}
                </span>
              </li>
            ))}
          </ul>
        </DialogContent>
      </Dialog>
    </div>
  );
}
