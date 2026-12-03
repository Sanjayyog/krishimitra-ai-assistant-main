import type { ReactNode } from "react";
import { Link } from "react-router";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Bell,
  CloudRain,
  Droplets,
  FlaskConical,
  Landmark,
  Leaf,
  MapPin,
  Satellite,
  ScanLine,
  ShieldCheck,
  Sprout,
  ThermometerSun,
  TrendingUp,
  Wheat,
} from "lucide-react";

/**
 * KrishiMitra AI — cinematic introduction scenes.
 *
 * Each chapter is a photoreal cinematic plate with a slow camera move plus a
 * lightweight, code-drawn overlay. Overlays carry the actual module data
 * (soil, disease, weather, market, schemes, location) whose honesty rules the
 * app already follows:
 *   - soil N-P-K / pH are shown as soil-test values, never GPS/satellite;
 *   - AI outputs are labelled possible / advisory, never guaranteed;
 *   - market prices are clearly marked as illustrative demo data;
 *   - schemes say "check the official portal", never "you are eligible".
 */

export type IntroScene = {
  id: string;
  /** Chapter number + theme, as shown in the caption bar. */
  chapter: string;
  /** Short label for the seek chips. */
  label: string;
  /** Headline used in the player chapter list. */
  title: string;
  seconds: number;
  image: string;
  caption: string;
  render: () => ReactNode;
};

const rise = (delay = 0) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.65, delay, ease: "easeOut" as const },
});

function Glass({
  className = "",
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={`rounded-2xl border border-white/15 bg-[#04120c]/70 p-4 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.95)] backdrop-blur-md ${className}`}
    >
      {children}
    </div>
  );
}

function Title({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <motion.div {...rise(0.1)} className="max-w-xl">
      <p className="flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.32em] text-emerald-300/90 sm:text-[11px]">
        <span className="h-px w-7 bg-emerald-300/70" />
        {eyebrow}
      </p>
      <h2 className="font-display mt-2 text-[22px] uppercase leading-[1.05] text-white drop-shadow-[0_2px_18px_rgba(0,0,0,0.85)] sm:text-4xl">
        {title}
      </h2>
    </motion.div>
  );
}

