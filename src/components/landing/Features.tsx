import { Link } from "react-router";
import {
  ArrowUpRight,
  CloudSun,
  Landmark,
  MapPinned,
  ScanLine,
  Sprout,
  TrendingUp,
} from "lucide-react";
import { Reveal } from "./Reveal";

const FEATURES = [
  {
    icon: Sprout,
    image: "/intro/02-ai-field.jpg",
    title: "Smart Crop Recommendation",
    desc: "AI-powered crop suggestions built from the soil test values, season and environmental information you provide.",
    to: "/farm",
  },
  {
    icon: ScanLine,
    image: "/intro/04-leaf.jpg",
    title: "Plant Disease Detection",
    desc: "Upload or capture a leaf image to identify likely plant diseases and read treatment guidance.",
    to: "/scan",
  },
  {
    icon: CloudSun,
    image: "/intro/05-weather.jpg",
    title: "Weather Forecast",
    desc: "Weather information and rainfall forecasts for each of your saved farm locations.",
    to: "/dashboard",
  },
  {
    icon: TrendingUp,
    image: "/intro/06-market.jpg",
    title: "Agricultural Market",
    desc: "Mandi prices, historical trends and market information for your district.",
    to: "/dashboard",
  },
  {
    icon: MapPinned,
    image: "/intro/07-satellite.jpg",
    title: "Smart Farm Mapping",
    desc: "GPS-based farm location, field boundaries and measured field-area visualisation.",
    to: "/fields",
  },
  {
    icon: Landmark,
    image: "/intro/01-farm.jpg",
    title: "Government Schemes",
    desc: "Agricultural schemes, subsidies and farmer support services, with links to official portals.",
    to: "/schemes",
  },
] as const;

export function Features() {
  return (
    <section
      id="features"
      className="relative overflow-hidden py-20 sm:py-28"
      aria-labelledby="km-features-title"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(80%_60%_at_85%_0%,rgba(16,185,129,0.12),transparent_60%)]"
      />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="max-w-2xl">
          <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-emerald-200/70">
            Smart features
          </p>
          <h2
            id="km-features-title"
            className="mt-4 text-[clamp(1.85rem,4vw,3rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-white"
          >
            Everything a farmer needs,
            <br />
            <span className="text-white/55">in one calm place.</span>
          </h2>
          <p className="mt-4 max-w-lg text-sm leading-relaxed text-white/60">
            Six working modules inside the KrishiMitra AI platform — each one
            opens the real feature, not a placeholder.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Reveal key={feature.title} delay={index * 60}>
                <Link
                  to={feature.to}
                  className="liquid-glass liquid-glass--tint group relative flex h-full flex-col overflow-hidden rounded-3xl transition-transform duration-500 hover:-translate-y-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-300"
                >
                  <div className="relative h-40 w-full overflow-hidden sm:h-36">
                    <img
                      src={feature.image}
                      alt=""
                      aria-hidden="true"
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover opacity-90 transition-transform duration-700 group-hover:scale-[1.06]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,18,12,0.25)_0%,rgba(4,18,12,0.05)_45%,rgba(5,22,14,0.92)_100%)]"
                    />
                    <span className="liquid-glass liquid-glass--tint absolute left-4 top-4 grid size-10 place-items-center rounded-2xl">
                      <Icon
                        className="size-5 text-emerald-300"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col px-5 pb-5 pt-1">
                    <h3 className="text-[15px] font-semibold leading-snug text-white">
                      {feature.title}
                    </h3>
                    <p className="mt-2 flex-1 text-[12.5px] leading-relaxed text-white/55">
                      {feature.desc}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-emerald-200/75">
                      Open module
                      <ArrowUpRight
                        className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
