import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Award,
  Code2,
  Database,
  ExternalLink,
  FileText,
  Github,
  Globe,
  GraduationCap,
  Linkedin,
  Mail,
  Network,
  ShieldCheck,
  Trophy,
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
import { certifications, certificationsFolderUrl } from "../data/certifications";
import { skillColumns } from "../data/skills";
import "../styles/portfolio.css";

function LeetCodeIcon({ className, colored = false }) {
  if (colored) {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
        <path
          fill="#FFA116"
          d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0z"
        />
        <path
          className="fill-[#B3B3B3] transition-colors duration-200 group-hover:fill-[#262626]"
          d="M10.617 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z" />
    </svg>
  );
}

function CodeChefIcon({ className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={`fill-[#f4f4f5] transition-colors duration-200 group-hover:fill-[#18181b] ${className}`}
    >
      <path d="M11.2574.0039c-.37.0101-.7353.041-1.1003.095C9.6164.153 9.0766.4236 8.482.694c-.757.3244-1.5147.6486-2.2176.7027-1.1896.3785-1.568.919-1.8925 1.3516 0 .054-.054.1079-.054.1079-.4325.865-.4873 1.73-.325 2.5952.1621.5407.3786 1.0282.5408 1.5148.3785 1.0274.7578 2.0007.92 3.1362.1622.3244.3235.7571.4316 1.1897.2704.8651.542 1.8383 1.353 2.5952l.0057-.0028c.0175.0183.0301.0387.0482.0568.0072-.0036.0141-.0063.0213-.0099l-.0213-.5849c.6489-.9733 1.5673-1.6221 2.865-1.8925.5195-.1093 1.081-.1497 1.6625-.1278a8.7733 8.7733 0 0 1 1.7988.2357c1.4599.3785 2.595 1.1358 2.6492 1.7846.0273.3549.0398.6952.0326 1.0364-.001.064-.0046.1285-.007.193l.1362.0682c.075-.0375.1424-.107.2059-.1902.0008-.001.002-.002.0028-.0028.0018-.0023.0039-.0061.0057-.0085.0396-.0536.0747-.1236.1107-.1931.0188-.0377.0372-.0866.0554-.1292.2048-.4622.362-1.1536.538-1.9635.0541-.2703.1092-.4864.1633-.7027.4326-.9733 1.0266-1.8382 1.6213-2.6492.9733-1.3518 1.8928-2.5962 1.7846-4.0561-1.784-3.4608-4.2718-4.0017-5.5695-4.272-.2163-.0541-.3233-.0539-.4856-.108-1.3382-.2433-2.4945-.3953-3.6046-.3648zm5.0428 14.3788a9.8602 9.8602 0 0 0-.0326-.9824c-.0541-.703-1.1892-1.46-2.7032-1.8386-.588-.1336-1.1764-.2142-1.7448-.2356-.539-.0137-1.0657.0248-1.5546.1277-1.2436.2704-2.2162.9193-2.811 1.8925l.0511 1.431c.6672-.3558 1.7326-.8747 3.139-.9994.0662-.0059.1368-.0059.2044-.0099.1177-.013.2667-.044.4444-.044 1.6075 0 3.2682.5336 4.8767 1.6483.039-.2744.0611-.549.071-.8234l.044.0227c.0028-.0622.0143-.1268.0156-.1888zM11.256.0578c.1239-.0034.2538.01.379.0114-.23-.0022-.4588.0026-.6871.0156.103-.0061.2046-.0242.308-.027zm.4983.0156c.6552.014 1.3255.0711 2.0387.1803-.6834-.0987-1.3646-.1671-2.0387-.1803zm-1.3147.0554c-.076.0087-.1527.0133-.2285.0241-.8168.1167-1.7742.7015-2.75 1.045.3545-.1323.7143-.2957 1.0747-.4501C9.0765.4774 9.6705.207 10.1571.1529c.0939-.0139.1886-.0133.2825-.0241zm-.2285.24c.1622 0 .3787-.0002.5409.0539-.1425-.0357-.2595-.026-.3706-.0142a1.174 1.174 0 0 1 .3166.0681c.5796 1.0012-.4264 5.2791-.6786 8.1492.1559 1.0276.3138 1.9963.4628 2.7201-.7029-1.7843-1.4067-4.921-1.5148-7.354-.054-.9733.001-1.8386.2172-2.4874C9.401.8557 9.7244.4228 10.2111.3687zm3.1361.271c-.811 2.1088-.9184 6.1092-.9725 7.3528-.054.5407-.0001 1.73.054 2.5952 0 .2163.054.4325.054.6488 0-.2163-.054-.3786-.054-.5948-.4326-3.2442-.974-7.1362.9185-10.002zm3.352.3777c-.2704 2.1628-1.4047 3.191-1.7832 5.2998-.1081 1.6762-.325 3.6222-.379 5.2984-.0541-1.6762-.0007-3.4601.2697-5.2444.2703-1.8384.8651-3.6776 1.8925-5.3538zm-10.381.433c-.3581.1194-.632.248-.8575.3805.2317-.1358.4996-.2666.8575-.3805zm.2101.1974c.2155.0025.4384.0734.6006.2357-.0067-.004-.0078-.0033-.0142-.0071.1331.0929.2666.2093.3932.3847-.2036.9673.2553 3.0317.0398 4.6694.0763 1.5485.0717 3.1804.849 4.4594-.9796-1.5107-1.176-3.4375-1.3218-5.236-.1128-1.0907-.2035-2.0969-.4642-2.9033-.144-.3047-.2684-.5745-.3833-.822-.0247-.0369-.0447-.0784-.071-.1135-.1082-.1082-.1619-.2696-.1619-.3777 0-.054.0539-.1618.108-.1618.054-.0541.1616-.0553.2157-.1094a1.013 1.013 0 0 1 .2101-.0184zm-1.3459.6133c-.0604.0201-.0923.041-.1405.061.1768-.034.3617.0339.5196.318-.1877.8916.4364 3.3685.4288 5.104.3124 1.8478.5496 3.8498 1.5716 5.1152C6.3723 11.5076 5.886 9.1286 5.5076 7.128 5.183 5.56 4.9125 4.2086 4.3718 3.776c-.054-.1081-.1079-.163-.1079-.2711 0-.1622-.0002-.3786.1079-.5949-.2772.6337-.4047 1.2673-.3706 1.901-.0445-.6487.0857-1.2905.3706-1.901 0-.054.054-.0538.054-.1079.012-.016.0314-.0349.044-.0511.0618-.0983.1308-.189.2257-.257.0557-.0615.0965-.1191.159-.1817-.0526.0555-.0872.1092-.1335.1647.0273-.018.0523-.0368.0838-.0525.1081-.1082.2154-.1633.3776-.1633zm-.3776.1633c-.0038.0075-.0076.0111-.0114.0184.0125-.0099.0242-.0208.037-.0298-.0074.0037-.0182.0077-.0256.0114zm14.7608 1.1343c-.0017.0052-.004.0104-.0057.0156.0378-.005.0751-.0173.1135-.0156-.0378-.0022-.0763.0103-.115.0199-.8634 2.6418-1.8874 5.2844-2.9118 7.9262a.0184.0184 0 0 1-.0015.0028c-.0874.4652-.234.8842-.5395 1.1898.4326-.4867.4854-1.1907.5395-2.0558.054-.811.0544-1.6761.487-2.5413 0-.0531.0012-.1058.0525-.159.0003-.0009.0012-.0019.0015-.0028.0973-.3524.202-.6885.3166-1.018.4183-1.2896 1.1396-3.1653 2.0131-3.3405.0163-.0052.034-.018.0497-.0213zM8.3726 16.2113l-.3238.1079c.1623.2163.2696.379.3777.433.1081.054.2168.108.379.108.0541 0 .1618 0 .2159-.054l.812-.2698c.0541 0 .1078-.054.1619-.054.1081 0 .1616 0 .2697.054l.2712.2698.2697-.054c-.1081-.1622-.2695-.3236-.3776-.3776-.1082-.0541-.2169-.1094-.379-.1094h-.108l-.866.3252h-.1618c-.1082 0-.2157 0-.2698-.054-.054-.054-.163-.1629-.2712-.3251zm-2.5953.541c-.2703.1621-.649.4324-1.1897.6487-.5407.2163-.9734.4325-1.1897.6488-.2163.2163-.3237.4326-.3237.6488 0 .1082.0537.1632.1618.2172.054.0541.1632.0539.2172.108.757.3244 1.5133.7019 2.2162 1.0803.1082.0541.2171.1632.2712.2173.054.054.1078.054.1618.054.1082 0 .2695-.0538.3777-.162.1081-.108.1632-.217.1632-.325 0-.1082-.055-.1618-.1632-.2158 0 0-.4328-.2165-1.1898-.541-.4866-.2162-.9179-.4326-1.1883-.5948.1623-.2704.486-.4865.9726-.7028.5407-.2163.9196-.4326 1.0818-.5948.054-.0541.054-.1078.054-.1619 0-.054-.0539-.1631-.108-.2172-.054-.054-.163-.1079-.2711-.1079zm11.247 0c-.054 0-.1618.0537-.2158.1078-.0541.1081-.1093.1632-.1093.2172v.054c.1622.1622.3797.2695.7041.3776.2704.054.5403.1632.8107.2172.3244.1082.5407.2693.6488.4856v.0553c0 .0541-.1088.1616-.3251.2698-.1082.054-.3245.2167-.5949.433-.2703.1622-.4326.3236-.5948.3776-.2163.1082-.3776.217-.4316.3252-.0541.054-.054.1077-.054.1618 0 .1081.0539.1077.108.2158.054.1081.1616.1093.2157.1093.054 0 .1078-.0554.1619-.0554.2703-.1622.6492-.3782 1.0818-.7567.4866-.3784.8655-.6484 1.0818-.8106.2163-.1082.3237-.2169.3237-.379 0-.0541.0002-.1618-.1079-.2159-.3785-.4325-.9185-.7022-1.5674-.9185-.1081-.0541-.2704-.1092-.5948-.1633-.1622-.054-.3249-.1079-.433-.1079zm-2.9743.8106c-.2704 0-.4866.055-.6488.2172-.2163.1622-.2699.4323-.2158.7567 0 .2703.1075.4865.2697.7027.1622.2163.3786.3252.5949.3252.1622 0 .2708-.0553.433-.1094.2703-.1622.379-.4319.379-.9185 0-.3785-.109-.6485-.2711-.8107-.1622-.1081-.3246-.1632-.541-.1632zm-4.4877.054c-.2704 0-.4866.055-.6488.2171-.2163.1622-.27.4323-.2158.7567 0 .2704.1075.4865.2697.7028s.3786.3251.5949.3251c.1622 0 .2708-.0552.433-.1093.2703-.1622.3776-.432.3776-.9186 0-.4325-.1075-.7025-.2697-.8106-.1622-.1082-.3247-.1633-.541-.1633zm0 .6501c.1622 0 .2711.1076.2711.2698 0 .1622-.163.2697-.2711.2697-.1622 0-.2698-.1075-.2698-.2697s.1076-.2698.2698-.2698zm4.3798.054c.1622 0 .2711.1075.2711.2697 0 .1082-.109.2698-.2711.2698-.1622 0-.2698-.1076-.2698-.2698 0-.1622.1076-.2697.2698-.2697zm-2.7032 2.1083l.1619.3237c.054.1081.1076.163.2158.2711.054.054.163.1619.2712.1619h.1078c.1082 0 .1618 0 .2158-.054.0541-.054.1632-.0538.2173-.1079l.1618-.1618c.054-.054.108-.1092.108-.1633.054-.054.0537-.1078.1078-.1618 0-.0541.054-.108.054-.108-.0541.1082-.1618.2156-.2158.3238-.1082.054-.1616.1632-.2698.1632-.1081.0541-.217.054-.3251.054s-.2157.0001-.2697-.054c-.1082 0-.1632-.0538-.2173-.1079l-.1618-.1632c-.054-.0541-.1078-.1618-.1619-.2158zm-.866 1.0278c-1.1355 0-1.8377 1.5136-3.4598.1619-.4326 2.6494 2.7583 2.866 4.11 1.7306.9192-.811.6475-1.9465-.6502-1.8925zm2.8664 0c-1.2977-.054-1.568 1.0815-.6488 1.8925 1.3518 1.1355 4.5412.9188 4.1087-1.7306-1.6221 1.3517-2.2703-.1619-3.4599-.1619z" />
    </svg>
  );
}

function CodeforcesIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <rect x="1.5" y="9" width="5" height="12" rx="1.2" fill="#FFC107" />
      <rect x="9.5" y="3" width="5" height="18" rx="1.2" fill="#1F8ACB" />
      <rect x="17.5" y="11" width="5" height="10" rx="1.2" fill="#F44336" />
    </svg>
  );
}

const CP_ICONS = {
  CodeChef: CodeChefIcon,
  Codeforces: CodeforcesIcon,
};

const SOCIAL_STYLES = {
  github: "text-white hover:bg-zinc-100 hover:text-[#18181b] hover:ring-white/40",
  linkedin: "text-[#0A66C2] hover:bg-zinc-100 hover:ring-[#0A66C2]/55",
  leetcode: "hover:bg-zinc-100 hover:ring-[#FFA116]/60",
  email: "text-[#EA4335] hover:bg-zinc-100 hover:ring-[#EA4335]/55",
};

const SOCIAL_ICONS = {
  github: Github,
  linkedin: Linkedin,
  leetcode: LeetCodeIcon,
  email: Mail,
};

const CERT_ICONS = {
  award: Award,
  code: Code2,
  database: Database,
  globe: Globe,
  network: Network,
  shield: ShieldCheck,
  trophy: Trophy,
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
                      className={`group inline-flex h-10 w-10 items-center justify-center rounded-xl bg-zinc-950/60 ring-1 ring-white/10 transition-all duration-200 hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 sm:h-9 sm:w-9 sm:rounded-lg ${
                        SOCIAL_STYLES[social.id] ||
                        "text-white hover:bg-zinc-100 hover:text-[#18181b] hover:ring-white/40"
                      }`}
                    >
                      {social.id === "leetcode" ? (
                        <LeetCodeIcon colored className="h-5 w-5" />
                      ) : (
                        <Icon className="h-[18px] w-[18px]" strokeWidth={2.1} />
                      )}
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
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-zinc-950/60 ring-1 ring-white/10 transition-all duration-200 group-hover:bg-zinc-100 group-hover:ring-white/25 group-hover:shadow-sm">
                    <LeetCodeIcon colored className="h-5 w-5" />
                  </span>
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
                {statsData.secondary.map((item) => {
                  const PlatformIcon = CP_ICONS[item.platform];
                  return (
                    <a
                      key={item.platform}
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      className="group flex min-w-0 items-center justify-between gap-1.5 rounded-xl border border-white/[0.08] bg-zinc-950/60 px-2.5 py-2 transition-colors hover:border-indigo-400/40 hover:bg-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 sm:px-3"
                    >
                      <div className="flex min-w-0 items-center gap-2">
                        {PlatformIcon ? (
                          <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-zinc-950/60 ring-1 ring-white/10 transition-all duration-200 group-hover:bg-zinc-100 group-hover:ring-white/25 group-hover:shadow-sm">
                            <PlatformIcon className="h-5 w-5" />
                          </span>
                        ) : null}
                        <div className="min-w-0">
                          <div className="truncate text-[11px] font-medium text-zinc-400 transition-colors group-hover:text-zinc-200">
                            {item.platform}
                          </div>
                          <div className="font-mono text-base font-bold tabular-nums text-zinc-100">
                            {item.rating}
                          </div>
                        </div>
                      </div>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-zinc-600 transition-colors group-hover:text-indigo-300" />
                    </a>
                  );
                })}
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
                            className="inline-flex items-center gap-1 rounded-md border border-white/10 bg-zinc-950/60 px-2 py-1 text-[11px] font-medium text-zinc-200 transition-all duration-200 hover:border-white/40 hover:bg-zinc-100 hover:text-[#18181b] hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 sm:py-0.5"
                          >
                            <Github className="h-3 w-3" />
                            GitHub
                          </a>
                          {hasLiveDemo ? (
                            <a
                              href={project.demo}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1 rounded-md border border-indigo-400/25 bg-indigo-500/10 px-2 py-1 text-[11px] font-medium text-indigo-300 transition-all duration-200 hover:border-white/40 hover:bg-zinc-100 hover:text-[#18181b] hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 sm:py-0.5"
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
                  className="cursor-pointer rounded-md border border-white/10 bg-zinc-950/60 px-2 py-0.5 font-mono text-[10px] font-medium text-indigo-300 transition-all duration-200 hover:border-white/40 hover:bg-zinc-100 hover:text-[#18181b] hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                >
                  View all
                </button>
              </div>

              <ul className="flex flex-col gap-1.5">
                {visibleCerts.map((cert) => {
                  const rowContent = (
                    <>
                      <div className="min-w-0">
                        <p className="text-xs font-medium leading-tight text-zinc-200">
                          {cert.title}
                        </p>
                        <p className="mt-0.5 text-[10px] leading-tight text-zinc-500 sm:truncate">
                          {cert.issuer}
                        </p>
                      </div>
                      <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap font-mono text-[10px] text-zinc-400">
                        {cert.year}
                        {cert.url ? (
                          <ArrowUpRight className="h-3 w-3 text-indigo-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        ) : null}
                      </span>
                    </>
                  );

                  return (
                    <li key={`${cert.title}-${cert.issuer}-${cert.year}`} className="shrink-0">
                      {cert.url ? (
                        <a
                          href={cert.url}
                          target="_blank"
                          rel="noreferrer"
                          title={`View ${cert.title}`}
                          className="group flex items-start justify-between gap-2.5 rounded-lg border border-white/[0.06] bg-zinc-950/50 px-2.5 py-2 transition-colors hover:border-indigo-400/40 hover:bg-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 sm:items-center sm:py-1.5"
                        >
                          {rowContent}
                        </a>
                      ) : (
                        <div className="flex items-start justify-between gap-2.5 rounded-lg border border-white/[0.06] bg-zinc-950/50 px-2.5 py-2 sm:items-center sm:py-1.5">
                          {rowContent}
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </section>
          </div>
        </div>

        {/* Bottom Compact Strip: Tech Stack (aligned rows across all breakpoints) */}
        <section
          aria-label="Tech stack"
          className={`${CARD_BASE} shrink-0 px-3.5 py-3 lg:px-3 lg:py-2.5`}
        >
          <h2 className="mb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-400 lg:mb-1.5">
            Tech Stack
          </h2>

          <div className="grid grid-cols-1 gap-y-2.5 md:grid-cols-2 md:gap-x-5 lg:grid-cols-[0.95fr_1.25fr_0.95fr] lg:gap-x-4 lg:gap-y-0">
            {skillColumns.map((column, idx) => (
              <div
                key={column.id}
                className={`flex min-w-0 flex-col gap-1.5 ${
                  idx === 1
                    ? "border-t border-white/10 pt-2.5 md:border-l md:border-t-0 md:pl-5 md:pt-0 lg:pl-4"
                    : idx === 2
                      ? "border-t border-white/10 pt-2.5 md:col-span-2 lg:col-span-1 lg:border-l lg:border-t-0 lg:pl-4 lg:pt-0"
                      : ""
                }`}
              >
                {column.rows.map((row) => (
                  <div key={row.label} className="flex items-baseline gap-1.5">
                    <span className="shrink-0 whitespace-nowrap text-[10px] font-semibold uppercase tracking-wider text-zinc-400">
                      {row.label}
                      <span className="text-zinc-500">:</span>
                    </span>
                    <div className="flex min-w-0 flex-1 flex-wrap gap-1.5">
                      {row.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[11px] font-semibold text-zinc-100 transition-colors hover:border-indigo-400/40 hover:text-white"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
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
        <DialogContent className="dark-scrollbar max-h-[88dvh] w-[calc(100%-1.5rem)] overflow-y-auto border-white/10 bg-zinc-900 p-4 text-zinc-100 sm:max-w-xl sm:rounded-2xl sm:p-5">
          <DialogHeader className="pr-8 text-left">
            <DialogTitle className="flex items-center gap-2.5 text-base font-semibold text-zinc-50 sm:text-lg">
              <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-indigo-400/25 bg-indigo-500/10 text-indigo-300">
                <Award className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <span>All Certifications</span>
              <span className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[11px] font-medium text-zinc-400">
                {certifications.length}
              </span>
            </DialogTitle>
            <DialogDescription className="pt-0.5 text-xs text-zinc-400 sm:text-sm">
              Complete list of certifications, virtual internships, and hackathons.
            </DialogDescription>
          </DialogHeader>

          <ul className="dark-scrollbar max-h-[62dvh] space-y-2 overflow-y-auto pr-1.5">
            {certifications.map((cert) => {
              const CertIcon = CERT_ICONS[cert.icon] || Award;
              return (
                <li
                  key={`${cert.title}-${cert.issuer}-${cert.year}`}
                  className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-zinc-950/60 px-3 py-2.5 transition-colors hover:border-indigo-400/30 sm:gap-3.5 sm:px-3.5"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/[0.07] bg-white/[0.03] text-indigo-300 sm:inline-flex">
                      <CertIcon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[13px] font-medium leading-snug text-zinc-100 sm:text-[13.5px]">
                        {cert.title}
                      </p>
                      <p className="mt-0.5 flex flex-wrap items-center gap-x-1.5 text-xs text-zinc-400">
                        <span>{cert.issuer}</span>
                        <span className="text-zinc-600" aria-hidden="true">
                          ·
                        </span>
                        <span className="font-mono text-[11px] text-zinc-400">{cert.year}</span>
                      </p>
                    </div>
                  </div>

                  {cert.url ? (
                    <a
                      href={cert.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-lg border border-indigo-400/30 bg-indigo-500/10 px-3 text-xs font-medium text-indigo-200 transition-all duration-200 hover:border-white/40 hover:bg-zinc-100 hover:text-[#18181b] hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      View
                    </a>
                  ) : (
                    <span
                      title="Certificate link coming soon"
                      className="inline-flex h-8 shrink-0 cursor-not-allowed items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-3 text-xs font-medium text-zinc-500"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      View
                    </span>
                  )}
                </li>
              );
            })}
          </ul>

          {certificationsFolderUrl ? (
            <div className="flex justify-end border-t border-white/10 pt-3">
              <a
                href={certificationsFolderUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-400/30 bg-indigo-500/10 px-3 py-1.5 text-xs font-medium text-indigo-300 transition-all duration-200 hover:border-white/40 hover:bg-zinc-100 hover:text-[#18181b] hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                View All in Google Drive
              </a>
            </div>
          ) : null}
        </DialogContent>
      </Dialog>
    </div>
  );
}
