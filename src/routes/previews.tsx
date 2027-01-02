import { useState, type CSSProperties } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Maximize2, Minimize2 } from "lucide-react";

type ThemePreview = {
  id: number;
  name: string;
  tag: string;
  description: string;
  baseColor: string;
  layers: Array<{ style: CSSProperties }>;
  isLight?: boolean;
  cardClass: string;
  subCardClass: string;
  headingClass: string;
  mutedClass: string;
  primaryBtnClass: string;
  secondaryBtnClass: string;
  statWrapClass: string;
  statValueClass: string;
  pillClass: string;
  techPillClass: string;
};

const NOISE_SVG =
  "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E\")";

// Shared restrained 3-tier dark surfaces (#09090b -> #101116 -> #181920)
const DARK_BASE = {
  cardClass:
    "border-white/[0.08] bg-[#101116] shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]",
  subCardClass: "border-white/[0.07] bg-[#181920]",
  headingClass: "text-zinc-100",
  mutedClass: "text-zinc-500",
  secondaryBtnClass: "border-white/[0.08] bg-[#181920] text-zinc-200",
  statWrapClass: "border-white/[0.07] bg-[#181920]",
  pillClass: "border border-white/[0.08] bg-[#101116] text-zinc-300",
  techPillClass: "border-white/[0.08] bg-[#181920] text-zinc-300",
};

const EDGE_MASK: CSSProperties = {
  maskImage: "radial-gradient(ellipse at center, black 45%, transparent 95%)",
  WebkitMaskImage: "radial-gradient(ellipse at center, black 45%, transparent 95%)",
};

