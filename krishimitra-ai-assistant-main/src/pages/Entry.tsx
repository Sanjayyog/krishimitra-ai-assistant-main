import { Link } from "react-router";
import { ArrowLeft, Clock3, Film } from "lucide-react";
import CinematicIntro from "@/components/intro/CinematicIntro";

/**
 * /entry — the KrishiMitra AI cinematic introduction.
 *
 * Replaces the previous three.js splash. The film itself is a browser-rendered
 * cinematic (photographic plates + code overlays), so it starts instantly on
 * mobile data and needs no video codec or buffering.
 */
export default function Entry() {
  return (
    <div className="min-h-screen bg-[#04120c] text-white">
      <header className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-4 sm:py-6">
        <div className="flex items-center gap-3">
          <div className="grid size-10 place-items-center rounded-xl border border-amber-300/30 bg-amber-300/15">
            <span className="text-lg">🌾</span>
          </div>
          <div className="leading-tight">
            <p className="font-display text-sm uppercase sm:text-base">
              KrishiMitra AI
            </p>
            <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-emerald-200/70 sm:text-[10px]">
              Cinematic introduction
            </p>
          </div>
        </div>
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-white/75 transition-colors hover:bg-white/10 hover:text-white sm:text-[11px]"
        >
          <ArrowLeft className="size-3.5" /> Home
        </Link>
      </header>

      <main className="mx-auto max-w-6xl px-4 pb-14">
        <div className="mb-4 flex flex-wrap items-center gap-2 text-[9px] font-bold uppercase tracking-[0.16em] text-white/45 sm:text-[10px]">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 px-2.5 py-1">
            <Film className="size-3" /> 9 chapters
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 px-2.5 py-1">
            <Clock3 className="size-3" /> 1 min 27 s
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-300/25 bg-emerald-300/10 px-2.5 py-1 text-emerald-200">
            Sound on best
          </span>
        </div>

        <CinematicIntro />

        <p className="mx-auto mt-5 max-w-3xl text-[10px] font-medium leading-relaxed text-white/40 sm:text-[11px]">
          An illustrative film about how KrishiMitra AI works. Crop, disease,
          market and weather values shown are sample data. Soil N·P·K and pH
          come from a soil test or Soil Health Card — never from GPS or
          satellite. AI output is advisory; confirm important decisions with
          your local agriculture officer. Ambient score is generated in your
          browser.
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Link
            to="/dashboard"
            className="rounded-full bg-[#EAB308] px-5 py-2.5 text-[11px] font-bold uppercase tracking-wider text-[#102318] transition-transform hover:-translate-y-0.5"
          >
            Open dashboard
          </Link>
          <Link
            to="/promo-en"
            className="rounded-full border border-white/15 px-5 py-2.5 text-[11px] font-bold uppercase tracking-wider text-white/75 transition-colors hover:bg-white/10 hover:text-white"
          >
            Watch the step-by-step tutorial
          </Link>
          <Link
            to="/"
            className="text-[11px] font-bold uppercase tracking-wider text-white/45 transition-colors hover:text-white"
          >
            Back to home
          </Link>
        </div>
      </main>
    </div>
  );
}
