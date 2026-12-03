import { BellRing, CloudSun, ScanLine, Sparkles, Sprout } from "lucide-react";
import { Reveal } from "./Reveal";

const PANELS = [
  {
    icon: Sprout,
    title: "AI Crop Recommendation",
    note: "Soil values, season and location",
    float: "km-float",
    delay: "0ms",
  },
  {
    icon: ScanLine,
    title: "Plant Disease Detection",
    note: "Leaf photo to treatment guidance",
    float: "km-float-slow",
    delay: "900ms",
  },
  {
    icon: CloudSun,
    title: "Weather Monitoring",
    note: "Forecast and rainfall outlook",
    float: "km-float-slow",
    delay: "420ms",
  },
  {
    icon: BellRing,
    title: "Smart Farming Alerts",
    note: "Irrigation and pest reminders",
    float: "km-float",
    delay: "1300ms",
  },
] as const;

const PANEL_POSITIONS = [
  "-left-5 top-7 sm:-left-7 sm:top-10",
  "-right-4 top-1/3 sm:-right-6",
  "-left-4 bottom-1/4 sm:-left-6",
  "-right-4 bottom-6 sm:-right-7",
] as const;

export function FarmerShowcase() {
  return (
    <section
      className="relative overflow-hidden py-20 sm:py-28"
      aria-labelledby="km-farmer-title"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(90%_70%_at_20%_0%,rgba(16,185,129,0.14),transparent_60%)]"
      />

      <div className="relative mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.92fr_1.08fr] lg:items-center lg:gap-16">
        <Reveal>
          <p className="liquid-glass liquid-glass--tint relative inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[9px] font-semibold uppercase tracking-[0.26em] text-emerald-50/85">
            <Sparkles className="size-3 text-emerald-300" aria-hidden="true" />
            A day in the field
          </p>
          <h2
            id="km-farmer-title"
            className="mt-5 text-[clamp(1.85rem,4vw,3rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-white"
          >
            One phone in the field.
            <br />
            <span className="text-white/55">A whole season of better calls.</span>
          </h2>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-white/65">
            KrishiMitra AI meets the farmer where the work happens — standing in
            the crop, phone in hand. Crop suggestions, leaf-disease guidance,
            weather and nearby mandi context arrive in the same conversation, in
            Kannada, Hindi or English.
          </p>

          <dl className="mt-8 grid max-w-md grid-cols-2 gap-x-6 gap-y-5">
            <div>
              <dt className="text-[10px] font-semibold uppercase tracking-[0.22em] text-emerald-200/60">
                Guidance
              </dt>
              <dd className="mt-1 text-sm text-white/80">
                Advisory, with sources shown
              </dd>
            </div>
            <div>
              <dt className="text-[10px] font-semibold uppercase tracking-[0.22em] text-emerald-200/60">
                Languages
              </dt>
              <dd className="mt-1 text-sm text-white/80">
                Kannada · English · Hindi
              </dd>
            </div>
          </dl>

          <p className="mt-8 max-w-md border-l border-emerald-300/25 pl-4 text-[11px] leading-relaxed text-white/40">
            Soil N·P·K and pH come from a soil test or Soil Health Card — never
            from GPS alone. Weather is read from live weather services. AI
            guidance is advisory; confirm important decisions locally.
          </p>
        </Reveal>

        <Reveal delay={120} className="relative">
          <div className="relative mx-auto max-w-lg lg:max-w-none">
            <div className="liquid-glass liquid-glass--tint relative overflow-hidden rounded-[2rem]">
              <img
                src="/intro/08-farmer-final.jpg"
                alt="Indian farmer standing in a green field at sunrise, checking his smartphone"
                width={1408}
                height={768}
                loading="lazy"
                decoding="async"
                className="aspect-[4/5] w-full object-cover object-center sm:aspect-[5/4] lg:aspect-[4/5]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,18,12,0.05)_0%,transparent_45%,rgba(4,18,12,0.78)_100%)]"
              />
              <p className="liquid-glass liquid-glass--tint absolute bottom-4 left-4 right-4 rounded-2xl px-4 py-3 text-[11px] font-medium leading-snug text-white/85">
                Field-side intelligence — the phone shows the same dashboard
                that runs in the web app.
              </p>
            </div>

            {PANELS.map((panel, index) => {
              const Icon = panel.icon;
              return (
                <div
                  key={panel.title}
                  className={`liquid-glass liquid-glass--tint absolute z-10 hidden w-[58%] max-w-[15rem] rounded-2xl px-4 py-3 lg:block ${PANEL_POSITIONS[index]}`}
                  style={{
                    animationDelay: panel.delay,
                  }}
                >
                  <div
                    className={panel.float}
                    style={{ animationDelay: panel.delay }}
                  >
                    <div className="flex items-start gap-2.5">
                      <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-xl bg-emerald-300/15 ring-1 ring-emerald-300/35">
                        <Icon
                          className="size-4 text-emerald-300"
                          aria-hidden="true"
                        />
                      </span>
                      <span className="leading-tight">
                        <span className="block text-[12px] font-semibold text-white">
                          {panel.title}
                        </span>
                        <span className="mt-1 block text-[10px] font-medium leading-snug text-white/55">
                          {panel.note}
                        </span>
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2 lg:hidden">
            {PANELS.map((panel) => {
              const Icon = panel.icon;
              return (
                <div
                  key={panel.title}
                  className="liquid-glass liquid-glass--tint relative rounded-2xl px-3 py-3"
                >
                  <Icon
                    className="size-4 text-emerald-300"
                    aria-hidden="true"
                  />
                  <p className="mt-2 text-[11px] font-semibold leading-snug text-white">
                    {panel.title}
                  </p>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
