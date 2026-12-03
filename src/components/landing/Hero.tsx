import { Link } from "react-router";
import { ArrowDown, ArrowRight, Sparkles } from "lucide-react";
import { CinematicBackground } from "./CinematicBackground";

export function Hero() {
  return (
    <section
      id="home"
      className="relative isolate min-h-[100svh] overflow-hidden"
      aria-labelledby="km-hero-title"
    >
      <CinematicBackground />

      <div className="relative z-10 mx-auto flex min-h-[100svh] w-full max-w-7xl flex-col justify-end px-5 pb-8 pt-28 sm:px-8 sm:pb-10 lg:px-12">
        <div className="max-w-[58rem]">
          <p className="liquid-glass liquid-glass--tint relative inline-flex items-center gap-2.5 rounded-full px-3.5 py-2 text-[9px] font-semibold uppercase tracking-[0.26em] text-emerald-50/90 sm:text-[10px]">
            <Sparkles className="size-3 text-emerald-300" aria-hidden="true" />
            AI Powered Smart Agriculture
          </p>

          <h1
            id="km-hero-title"
            className="mt-5 max-w-[58rem] text-[clamp(2.45rem,6.1vw,4.7rem)] font-semibold leading-[0.98] tracking-[-0.032em] text-white [text-shadow:0_6px_48px_rgba(0,0,0,0.55)]"
          >
            Empowering Farmers.
            <br />
            Growing a <span className="km-gradient-text">Smarter Future.</span>
          </h1>

          <p className="mt-5 max-w-xl text-[13.5px] leading-relaxed text-white/72 sm:text-[15px]">
            Your intelligent farming companion. Discover smarter crop
            recommendations, detect plant diseases, monitor weather, explore
            agricultural markets, and make better farming decisions with
            Artificial Intelligence.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              to="/dashboard"
              className="group inline-flex items-center gap-2 rounded-full bg-emerald-300 px-6 py-3.5 text-[13.5px] font-semibold text-[#04120c] shadow-[0_20px_44px_-18px_rgba(52,211,153,0.95)] transition-colors hover:bg-emerald-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-100"
            >
              Explore KrishiMitra AI
              <ArrowRight
                className="size-4 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
            <a
              href="#how"
              className="liquid-glass liquid-glass--tint relative inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-[13.5px] font-medium text-white/85 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-300"
            >
              Discover How It Works
              <ArrowDown className="size-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-36 bg-gradient-to-b from-transparent to-[#04120c]" aria-hidden="true" />

        <div className="relative mt-10 flex items-center justify-between gap-4 border-t border-white/10 pt-5">
          <span className="inline-flex items-center gap-3 text-[9px] font-semibold uppercase tracking-[0.32em] text-white/55 sm:text-[10px]">
            <span className="relative h-9 w-px overflow-hidden bg-white/15">
              <span className="km-scroll-dot absolute left-0 top-0 h-2 w-px bg-emerald-300" />
            </span>
            Scroll to explore
          </span>
          <span className="hidden text-[9px] font-medium uppercase tracking-[0.28em] text-white/35 sm:inline">
            Kaginele · Haveri · Karnataka
          </span>
        </div>
      </div>
    </section>
  );
}
