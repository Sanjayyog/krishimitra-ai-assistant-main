import { Suspense, lazy, useCallback, useState } from "react";
import { RotateCcw } from "lucide-react";
import { Navbar } from "@/components/landing/Navbar";
import { Hero } from "@/components/landing/Hero";
import { FarmerShowcase } from "@/components/landing/FarmerShowcase";
import { Features } from "@/components/landing/Features";
import { Process } from "@/components/landing/Process";
import { Finale } from "@/components/landing/Finale";
import "@/styles/landing.css";

const CinematicIntro = lazy(() => import("@/components/landing/CinematicIntro"));

const INTRO_SEEN_KEY = "km-intro-seen";

function shouldAutoPlayIntro() {
  if (typeof window === "undefined") return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  try {
    return window.sessionStorage.getItem(INTRO_SEEN_KEY) !== "1";
  } catch {
    return true;
  }
}

export default function Landing() {
  const [introOpen, setIntroOpen] = useState(shouldAutoPlayIntro);
  const [introKey, setIntroKey] = useState(0);

  const handleIntroFinish = useCallback(() => {
    try {
      window.sessionStorage.setItem(INTRO_SEEN_KEY, "1");
    } catch {
      /* private mode — the intro simply plays again next visit */
    }
    setIntroOpen(false);
  }, []);

  const replayIntro = useCallback(() => {
    setIntroKey((key) => key + 1);
    setIntroOpen(true);
  }, []);

  return (
    <div className="km-landing relative min-h-screen overflow-x-hidden bg-[#04120c]">
      <Navbar />
      <main>
        <Hero />
        <FarmerShowcase />
        <Features />
        <Process />
        <Finale />
      </main>

      {introOpen && (
        <Suspense
          fallback={
            <div
              className="fixed inset-0 z-[150] flex items-center justify-center bg-[#04120c]"
              aria-hidden="true"
            >
              <img
                src="/cinema/farmer-intro-poster.jpg"
                alt=""
                className="absolute inset-0 h-full w-full object-cover opacity-40"
              />
              <span className="relative text-[10px] font-semibold uppercase tracking-[0.35em] text-white/60">
                KrishiMitra AI
              </span>
            </div>
          }
        >
          <CinematicIntro key={introKey} onFinish={handleIntroFinish} />
        </Suspense>
      )}

      {!introOpen && (
        <button
          type="button"
          onClick={replayIntro}
          className="liquid-glass liquid-glass--tint relative fixed bottom-4 left-4 z-40 inline-flex items-center gap-2 rounded-full px-3.5 py-2.5 text-[11px] font-semibold text-white/80 transition-all duration-300 hover:-translate-y-0.5 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-300 sm:bottom-6 sm:left-6 sm:text-xs"
        >
          <RotateCcw className="size-3.5 text-emerald-300" aria-hidden="true" />
          Replay Intro
        </button>
      )}
    </div>
  );
}
