import { Link } from "react-router";
import { ArrowRight, Leaf } from "lucide-react";

export function Finale() {
  return (
    <section
      id="about"
      className="relative isolate overflow-hidden"
      aria-labelledby="km-finale-title"
    >
      <img
        src="/intro/01-farm.jpg"
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,18,12,0.94)_0%,rgba(4,18,12,0.6)_38%,rgba(4,18,12,0.9)_100%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(75%_60%_at_50%_100%,rgba(16,185,129,0.22),transparent_65%)]"
      />

      <div className="relative mx-auto flex min-h-[100svh] max-w-4xl flex-col items-center justify-center px-5 py-24 text-center sm:px-8">
        <span className="liquid-glass liquid-glass--tint relative grid size-14 place-items-center rounded-2xl">
          <Leaf className="size-6 text-emerald-300" aria-hidden="true" />
        </span>

        <h2
          id="km-finale-title"
          className="mt-7 text-[clamp(2.2rem,6vw,4.2rem)] font-semibold leading-none tracking-[-0.03em] text-white"
        >
          KrishiMitra AI
        </h2>

        <p className="mt-5 text-[17px] font-medium leading-snug text-white/85 sm:text-2xl">
          Technology for Farmers. Intelligence for Agriculture.
        </p>
        <p className="mt-3 max-w-xl text-[13px] leading-relaxed text-white/55 sm:text-sm">
          Building a smarter and more sustainable agricultural future.
        </p>

        <Link
          to="/dashboard"
          className="group mt-9 inline-flex items-center gap-2 rounded-full bg-emerald-300 px-7 py-4 text-[13.5px] font-semibold text-[#04120c] shadow-[0_24px_50px_-20px_rgba(52,211,153,0.95)] transition-colors hover:bg-emerald-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-100"
        >
          Enter KrishiMitra AI
          <ArrowRight
            className="size-4 transition-transform group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </Link>

        <div aria-hidden="true" className="km-hairline mt-14 h-px w-full max-w-md" />

        <p className="mt-5 max-w-lg text-[10.5px] leading-relaxed text-white/35">
          Advisory guidance only. Soil values come from your soil test or Soil
          Health Card; weather comes from live weather services. Confirm
          important farming decisions with your local agriculture officer.
        </p>
      </div>
    </section>
  );
}
