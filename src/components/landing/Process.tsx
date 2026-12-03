import {
  BrainCircuit,
  MapPin,
  Sparkles,
  UserRound,
  Wheat,
} from "lucide-react";
import { Reveal } from "./Reveal";

const STEPS = [
  {
    icon: UserRound,
    title: "Farmer enters the platform",
    note: "Sign in and land on the dashboard.",
  },
  {
    icon: MapPin,
    title: "Adds farm location and information",
    note: "Field location, crop and available farm details.",
  },
  {
    icon: BrainCircuit,
    title: "AI analyses available information",
    note: "Crop, soil-test values, leaf image and weather inputs.",
  },
  {
    icon: Sparkles,
    title: "Platform provides guidance",
    note: "Crop suggestions, disease guidance, weather insights and market information.",
  },
  {
    icon: Wheat,
    title: "Farmer decides with confidence",
    note: "Recommendations support the decision — the farmer makes the call.",
  },
] as const;

export function Process() {
  return (
    <section
      id="how"
      className="relative overflow-hidden py-20 sm:py-28"
      aria-labelledby="km-how-title"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(70%_55%_at_15%_100%,rgba(16,185,129,0.1),transparent_65%)]"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="max-w-2xl">
          <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-emerald-200/70">
            How it works
          </p>
          <h2
            id="km-how-title"
            className="mt-4 text-[clamp(1.85rem,4vw,3rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-white"
          >
            Five steps from the field
            <br />
            <span className="text-white/55">to a better decision.</span>
          </h2>
        </Reveal>

        <div className="relative mt-12">
          <div
            aria-hidden="true"
            className="km-hairline km-glow absolute left-[8%] right-[8%] top-[2.4rem] hidden h-px lg:block"
          />
          <ol className="relative grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {STEPS.map((step, index) => {
              const Icon = step.icon;
              return (
                <li key={step.title} className="h-full">
                  <Reveal delay={index * 80} className="h-full">
                    <div className="liquid-glass liquid-glass--tint relative flex h-full flex-col rounded-2xl p-5">
                      <div className="flex items-center justify-between">
                        <span className="grid size-9 place-items-center rounded-full bg-emerald-300/15 text-[11px] font-semibold text-emerald-200 ring-1 ring-emerald-300/40">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <Icon
                          className="size-4 text-emerald-300/80"
                          aria-hidden="true"
                        />
                      </div>
                      <h3 className="mt-4 text-[13.5px] font-semibold leading-snug text-white">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-[11.5px] leading-relaxed text-white/50">
                        {step.note}
                      </p>
                    </div>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </div>

        <Reveal delay={120}>
          <p className="mt-8 max-w-2xl text-[11px] leading-relaxed text-white/35">
            Soil N·P·K and pH are read from a soil test or Soil Health Card, not
            measured by GPS. Weather comes from live weather services. Estimated
            or unavailable values are labelled, and AI output is advisory —
            verify important decisions with your local agriculture officer.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