function DemoTag({ children = "Demo values" }: { children?: ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-amber-300/35 bg-amber-300/10 px-2 py-0.5 text-[8px] font-bold uppercase tracking-[0.14em] text-amber-200">
      {children}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* 01 — Indian agriculture                                             */
/* ------------------------------------------------------------------ */

function SceneField() {
  return (
    <div className="pointer-events-none absolute inset-0 z-10 flex flex-col justify-end p-5 pb-24 sm:p-10 sm:pb-28">
      <motion.p
        {...rise(0.2)}
        className="text-[9px] font-bold uppercase tracking-[0.4em] text-white/70 sm:text-[11px]"
      >
        A KrishiMitra AI film
      </motion.p>
      <motion.h1
        {...rise(0.35)}
        className="font-display mt-2 text-[38px] uppercase leading-[0.95] text-white drop-shadow-[0_6px_30px_rgba(0,0,0,0.85)] sm:text-7xl"
      >
        KrishiMitra AI
      </motion.h1>
      <motion.p
        {...rise(0.55)}
        className="font-display mt-3 max-w-lg text-sm leading-snug text-[#FDE68A] drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)] sm:text-xl"
      >
        Your Intelligent Partner in Every Field
      </motion.p>
      <motion.div
        {...rise(0.72)}
        className="mt-4 flex flex-wrap items-center gap-2 text-[9px] font-bold uppercase tracking-[0.16em] text-white/70"
      >
        <span className="rounded-full border border-white/25 bg-black/30 px-2.5 py-1">
          Kannada
        </span>
        <span className="rounded-full border border-white/25 bg-black/30 px-2.5 py-1">
          English
        </span>
        <span className="rounded-full border border-white/25 bg-black/30 px-2.5 py-1">
          हिन्दी
        </span>
        <span className="ml-1 hidden sm:inline">Haveri, Karnataka · 06:12</span>
      </motion.div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 02 — AI smart farming                                               */
/* ------------------------------------------------------------------ */

const AI_STATS = [
  { icon: Sprout, label: "Crop health", value: "92%" },
  { icon: Droplets, label: "Soil moisture", value: "41%" },
  { icon: CloudRain, label: "Rain chance", value: "20%" },
];

const AI_INSIGHTS = [
  "Irrigation due in about 2 days",
  "Nitrogen looks low in the north plot",
  "Weather window: dry until Thursday",
];

function SceneAi() {
  return (
    <div className="pointer-events-none absolute inset-0 z-10 flex flex-col justify-between gap-4 p-4 pb-32 pt-14 sm:flex-row sm:items-start sm:p-10 sm:pb-28 sm:pt-16">
      <Title eyebrow="AI smart farming" title="One assistant for every field" />
      <div className="flex flex-col items-end gap-2">
        <motion.div {...rise(0.5)} className="flex gap-2">
          {AI_STATS.map((s) => (
            <span
              key={s.label}
              className="flex items-center gap-1.5 rounded-full border border-white/15 bg-black/45 px-2.5 py-1.5 text-[10px] font-bold text-white backdrop-blur-md"
            >
              <s.icon className="size-3.5 text-emerald-300" />
              {s.value}
              <span className="hidden font-medium text-white/55 sm:inline">
                {s.label}
              </span>
            </span>
          ))}
        </motion.div>
        <motion.div {...rise(0.75)}>
          <Glass className="w-[250px] sm:w-[280px]">
            <p className="flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-[0.2em] text-emerald-300">
              <ScanLine className="size-3.5" /> AI insight
            </p>
            <ul className="mt-2 space-y-1.5">
              {AI_INSIGHTS.map((line) => (
                <li
                  key={line}
                  className="flex items-start gap-1.5 text-[10px] font-medium leading-snug text-white/85 sm:text-[11px]"
                >
                  <span className="mt-1.5 size-1 shrink-0 rounded-full bg-amber-300" />
                  {line}
                </li>
              ))}
            </ul>
            <p className="mt-2 border-t border-white/10 pt-2 text-[8px] font-semibold leading-relaxed text-white/50">
              Soil nutrients come from soil tests. Weather and satellite data
              support the recommendation.
            </p>
          </Glass>
        </motion.div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 03 — Crop recommendation                                            */
/* ------------------------------------------------------------------ */

const SOIL_TILES = [
  { label: "Nitrogen (N)", value: "240", unit: "kg/ha", source: "test" },
  { label: "Phosphorus (P)", value: "38", unit: "kg/ha", source: "test" },
  { label: "Potassium (K)", value: "220", unit: "kg/ha", source: "test" },
  { label: "pH", value: "7.2", unit: "", source: "test" },
  { label: "Temperature", value: "28", unit: "°C", source: "weather" },
  { label: "Humidity", value: "74", unit: "%", source: "weather" },
  { label: "Rainfall (30 d)", value: "812", unit: "mm", source: "weather" },
] as const;

const CROPS = [
  { name: "Rice", match: 94, icon: Wheat },
  { name: "Maize", match: 89, icon: Sprout },
  { name: "Tomato", match: 82, icon: Sprout },
  { name: "Cotton", match: 76, icon: Leaf },
];

function SceneSoil() {
  return (
    <div className="pointer-events-none absolute inset-0 z-10 flex flex-col justify-between gap-3 p-4 pb-32 pt-14 sm:flex-row sm:items-start sm:p-10 sm:pb-28 sm:pt-16">
      <Title
        eyebrow="Crop recommendation"
        title="Know your soil. Choose the right crop."
      />
      <motion.div {...rise(0.5)} className="self-end">
        <Glass className="w-[262px] sm:w-[336px]">
          <div className="flex items-center justify-between">
            <p className="flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-[0.2em] text-emerald-300">
              <FlaskConical className="size-3.5" /> Soil & environment
            </p>
            <DemoTag>Sample</DemoTag>
          </div>

          <div className="mt-2 grid grid-cols-4 gap-1">
            {SOIL_TILES.slice(0, 4).map((t) => (
              <div
                key={t.label}
                className="rounded-lg border border-emerald-300/25 bg-emerald-300/[0.06] px-1.5 py-1.5"
              >
                <p className="truncate text-[7px] font-bold uppercase tracking-wider text-emerald-200/70">
                  {t.label.split(" ")[0]}
                </p>
                <p className="text-[13px] font-bold leading-tight text-white">
                  {t.value}
                </p>
                <p className="truncate text-[6.5px] font-semibold text-emerald-200/60">
                  {t.unit || "soil test"}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-1 grid grid-cols-3 gap-1">
            {SOIL_TILES.slice(4, 7).map((t) => (
              <div
                key={t.label}
                className="rounded-lg border border-sky-300/20 bg-sky-300/[0.06] px-1.5 py-1"
              >
                <p className="truncate text-[7px] font-bold uppercase tracking-wider text-sky-200/70">
                  {t.label.split(" ")[0]}
                </p>
                <p className="text-[11px] font-bold leading-tight text-white">
                  {t.value}
                  <span className="ml-0.5 text-[7px] font-medium text-sky-200/60">
                    {t.unit}
                  </span>
                </p>
                <p className="text-[6.5px] font-semibold text-sky-200/60">
                  live weather
                </p>
              </div>
            ))}
          </div>

                      <div className="mt-1 flex items-center justify-between gap-2 rounded-lg border border-dashed border-white/20 px-2 py-0.5">
              <span className="text-[7px] font-bold uppercase tracking-wider text-white/45">
                Organic carbon
              </span>
              <span className="truncate text-[7px] font-semibold text-white/45">
                Not available — needs a soil test
              </span>
            </div>

          <div className="mt-1.5 flex items-center justify-between border-t border-white/10 pt-1.5">
            <p className="text-[8px] font-bold uppercase tracking-[0.16em] text-white/65">
              Recommended crops
            </p>
            <DemoTag>Advisory</DemoTag>
          </div>
          <div className="mt-1 grid grid-cols-4 gap-1">
            {CROPS.map((c) => (
              <div
                key={c.name}
                className="flex flex-col items-center rounded-lg border border-white/10 bg-white/[0.06] px-1 py-1"
              >
                <c.icon className="size-3.5 text-amber-300" />
                <span className="mt-0.5 text-[8.5px] font-bold text-white">
                  {c.name}
                </span>
                <span className="text-[8px] font-bold text-emerald-300">
                  {c.match}%
                </span>
              </div>
            ))}
          </div>
          <p className="mt-1.5 text-[7.5px] font-semibold leading-relaxed text-white/50">
            GPS and satellite cannot measure N·P·K or pH — those values come
            from a soil test or Soil Health Card.
          </p>
        </Glass>
      </motion.div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 04 — Plant disease detection                                        */
/* ------------------------------------------------------------------ */

const DISEASE_ROWS = [
  { label: "Symptoms", value: "Brown concentric spots, yellowing edges" },
  {
    label: "Treatment",
    value: "Remove affected leaves; fungicide as per label",
  },
  {
    label: "Prevention",
    value: "Crop rotation, drip irrigation, wider spacing",
  },
];

function SceneDisease() {
  return (
    <div className="pointer-events-none absolute inset-0 z-10 flex flex-col justify-between gap-3 p-4 pb-32 pt-14 sm:flex-row sm:items-start sm:p-10 sm:pb-28 sm:pt-16">
      {/* scan overlay */}
      <motion.div
        aria-hidden
        className="absolute inset-x-0 top-0 z-[5] h-[2px] bg-emerald-300/80 shadow-[0_0_26px_6px_rgba(52,211,153,0.55)]"
        animate={{ top: ["24%", "64%", "24%"] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
      <div aria-hidden className="absolute inset-0 z-[4]">
        {[
          "left-[30%] top-[20%] border-l-2 border-t-2",
          "left-[50%] top-[20%] border-r-2 border-t-2",
          "left-[30%] top-[36%] border-b-2 border-l-2",
          "left-[50%] top-[36%] border-b-2 border-r-2",
        ].map((c) => (
          <span
            key={c}
            className={`absolute hidden h-5 w-5 border-emerald-300/70 sm:block ${c}`}
          />
        ))}
      </div>

      <Title eyebrow="Plant disease detection" title="Scan a leaf. Get a plan." />

      <motion.div {...rise(0.5)} className="self-end">
        <Glass className="w-[270px] sm:w-[342px]">
          <div className="flex items-start gap-3">
            <div
              className="grid size-14 shrink-0 place-items-center rounded-full"
              style={{
                background:
                  "conic-gradient(#34d399 0 94%, rgba(255,255,255,0.12) 94% 100%)",
              }}
            >
              <div className="grid size-11 place-items-center rounded-full bg-[#04120c] text-[11px] font-bold text-emerald-300">
                94%
              </div>
            </div>
            <div className="min-w-0">
              <p className="text-[8px] font-bold uppercase tracking-[0.18em] text-white/45">
                Plant identified
              </p>
              <p className="text-[12px] font-bold leading-tight text-white">
                Tomato
              </p>
              <p className="mt-1 text-[8px] font-bold uppercase tracking-[0.18em] text-white/45">
                Possible disease
              </p>
              <p className="text-[12px] font-bold leading-tight text-amber-200">
                Early blight{" "}
                <span className="font-medium">(Alternaria solani)</span>
              </p>
            </div>
          </div>

          <div className="mt-2 space-y-1 border-t border-white/10 pt-2">
            {DISEASE_ROWS.map((r) => (
              <div key={r.label} className="flex gap-2">
                <span className="w-[58px] shrink-0 text-[8px] font-bold uppercase tracking-wider text-emerald-300/80">
                  {r.label}
                </span>
                <span className="text-[9.5px] font-medium leading-snug text-white/80">
                  {r.value}
                </span>
              </div>
            ))}
          </div>
          <p className="mt-2 text-[8px] font-semibold leading-relaxed text-white/45">
            AI-based suggestion only — confidence depends on photo quality.
            Confirm with a local agriculture expert.
          </p>
        </Glass>
      </motion.div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 05 — Live weather forecast                                          */
/* ------------------------------------------------------------------ */

const FORECAST = [
  { day: "Today", temp: "29°", rain: 20 },
  { day: "Tue", temp: "26°", rain: 80 },
  { day: "Wed", temp: "27°", rain: 60 },
  { day: "Thu", temp: "30°", rain: 30 },
  { day: "Fri", temp: "31°", rain: 10 },
];

function SceneWeather() {
  return (
    <div className="pointer-events-none absolute inset-0 z-10 flex flex-col justify-between gap-3 p-4 pb-32 pt-14 sm:flex-row sm:items-start sm:p-10 sm:pb-28 sm:pt-16">
      <Title eyebrow="Live weather" title="Weather you can act on" />
      <div className="flex flex-col items-end gap-2">
        <motion.div {...rise(0.5)}>
          <Glass className="w-[262px] sm:w-[320px]">
            <div className="flex items-center justify-between">
              <p className="flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-[0.2em] text-sky-300">
                <CloudRain className="size-3.5" /> 5-day outlook
              </p>
              <span className="text-[8px] font-semibold text-white/45">
                Haveri · demo
              </span>
            </div>
            <div className="mt-3 flex items-end justify-between gap-2">
              {FORECAST.map((f) => (
                <div key={f.day} className="flex flex-col items-center gap-1">
                  <span className="text-[8px] font-bold text-white/55">
                    {f.rain}%
                  </span>
                  <div className="flex h-14 w-4 items-end overflow-hidden rounded-full bg-white/10">
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: `${f.rain}%` }}
                      transition={{ duration: 0.9, delay: 0.2 }}
                      className="w-full rounded-full bg-gradient-to-t from-sky-500 to-emerald-300"
                    />
                  </div>
                  <span className="text-[9px] font-bold text-white">
                    {f.temp}
                  </span>
                  <span className="text-[7px] font-semibold uppercase text-white/45">
                    {f.day}
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-2 flex items-center justify-between border-t border-white/10 pt-2 text-[9px] font-semibold text-white/60">
              <span className="flex items-center gap-1">
                <ThermometerSun className="size-3 text-amber-300" /> 29°C feels
                32°
              </span>
              <span className="flex items-center gap-1">
                <Droplets className="size-3 text-sky-300" /> 74% humidity
              </span>
            </div>
          </Glass>
        </motion.div>

        <motion.div
          {...rise(0.9)}
          className="flex items-center gap-2.5 rounded-xl border border-amber-300/40 bg-amber-300/15 px-3 py-2.5 backdrop-blur-md"
        >
          <Bell className="size-4 shrink-0 text-amber-300" />
          <p className="text-[10px] font-bold leading-snug text-amber-100">
            Rain expected tomorrow — avoid unnecessary irrigation.
          </p>
        </motion.div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 06 — Smart farming alerts                                           */
/* ------------------------------------------------------------------ */

const ALERTS = [
  {
    icon: CloudRain,
    title: "Rainfall alert",
    body: "80% chance tomorrow",
    time: "now",
    tone: "text-sky-300",
  },
  {
    icon: Leaf,
    title: "Disease risk",
    body: "High humidity — watch for blight",
    time: "1 h",
    tone: "text-amber-300",
  },
  {
    icon: Sprout,
    title: "Fertiliser reminder",
    body: "Second split due in 4 days",
    time: "3 h",
    tone: "text-emerald-300",
  },
  {
    icon: TrendingUp,
    title: "Mandi price",
    body: "Tomato up 6% at Haveri APMC",
    time: "today",
    tone: "text-lime-300",
  },
];

function SceneAlerts() {
  return (
    <div className="pointer-events-none absolute inset-0 z-10 flex flex-col justify-between gap-4 p-4 pb-32 pt-14 sm:flex-row sm:items-center sm:p-10 sm:pb-28 sm:pt-16">
      <Title eyebrow="Smart farming alerts" title="Alerts that arrive in time" />
      <div className="flex w-full max-w-[310px] flex-col gap-2 self-end">
        {ALERTS.map((a, i) => (
          <motion.div
            key={a.title}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55, delay: 0.35 + i * 0.28 }}
            className="flex items-center gap-2.5 rounded-xl border border-white/15 bg-[#04120c]/75 px-3 py-2 shadow-[0_14px_34px_-18px_rgba(0,0,0,0.9)] backdrop-blur-md"
          >
            <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-white/10">
              <a.icon className={`size-3.5 ${a.tone}`} />
            </span>
            <div className="min-w-0">
              <p className="text-[10px] font-bold leading-tight text-white">
                {a.title}
              </p>
              <p className="truncate text-[9px] font-medium text-white/60">
                {a.body}
              </p>
            </div>
            <span className="ml-auto text-[8px] font-bold uppercase text-white/35">
              {a.time}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 07 — Market & government schemes                                    */
/* ------------------------------------------------------------------ */

const MANDIS = [
  { name: "Haveri APMC", price: "₹1,850", tone: "text-emerald-300" },
  { name: "Davanagere", price: "₹1,790", tone: "text-white/70" },
  { name: "Bengaluru", price: "₹2,020", tone: "text-amber-300" },
];

const SCHEMES = [
  { icon: Landmark, name: "PM-KISAN", note: "Income support" },
  { icon: ShieldCheck, name: "PMFBY", note: "Crop insurance" },
  { icon: Droplets, name: "PM-KUSUM", note: "Solar irrigation" },
  { icon: FlaskConical, name: "Soil Health Card", note: "Soil testing" },
];

function SceneMarket() {
  return (
    <div className="pointer-events-none absolute inset-0 z-10 flex flex-col justify-between gap-3 p-4 pb-32 pt-14 sm:flex-row sm:items-start sm:p-10 sm:pb-28 sm:pt-16">
      <Title
        eyebrow="Market & government schemes"
        title="Know the market. Find support."
      />
      <motion.div {...rise(0.5)} className="self-end">
        <Glass className="w-[266px] sm:w-[336px]">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[8px] font-bold uppercase tracking-[0.18em] text-white/45">
                Tomato · modal price
              </p>
              <p className="text-lg font-bold leading-tight text-white">
                ₹1,850{" "}
                <span className="text-[9px] font-medium text-white/50">
                  / quintal
                </span>
              </p>
            </div>
            <div className="text-right">
              <p className="text-[10px] font-bold text-emerald-300">+6.2%</p>
              <p className="text-[8px] font-semibold text-white/40">
                7-day trend
              </p>
            </div>
          </div>

          <svg viewBox="0 0 150 40" className="mt-1 h-9 w-full" aria-hidden>
            <defs>
              <linearGradient id="km-trend" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#34d399" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#34d399" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M0 32 L20 30 L40 33 L60 24 L80 26 L100 19 L120 21 L150 10 L150 40 L0 40 Z"
              fill="url(#km-trend)"
            />
            <path
              d="M0 32 L20 30 L40 33 L60 24 L80 26 L100 19 L120 21 L150 10"
              fill="none"
              stroke="#6ee7b7"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
          </svg>

          <div className="mt-1 grid grid-cols-3 gap-1">
            {MANDIS.map((m) => (
              <div key={m.name} className="leading-tight">
                <p className="truncate text-[7.5px] font-semibold text-white/45">
                  {m.name}
                </p>
                <p className={`text-[10px] font-bold ${m.tone}`}>{m.price}</p>
              </div>
            ))}
          </div>
          <p className="mt-1 text-[7.5px] font-semibold leading-relaxed text-white/40">
            Illustrative demo prices — check live mandi rates before selling.
          </p>

          <div className="mt-2 border-t border-white/10 pt-2">
            <p className="text-[8px] font-bold uppercase tracking-[0.16em] text-white/65">
              Government schemes
            </p>
            <div className="mt-1 grid grid-cols-2 gap-1">
              {SCHEMES.map((s) => (
                <div
                  key={s.name}
                  className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.06] px-1.5 py-1"
                >
                  <s.icon className="size-3 shrink-0 text-amber-300" />
                  <div className="min-w-0 leading-tight">
                    <p className="truncate text-[8.5px] font-bold text-white">
                      {s.name}
                    </p>
                    <p className="truncate text-[7px] font-medium text-white/45">
                      {s.note}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-1 text-[7.5px] font-semibold leading-relaxed text-white/40">
              Check eligibility and documents on the official portal.
            </p>
          </div>
        </Glass>
      </motion.div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 08 — Farm location & mapping                                        */
/* ------------------------------------------------------------------ */

function SceneMap() {
  return (
    <div className="pointer-events-none absolute inset-0 z-10 flex flex-col justify-between gap-3 p-4 pb-32 pt-14 sm:flex-row sm:items-start sm:p-10 sm:pb-28 sm:pt-16">
      <Title eyebrow="Farm location" title="Your field, precisely placed" />

      {/* field boundary — GPS polygon, not a soil measurement */}
      <div
        aria-hidden
        className="absolute left-1/2 top-[15%] z-[4] w-[74%] max-w-[420px] -translate-x-1/2 sm:left-[14%] sm:top-[22%] sm:translate-x-0"
      >
        <motion.svg
          viewBox="0 0 160 90"
          className="h-auto w-full"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.4 }}
        >
          <motion.polygon
            points="58,16 96,12 104,48 72,56"
            fill="rgba(52,211,153,0.18)"
            stroke="#6ee7b7"
            strokeWidth="1.2"
            strokeDasharray="4 3"
            vectorEffect="non-scaling-stroke"
            animate={{ opacity: [0.55, 1, 0.55] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          />
          <circle cx="86" cy="36" r="2.4" fill="#FDE68A" />
          <circle
            cx="86"
            cy="36"
            r="6"
            fill="none"
            stroke="#FDE68A"
            strokeWidth="0.9"
            opacity="0.7"
            vectorEffect="non-scaling-stroke"
          />
        </motion.svg>
      </div>

      <motion.div {...rise(0.55)} className="self-end">
        <Glass className="w-[262px] sm:w-[318px]">
          <div className="flex items-center justify-between">
            <p className="flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-[0.2em] text-emerald-300">
              <MapPin className="size-3.5" /> Field 01
            </p>
            <span className="rounded-full border border-white/15 px-1.5 py-0.5 text-[7.5px] font-bold uppercase tracking-wider text-white/50">
              Sample field
            </span>
          </div>
          <div className="mt-2 grid grid-cols-2 gap-x-3 gap-y-1.5">
            {[
              ["Village", "Kaginele"],
              ["District", "Haveri"],
              ["Area", "2.4 acres"],
              ["Season", "Kharif"],
            ].map(([k, v]) => (
              <div key={k}>
                <p className="text-[7.5px] font-bold uppercase tracking-wider text-white/40">
                  {k}
                </p>
                <p className="text-[10.5px] font-bold text-white">{v}</p>
              </div>
            ))}
          </div>
          <div className="mt-2 flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.05] px-2 py-1.5">
            <span className="flex items-center gap-1 text-[8.5px] font-semibold text-white/55">
              <Satellite className="size-3 text-sky-300" /> 14.7935° N, 75.4040°
              E
            </span>
            <span className="text-[7.5px] font-bold uppercase tracking-wider text-emerald-300">
              GPS fix
            </span>
          </div>
          <p className="mt-2 text-[8px] font-semibold leading-relaxed text-white/45">
            Location and area come from GPS and satellite. Soil N·P·K and pH
            still need a soil test.
          </p>
        </Glass>
      </motion.div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 09 — Complete experience                                            */
/* ------------------------------------------------------------------ */

const MODULES = [
  "Crop advisory",
  "Disease scan",
  "Weather",
  "Alerts",
  "Mandi prices",
  "Schemes",
  "Field map",
  "Voice assistant",
];

function SceneFinal() {
  return (
    <div className="pointer-events-none absolute inset-0 z-10 p-4 pb-24 text-center sm:pb-28">
      {/* keeps the closing title legible over the bright field */}
      <div aria-hidden className="absolute inset-0 bg-[#04120c]/35" />
      <div className="relative flex h-full flex-col items-center justify-center gap-2.5 sm:gap-3">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="grid size-12 place-items-center rounded-2xl border border-amber-300/40 bg-amber-300/15 backdrop-blur-md"
      >
        <Wheat className="size-6 text-amber-300" />
      </motion.div>
      <motion.h2
        {...rise(0.2)}
        className="font-display text-3xl uppercase text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.9)] sm:text-5xl"
      >
        KrishiMitra AI
      </motion.h2>
      <motion.p
        {...rise(0.35)}
        className="font-display text-[10px] uppercase tracking-[0.14em] text-[#FDE68A] sm:text-base"
      >
        Empowering Farmers with Artificial Intelligence
      </motion.p>
      <motion.p
        {...rise(0.5)}
        className="max-w-md text-[10px] font-medium leading-relaxed text-white/80 sm:text-sm"
      >
        Smarter Farming. Better Decisions. Sustainable Future.
      </motion.p>
      <motion.div
        {...rise(0.62)}
        className="mt-1 flex max-w-sm flex-wrap justify-center gap-1"
      >
        {MODULES.map((m) => (
          <span
            key={m}
            className="rounded-full border border-white/20 bg-black/35 px-2 py-0.5 text-[8px] font-bold uppercase tracking-wider text-white/70"
          >
            {m}
          </span>
        ))}
      </motion.div>
      <motion.div
        {...rise(0.78)}
        className="pointer-events-auto mt-2 flex flex-wrap items-center justify-center gap-2"
      >
        <Link
          to="/dashboard"
          className="inline-flex items-center gap-1.5 rounded-full bg-[#EAB308] px-4 py-2 text-[10px] font-bold uppercase tracking-wider text-[#102318] transition-transform hover:-translate-y-0.5 sm:text-[11px]"
        >
          Open dashboard <ArrowRight className="size-3.5" />
        </Link>
        <Link
          to="/"
          className="rounded-full border border-white/25 bg-black/35 px-4 py-2 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-md transition-colors hover:bg-black/55 sm:text-[11px]"
        >
          Explore the site
        </Link>
      </motion.div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* The film                                                            */
/* ------------------------------------------------------------------ */

export const INTRO_SCENES: IntroScene[] = [
  {
    id: "field",
    chapter: "01 — Indian agriculture",
    label: "Field",
    title: "Indian agriculture",
    seconds: 9,
    image: "/intro/01-farm.jpg",
    caption:
      "Dawn over the fields of Haveri, Karnataka. Every farming decision starts with the land.",
    render: () => <SceneField />,
  },
  {
    id: "ai",
    chapter: "02 — AI smart farming",
    label: "AI core",
    title: "AI smart farming",
    seconds: 9,
    image: "/intro/02-ai-field.jpg",
    caption:
      "KrishiMitra AI reads weather, crop condition and farm records — and turns them into clear next steps.",
    render: () => <SceneAi />,
  },
  {
    id: "crops",
    chapter: "03 — Crop recommendation",
    label: "Crops",
    title: "Crop recommendation",
    seconds: 11,
    image: "/intro/03-soil.jpg",
    caption:
      "Measured soil values and live weather stay separate, so the crop recommendation is built on the right sources.",
    render: () => <SceneSoil />,
  },
  {
    id: "disease",
    chapter: "04 — Plant disease detection",
    label: "Disease",
    title: "Plant disease detection",
    seconds: 11,
    image: "/intro/04-leaf.jpg",
    caption:
      "One leaf photo becomes a possible diagnosis, a confidence score and a treatment plan you can act on.",
    render: () => <SceneDisease />,
  },
  {
    id: "weather",
    chapter: "05 — Live weather",
    label: "Weather",
    title: "Live weather forecast",
    seconds: 9,
    image: "/intro/05-weather.jpg",
    caption:
      "Hyperlocal rain probability helps you plan irrigation before the sky changes.",
    render: () => <SceneWeather />,
  },
  {
    id: "alerts",
    chapter: "06 — Smart farming alerts",
    label: "Alerts",
    title: "Smart farming alerts",
    seconds: 8,
    image: "/intro/02-ai-field.jpg",
    caption:
      "Rain, disease risk, fertiliser timing and mandi prices — the alerts that matter, when they matter.",
    render: () => <SceneAlerts />,
  },
  {
    id: "market",
    chapter: "07 — Market & schemes",
    label: "Market",
    title: "Market & government schemes",
    seconds: 10,
    image: "/intro/06-market.jpg",
    caption:
      "Follow mandi trends, compare nearby markets and find the government schemes that may apply to you.",
    render: () => <SceneMarket />,
  },
  {
    id: "map",
    chapter: "08 — Farm location",
    label: "Map",
    title: "Farm location & mapping",
    seconds: 9,
    image: "/intro/07-satellite.jpg",
    caption:
      "GPS places your field and measures its area. Soil tests describe it. KrishiMitra AI keeps the two separate.",
    render: () => <SceneMap />,
  },
  {
    id: "finale",
    chapter: "09 — The complete experience",
    label: "Finale",
    title: "The complete experience",
    seconds: 11,
    image: "/intro/08-farmer-final.jpg",
    caption:
      "One assistant for the whole season. Smarter farming. Better decisions. Sustainable future.",
    render: () => <SceneFinal />,
  },
];

export const INTRO_TOTAL_SECONDS = INTRO_SCENES.reduce(
  (total, scene) => total + scene.seconds,
  0,
);