const THEMES: ThemePreview[] = [
  {
    id: 1,
    name: "Soft Midnight Dot Matrix",
    tag: "Active · Indigo",
    description: "3-tier dark surfaces with 4% masked dots and a 5.5% top-center indigo wash.",
    baseColor: "#09090b",
    layers: [
      {
        style: {
          background:
            "radial-gradient(900px 460px at 50% -10%, rgba(99, 102, 241, 0.055), transparent 65%), #09090b",
        },
      },
      {
        style: {
          backgroundImage: "radial-gradient(rgba(255, 255, 255, 0.04) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
          ...EDGE_MASK,
        },
      },
    ],
    ...DARK_BASE,
    primaryBtnClass: "bg-indigo-500 text-white",
    statValueClass: "text-indigo-400",
  },
  {
    id: 2,
    name: "Slate Halo",
    tag: "Dark · Indigo",
    description: "Pure 3-tier obsidian with a restrained 5% slate-indigo glow at top center.",
    baseColor: "#09090b",
    layers: [
      {
        style: {
          background:
            "radial-gradient(960px 440px at 50% -12%, rgba(99, 102, 241, 0.06), transparent 65%), #09090b",
        },
      },
    ],
    ...DARK_BASE,
    primaryBtnClass: "bg-indigo-500 text-white",
    statValueClass: "text-indigo-400",
  },
  {
    id: 3,
    name: "Subtle Matte Film Grain",
    tag: "Dark · Textured",
    description: "Obsidian with ultra-fine grain texture and a 5% top-center spotlight.",
    baseColor: "#09090b",
    layers: [
      {
        style: {
          background:
            "radial-gradient(880px 440px at 50% -10%, rgba(148, 163, 184, 0.055), transparent 62%), #09090b",
        },
      },
      {
        style: {
          backgroundImage: NOISE_SVG,
          opacity: 0.035,
          mixBlendMode: "overlay",
        },
      },
    ],
    ...DARK_BASE,
    primaryBtnClass: "bg-indigo-500 text-white",
    statValueClass: "text-indigo-400",
  },
  {
    id: 4,
    name: "Subtle Grid Matrix",
    tag: "Dark · Grid",
    description: "Crisp 4% technical grid lines faded softly at edges with neutral monochrome pills.",
    baseColor: "#09090b",
    layers: [
      {
        style: {
          background:
            "radial-gradient(900px 420px at 50% -10%, rgba(148, 163, 184, 0.05), transparent 65%), #09090b",
        },
      },
      {
        style: {
          backgroundImage:
            "linear-gradient(to right, rgba(255, 255, 255, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.04) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
          ...EDGE_MASK,
        },
      },
    ],
    ...DARK_BASE,
    primaryBtnClass: "bg-indigo-500 text-white",
    statValueClass: "text-indigo-400",
  },
  {
    id: 5,
    name: "Pure Obsidian Flat",
    tag: "Ultra-Minimal",
    description: "Zero glow, zero pattern — pure 3-tier contrast (#09090b / #101116 / #181920).",
    baseColor: "#09090b",
    layers: [{ style: { background: "#09090b" } }],
    ...DARK_BASE,
    primaryBtnClass: "bg-indigo-500 text-white",
    statValueClass: "text-indigo-400",
  },
  {
    id: 6,
    name: "Restrained Teal",
    tag: "Dark · Teal",
    description: "3-tier dark surfaces with a 5% top teal wash and teal strictly on CTA & rating.",
    baseColor: "#09090b",
    layers: [
      {
        style: {
          background:
            "radial-gradient(900px 460px at 50% -10%, rgba(20, 184, 166, 0.055), transparent 65%), #09090b",
        },
      },
    ],
    ...DARK_BASE,
    primaryBtnClass: "bg-teal-500 text-zinc-950 font-semibold",
    statValueClass: "text-teal-400",
  },
  {
    id: 7,
    name: "Restrained Sky",
    tag: "Dark · Sky",
    description: "3-tier dark surfaces with a 5% top sky wash and sky accent strictly on CTA & rating.",
    baseColor: "#09090b",
    layers: [
      {
        style: {
          background:
            "radial-gradient(900px 460px at 50% -10%, rgba(56, 189, 248, 0.055), transparent 65%), #09090b",
        },
      },
    ],
    ...DARK_BASE,
    primaryBtnClass: "bg-sky-500 text-zinc-950 font-semibold",
    statValueClass: "text-sky-400",
  },
  {
    id: 8,
    name: "Restrained Amber",
    tag: "Dark · Amber",
    description: "3-tier dark surfaces with a 5% warm top wash and amber strictly on CTA & rating.",
    baseColor: "#09090b",
    layers: [
      {
        style: {
          background:
            "radial-gradient(900px 460px at 50% -10%, rgba(245, 158, 11, 0.05), transparent 65%), #09090b",
        },
      },
    ],
    ...DARK_BASE,
    primaryBtnClass: "bg-amber-500 text-zinc-950 font-semibold",
    statValueClass: "text-amber-400",
  },
  {
    id: 9,
    name: "Restrained Blue",
    tag: "Dark · Blue",
    description: "3-tier dark surfaces with a 5.5% top blue wash and blue strictly on CTA & rating.",
    baseColor: "#09090b",
    layers: [
      {
        style: {
          background:
            "radial-gradient(900px 460px at 50% -10%, rgba(59, 130, 246, 0.055), transparent 65%), #09090b",
        },
      },
    ],
    ...DARK_BASE,
    primaryBtnClass: "bg-blue-500 text-white",
    statValueClass: "text-blue-400",
  },
  {
    id: 10,
    name: "Restrained Emerald",
    tag: "Dark · Emerald",
    description: "3-tier dark surfaces with 4% masked dots and emerald strictly on CTA & rating.",
    baseColor: "#09090b",
    layers: [
      {
        style: {
          background:
            "radial-gradient(900px 460px at 50% -10%, rgba(16, 185, 129, 0.05), transparent 65%), #09090b",
        },
      },
      {
        style: {
          backgroundImage: "radial-gradient(rgba(255, 255, 255, 0.04) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
          ...EDGE_MASK,
        },
      },
    ],
    ...DARK_BASE,
    primaryBtnClass: "bg-emerald-500 text-zinc-950 font-semibold",
    statValueClass: "text-emerald-400",
  },
  {
    id: 11,
    name: "Restrained Rose",
    tag: "Dark · Rose",
    description: "3-tier dark surfaces with a 5% top rose wash and rose strictly on CTA & rating.",
    baseColor: "#09090b",
    layers: [
      {
        style: {
          background:
            "radial-gradient(900px 460px at 50% -10%, rgba(244, 63, 94, 0.05), transparent 65%), #09090b",
        },
      },
    ],
    ...DARK_BASE,
    primaryBtnClass: "bg-rose-500 text-white",
    statValueClass: "text-rose-400",
  },
  {
    id: 12,
    name: "Clean Paper Light",
    tag: "Light · Cobalt",
    description: "Crisp daytime off-white with subtle dots, pure white cards & cobalt accent.",
    baseColor: "#f4f6fa",
    isLight: true,
    layers: [
      {
        style: {
          background:
            "radial-gradient(840px 420px at 50% -10%, rgba(37, 99, 235, 0.08), transparent 65%), linear-gradient(180deg, #f8fafc 0%, #f1f5f9 100%)",
        },
      },
      {
        style: {
          backgroundImage: "radial-gradient(rgba(15, 23, 42, 0.09) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        },
      },
    ],
    cardClass: "border-slate-200 bg-white/95 shadow-sm",
    subCardClass: "border-slate-200/80 bg-slate-50",
    headingClass: "text-slate-900",
    mutedClass: "text-slate-500",
    primaryBtnClass: "bg-blue-600 text-white",
    secondaryBtnClass: "border-slate-300 bg-white text-slate-800",
    statWrapClass: "border-blue-200 bg-blue-50",
    statValueClass: "text-blue-700",
    pillClass: "bg-blue-50 text-blue-700 border border-blue-200/70",
    techPillClass: "border-slate-200 bg-slate-50 text-slate-700",
  },
];

function ThemeBackdrop({ theme }: { theme: ThemePreview }) {
  return (
    <div
      className="pointer-events-none absolute inset-0"
      style={{ backgroundColor: theme.baseColor }}
    >
      {theme.layers.map((layer, i) => (
        <div key={i} className="absolute inset-0" style={layer.style} />
      ))}
    </div>
  );
}

function MiniBentoMock({ theme }: { theme: ThemePreview }) {
  const dotBadge = theme.isLight
    ? "border-emerald-200 bg-emerald-50 text-emerald-700"
    : "border-white/[0.08] bg-[#181920] text-zinc-300";

  return (
    <div className="relative z-10 grid h-full grid-cols-3 grid-rows-[auto_1fr_auto] gap-2 p-3">
      {/* Hero mini */}
      <div
        className={`col-span-2 flex flex-col justify-between rounded-xl border p-2.5 ${theme.cardClass}`}
      >
        <div
          className={`inline-flex w-fit items-center gap-1.5 rounded-full border px-2 py-0.5 text-[9px] ${dotBadge}`}
        >
          <span
            className={`h-1.5 w-1.5 rounded-full ${theme.isLight ? "bg-emerald-500" : "bg-emerald-400"}`}
          />
          Open to Opportunities
        </div>
        <div className="mt-1.5 space-y-1">
          <div className={`text-sm font-bold ${theme.headingClass}`}>Kurma Siddartha</div>
          <div
            className={`h-1.5 w-4/5 rounded ${theme.isLight ? "bg-slate-200" : "bg-zinc-700/70"}`}
          />
        </div>
        <div className="mt-2 flex gap-1.5">
          <span className={`rounded-md px-2 py-0.5 text-[9px] font-medium ${theme.primaryBtnClass}`}>
            View Resume
          </span>
          <span className={`rounded-md border px-2 py-0.5 text-[9px] ${theme.secondaryBtnClass}`}>
            Contact Me
          </span>
        </div>
      </div>

      {/* CP mini */}
      <div className={`flex flex-col justify-between rounded-xl border p-2.5 ${theme.cardClass}`}>
        <div className={`text-[8px] font-semibold uppercase tracking-wider ${theme.mutedClass}`}>
          Problem Solving
        </div>
        <div className={`rounded-lg border px-2 py-1.5 ${theme.statWrapClass}`}>
          <div className="flex items-center justify-between">
            <span className={`text-[9px] ${theme.headingClass}`}>LeetCode</span>
            <span className={`font-mono text-xs font-bold ${theme.statValueClass}`}>1744</span>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-1">
          <div
            className={`rounded border px-1.5 py-1 text-[8px] ${theme.subCardClass} ${theme.mutedClass}`}
          >
            CC <span className={`font-mono ${theme.headingClass}`}>1497</span>
          </div>
          <div
            className={`rounded border px-1.5 py-1 text-[8px] ${theme.subCardClass} ${theme.mutedClass}`}
          >
            CF <span className={`font-mono ${theme.headingClass}`}>1176</span>
          </div>
        </div>
      </div>

      {/* Projects mini */}
      <div className={`col-span-2 grid grid-cols-2 gap-1.5 rounded-xl border p-2 ${theme.cardClass}`}>
        {["HireSphere", "QuickChat", "SkillBridge", "TaskFlow"].map((name) => (
          <div
            key={name}
            className={`flex flex-col justify-between rounded-lg border p-2 ${theme.subCardClass}`}
          >
            <div className={`text-[10px] font-semibold ${theme.headingClass}`}>{name}</div>
            <div className="mt-1 flex gap-1">
              <span className={`rounded px-1 py-0.5 font-mono text-[7px] ${theme.pillClass}`}>
                API
              </span>
              <span className={`rounded px-1 py-0.5 font-mono text-[7px] ${theme.pillClass}`}>
                DB
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Edu/Certs mini */}
      <div className={`flex flex-col gap-1.5 rounded-xl border p-2 ${theme.cardClass}`}>
        <div className={`rounded-lg border p-1.5 ${theme.subCardClass}`}>
          <div className={`text-[9px] font-semibold ${theme.headingClass}`}>CVR College</div>
          <div className={`font-mono text-[8px] ${theme.mutedClass}`}>CGPA 8.44</div>
        </div>
        <div className={`flex-1 rounded-lg border p-1.5 ${theme.subCardClass}`}>
          <div className={`text-[9px] ${theme.headingClass}`}>Smart Coder</div>
          <div className={`text-[8px] ${theme.mutedClass}`}>Oracle AI Found.</div>
        </div>
      </div>

      {/* Tech stack mini */}
      <div
        className={`col-span-3 flex flex-wrap items-center gap-1 rounded-xl border px-2.5 py-2 ${theme.cardClass}`}
      >
        {["Java", "Spring Boot", "React.js", "Node.js", "MongoDB", "MySQL", "LLM APIs"].map(
          (tech) => (
            <span
              key={tech}
              className={`rounded border px-1.5 py-0.5 font-mono text-[8px] ${theme.techPillClass}`}
            >
              {tech}
            </span>
          ),
        )}
      </div>
    </div>
  );
}

export const Route = createFileRoute("/previews")({
  head: () => ({
    meta: [{ title: "Background Previews — Kurma Siddartha" }],
  }),
  component: BackgroundPreviews,
});

function BackgroundPreviews() {
  const [fullscreenId, setFullscreenId] = useState<number | null>(null);
  const activeTheme = THEMES.find((t) => t.id === fullscreenId) ?? null;

  if (activeTheme) {
    return (
      <div
        className={`relative min-h-screen w-full overflow-hidden ${
          activeTheme.isLight ? "text-slate-900" : "text-zinc-100"
        }`}
      >
        <ThemeBackdrop theme={activeTheme} />

        <div className="relative z-10 mx-auto flex min-h-screen max-w-6xl flex-col justify-center p-4 pb-24 sm:p-8">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className={`font-mono text-xs ${activeTheme.statValueClass}`}>
                Theme #{activeTheme.id} · {activeTheme.tag}
              </span>
              <h1 className={`text-xl font-bold ${activeTheme.headingClass}`}>{activeTheme.name}</h1>
              <p className={`text-xs ${activeTheme.mutedClass}`}>{activeTheme.description}</p>
            </div>
            <button
              type="button"
              onClick={() => setFullscreenId(null)}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-medium transition-colors ${activeTheme.secondaryBtnClass}`}
            >
              <Minimize2 className="h-3.5 w-3.5" />
              Back to Grid
            </button>
          </div>

          <div className="h-[540px] w-full rounded-2xl border border-white/[0.08] bg-transparent">
            <MiniBentoMock theme={activeTheme} />
          </div>
        </div>

        {/* Floating theme switcher */}
        <div className="fixed bottom-4 left-1/2 z-20 flex max-w-[94vw] -translate-x-1/2 flex-wrap items-center justify-center gap-1.5 rounded-2xl border border-white/[0.08] bg-[#101116]/90 p-2 shadow-xl backdrop-blur-md">
          {THEMES.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setFullscreenId(t.id)}
              className={`cursor-pointer rounded-lg px-2.5 py-1 font-mono text-xs transition-colors ${
                t.id === activeTheme.id
                  ? "bg-white font-semibold text-zinc-950"
                  : "border border-white/[0.08] bg-[#181920] text-zinc-300 hover:border-white/20 hover:text-white"
              }`}
            >
              #{t.id}
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#09090b] px-4 py-6 text-zinc-100 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-xl font-bold tracking-tight text-zinc-50 sm:text-2xl">
              Theme &amp; Background Previews ({THEMES.length})
            </h1>
            <p className="mt-0.5 text-xs text-zinc-400 sm:text-sm">
              Restrained 3-tier dark themes (<span className="font-mono text-zinc-300">#09090b</span>{" "}
              / <span className="font-mono text-zinc-300">#101116</span> /{" "}
              <span className="font-mono text-zinc-300">#181920</span>) plus Clean Paper Light.
            </p>
          </div>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/[0.08] bg-[#101116] px-3.5 py-2 text-xs font-medium text-zinc-200 transition-colors hover:border-indigo-400/40 hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Portfolio
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {THEMES.map((theme) => (
            <article
              key={theme.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#101116] shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] transition-colors hover:border-white/[0.16]"
            >
              <div className="relative h-64 w-full overflow-hidden border-b border-white/[0.08]">
                <ThemeBackdrop theme={theme} />
                <MiniBentoMock theme={theme} />
              </div>

              <div className="flex items-start justify-between gap-3 p-4">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className={`font-mono text-xs font-semibold ${theme.statValueClass}`}>
                      #{theme.id}
                    </span>
                    <h2 className="truncate text-sm font-semibold text-zinc-100">{theme.name}</h2>
                  </div>
                  <p className="mt-1 text-xs leading-snug text-zinc-400">{theme.description}</p>
                </div>

                <div className="flex shrink-0 flex-col items-end gap-1.5">
                  <span className="whitespace-nowrap rounded-md border border-white/[0.08] bg-[#181920] px-2 py-0.5 text-[10px] font-medium text-zinc-300">
                    {theme.tag}
                  </span>
                  <button
                    type="button"
                    onClick={() => setFullscreenId(theme.id)}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-white/[0.08] bg-[#181920] px-2.5 py-1 text-[11px] font-medium text-zinc-200 transition-colors hover:border-indigo-400/40 hover:text-white"
                  >
                    <Maximize2 className="h-3 w-3" />
                    Fullscreen
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
