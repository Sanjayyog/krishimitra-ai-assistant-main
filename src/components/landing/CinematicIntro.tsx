import {
  BellRing,
  CloudSunRain,
  IndianRupee,
  Leaf,
  MapPin,
  Maximize2,
  Play,
  ScanLine,
  SkipForward,
  Sprout,
  Volume2,
  VolumeX,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

const SCENES = [
  {
    at: 0,
    label: "Sunrise over the paddy fields",
    detail: "First light, low mist and birds over the village farms.",
  },
  {
    at: 2.2,
    label: "A farmer walks his field",
    detail: "Following the pathway through waist-high rice.",
  },
  {
    at: 6.2,
    label: "Checking the crop",
    detail: "Hands on the leaves — colour, spots and pests.",
  },
  {
    at: 8.0,
    label: "AI in the palm of his hand",
    detail: "KrishiMitra AI answers with crop, weather and market insight.",
  },
  {
    at: 11.3,
    label: "The whole farm, connected",
    detail: "Every field, channel and decision in one view.",
  },
] as const;

const HOLOGRAMS = [
  { title: "AI Crop Recommendation", note: "Soil + season matched", Icon: Sprout },
  { title: "Plant Disease Detection", note: "Leaf photo scan", Icon: ScanLine },
  { title: "Smart Weather Forecast", note: "Rain and temperature", Icon: CloudSunRain },
  { title: "Farm Location Mapping", note: "Village to field", Icon: MapPin },
  { title: "Agriculture Market", note: "Mandi price trends", Icon: IndianRupee },
  { title: "Smart Farming Alerts", note: "Timely field reminders", Icon: BellRing },
] as const;

const PARTICLES = Array.from({ length: 18 }, (_, index) => ({
  left: `${6 + ((index * 37) % 88)}%`,
  top: `${18 + ((index * 53) % 66)}%`,
  delay: `${(index % 6) * 0.45}s`,
  size: index % 3 === 0 ? 5 : 3,
}));

/**
 * Full-screen cinematic farm introduction.
 *
 * Plays a real 14-second film (farmer walking the paddy field, inspecting the
 * crop, checking his phone, then a drone pull-back), overlays the AI hologram
 * reveal and the brand title, and hands control back to the landing page.
 * The video is only requested when this lazily-loaded component mounts.
 */
export default function CinematicIntro({ onFinish }: { onFinish: () => void }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const finishedRef = useRef(false);
  const [muted, setMuted] = useState(true);
  const [sceneIndex, setSceneIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [started, setStarted] = useState(false);
  const [failed, setFailed] = useState(false);
  const [exiting, setExiting] = useState(false);
  const [reducedMotion] = useState(() =>
    typeof window === "undefined"
      ? false
      : window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [blocked, setBlocked] = useState(reducedMotion);

  const finish = useCallback(
    (instant = false) => {
      if (finishedRef.current) return;
      finishedRef.current = true;
      videoRef.current?.pause();
      if (instant) {
        onFinish();
        return;
      }
      setExiting(true);
      window.setTimeout(onFinish, 720);
    },
    [onFinish],
  );

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") finish();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [finish]);

  useEffect(() => {
    // Autoplay is muted, which browsers allow. Motion-sensitive visitors get
    // the poster and an explicit play button instead (see `blocked`).
    if (reducedMotion) return;
    const video = videoRef.current;
    if (!video) return;
    video.play().catch(() => setBlocked(true));
  }, [reducedMotion]);

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video || !video.duration) return;
    const current = video.currentTime;
    setProgress((current / video.duration) * 100);
    let next = 0;
    for (let index = 0; index < SCENES.length; index += 1) {
      if (current >= SCENES[index].at) next = index;
    }
    setSceneIndex((previous) => (previous === next ? previous : next));
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    const next = !muted;
    video.muted = next;
    setMuted(next);
    if (!next) video.play().catch(() => setBlocked(true));
  };

  const startPlayback = () => {
    const video = videoRef.current;
    if (!video) return;
    video.play().then(() => setBlocked(false)).catch(() => setBlocked(true));
  };

  const scene = SCENES[sceneIndex];
  const showHolograms = !failed && sceneIndex === 3;
  const showTitle = !failed && sceneIndex >= 4;

  if (failed) {
    return (
      <div className="fixed inset-0 z-[150] grid place-items-center bg-[#04120c] px-6 text-center text-white">
        <img
          src="/cinema/farmer-intro-poster.jpg"
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-45"
        />
        <div className="relative max-w-md">
          <img
            src="/logo.svg"
            alt="KrishiMitra AI"
            width={56}
            height={56}
            className="mx-auto size-14 rounded-2xl ring-1 ring-white/20"
          />
          <h1 className="mt-5 text-3xl font-semibold tracking-tight">
            KrishiMitra <span className="text-emerald-300">AI</span>
          </h1>
          <p className="mt-2 text-sm text-white/70">
            Your Intelligent Partner in Every Field
          </p>
          <p className="mt-4 text-xs text-white/50">
            The cinematic intro could not play on this connection or device.
          </p>
          <button
            type="button"
            onClick={() => finish(true)}
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-emerald-300 px-6 py-3 text-sm font-semibold text-[#04120c] transition-colors hover:bg-emerald-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-100"
          >
            <Maximize2 className="size-4" aria-hidden="true" />
            Enter KrishiMitra AI
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="KrishiMitra AI cinematic farm introduction"
      className={`fixed inset-0 z-[150] overflow-hidden bg-[#04120c] ${exiting ? "km-intro-exit" : ""}`}
    >
      <video
        ref={videoRef}
        className="absolute inset-0 h-full w-full object-cover"
        src="/cinema/farmer-intro.mp4"
        poster="/cinema/farmer-intro-poster.jpg"
        muted={muted}
        playsInline
        preload="auto"
        autoPlay={!reducedMotion}
        onCanPlay={(event) => {
          if (!reducedMotion && event.currentTarget.paused) {
            event.currentTarget.play().catch(() => setBlocked(true));
          }
        }}
        onPlaying={() => {
          setStarted(true);
          setBlocked(false);
        }}
        onTimeUpdate={handleTimeUpdate}
        onEnded={() => finish()}
        onError={() => setFailed(true)}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_100%_at_50%_38%,transparent_38%,rgba(2,10,6,0.72)_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#03110a]/85 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-[#03110a] via-[#03110a]/70 to-transparent"
      />

      {/* Brand + controls */}
      <div className="absolute inset-x-0 top-0 z-30 flex items-start justify-between gap-3 p-4 sm:p-6">
        <div className="flex items-center gap-2.5">
          <img
            src="/logo.svg"
            alt=""
            width={40}
            height={40}
            className="size-9 rounded-xl ring-1 ring-white/20 sm:size-10"
          />
          <div className="leading-none">
            <p className="text-[12px] font-semibold tracking-tight text-white sm:text-sm">
              KrishiMitra AI
            </p>
            <p className="mt-1 text-[7.5px] font-medium uppercase tracking-[0.26em] text-emerald-100/60 sm:text-[9px]">
              Smarter Farming. Better Decisions.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleMute}
            aria-pressed={!muted}
            aria-label={muted ? "Unmute intro" : "Mute intro"}
            className="liquid-glass liquid-glass--tint relative inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-[11px] font-semibold text-white/85 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-300"
          >
            {muted ? (
              <VolumeX className="size-3.5" aria-hidden="true" />
            ) : (
              <Volume2 className="size-3.5" aria-hidden="true" />
            )}
            <span className="hidden sm:inline">{muted ? "Sound off" : "Sound on"}</span>
          </button>
          <button
            type="button"
            onClick={() => finish()}
            className="liquid-glass liquid-glass--tint relative inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[11px] font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-300"
          >
            <SkipForward className="size-3.5" aria-hidden="true" />
            Skip Intro
          </button>
        </div>
      </div>

      {/* Loading / blocked playback */}
      {!started && !blocked && (
        <div className="absolute inset-0 z-20 grid place-items-center">
          <div className="liquid-glass liquid-glass--deep relative flex items-center gap-3 rounded-full px-5 py-3 text-xs font-medium text-white/80">
            <span className="size-2 animate-pulse rounded-full bg-emerald-300" />
            Loading cinematic farm intro…
          </div>
        </div>
      )}

      {blocked && (
        <div className="absolute inset-0 z-20 grid place-items-center px-6">
          <div className="liquid-glass liquid-glass--deep relative max-w-sm rounded-3xl p-7 text-center">
            <img
              src="/logo.svg"
              alt=""
              width={48}
              height={48}
              className="mx-auto size-12 rounded-xl ring-1 ring-white/20"
            />
            <p className="mt-4 text-lg font-semibold text-white">KrishiMitra AI</p>
            <p className="mt-1 text-xs text-white/60">
              The farm film is ready — tap play to watch it.
            </p>
            <button
              type="button"
              onClick={startPlayback}
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-emerald-300 px-5 py-2.5 text-sm font-semibold text-[#04120c] transition-colors hover:bg-emerald-200"
            >
              <Play className="size-4" aria-hidden="true" />
              Play intro
            </button>
            <button
              type="button"
              onClick={() => finish(true)}
              className="mt-3 block w-full text-[11px] font-medium text-white/50 underline-offset-4 hover:text-white/80 hover:underline"
            >
              Skip and enter the site
            </button>
          </div>
        </div>
      )}

      {/* Scene caption */}
      <div className="absolute inset-x-0 bottom-0 z-30 p-4 sm:p-6">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="liquid-glass liquid-glass--deep relative max-w-md rounded-2xl px-4 py-3">
            <p className="text-[9px] font-semibold uppercase tracking-[0.3em] text-emerald-300/90">
              Scene {Math.min(sceneIndex + 1, SCENES.length)} / {SCENES.length}
            </p>
            <p className="mt-1 text-sm font-semibold text-white" aria-live="polite">
              {scene.label}
            </p>
            <p className="mt-0.5 hidden text-[11.5px] leading-relaxed text-white/55 sm:block">
              {scene.detail}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              {SCENES.map((item, index) => (
                <span
                  key={item.label}
                  className={`h-1.5 rounded-full transition-all duration-500 ${
                    index === sceneIndex ? "w-6 bg-emerald-300" : "w-1.5 bg-white/25"
                  }`}
                />
              ))}
            </div>
            <span className="liquid-glass liquid-glass--tint relative rounded-full px-3 py-1.5 text-[9.5px] font-semibold uppercase tracking-[0.2em] text-white/60">
              14s film
            </span>
          </div>
        </div>

        <div className="mx-auto mt-3 h-0.5 w-full max-w-6xl overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-lime-300 transition-[width] duration-200 ease-linear"
            style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
          />
        </div>
      </div>

      {/* Scene 3 — AI hologram reveal */}
      {showHolograms && (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(60%_55%_at_72%_55%,rgba(16,185,129,0.22),transparent_70%)]"
          />

          <div className="pointer-events-none absolute inset-0 z-20 hidden sm:block" aria-hidden="true">
            {PARTICLES.map((particle, index) => (
              <span
                key={index}
                className="km-intro-particle absolute rounded-full bg-emerald-300 shadow-[0_0_12px_rgba(52,211,153,0.9)]"
                style={{
                  left: particle.left,
                  top: particle.top,
                  width: particle.size,
                  height: particle.size,
                  animationDelay: particle.delay,
                }}
              />
            ))}
            <span className="absolute left-[46%] top-[52%] h-px w-[24%] rotate-[-14deg] bg-gradient-to-r from-transparent via-emerald-300/80 to-emerald-200/20" />
            <span className="absolute left-[48%] top-[58%] h-px w-[22%] rotate-[10deg] bg-gradient-to-r from-transparent via-emerald-300/70 to-emerald-200/10" />
            <span className="absolute left-[50%] top-[63%] h-px w-[20%] rotate-[-4deg] bg-gradient-to-r from-transparent via-emerald-300/60 to-emerald-200/10" />
            <span className="absolute left-[44%] top-[46%] h-24 w-24 rounded-full border border-emerald-300/40" />
            <span className="absolute left-[42%] top-[42%] h-36 w-36 rounded-full border border-emerald-300/20" />
          </div>

          <div className="absolute inset-x-3 bottom-32 z-20 grid grid-cols-2 gap-2 sm:inset-x-auto sm:bottom-auto sm:right-6 sm:top-1/2 sm:z-20 sm:w-[250px] sm:-translate-y-1/2 sm:grid-cols-1 sm:gap-2.5">
            {HOLOGRAMS.map(({ title, note, Icon }, index) => (
              <div
                key={title}
                className="km-intro-panel liquid-glass liquid-glass--deep relative flex items-start gap-2 rounded-2xl px-3 py-2.5 sm:px-3.5 sm:py-3"
                style={{ animationDelay: `${index * 110}ms` }}
              >
                <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-emerald-300/15 ring-1 ring-emerald-300/40">
                  <Icon className="size-3.5 text-emerald-200" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[10.5px] font-semibold leading-tight text-white sm:text-[11.5px]">
                    {title}
                  </span>
                  <span className="mt-0.5 block text-[8.5px] font-medium uppercase tracking-wide text-emerald-100/50 sm:text-[9px]">
                    {note}
                  </span>
                </span>
              </div>
            ))}
          </div>

          <div
            aria-hidden="true"
            className="km-intro-scan pointer-events-none absolute inset-x-0 top-0 z-10 h-24 bg-gradient-to-b from-transparent via-emerald-300/12 to-transparent"
          />
        </>
      )}

      {/* Scene 4 — brand reveal */}
      {showTitle && (
        <div className="absolute inset-0 z-20 grid place-items-center px-5 text-center">
          <div className="max-w-3xl">
            <div className="km-intro-title">
              <p className="text-[9px] font-semibold uppercase tracking-[0.5em] text-emerald-300/80 sm:text-[11px]">
                From the soil to the screen
              </p>
              <h1 className="mt-3 text-[clamp(2.3rem,8vw,6rem)] font-semibold leading-[0.95] tracking-[0.02em] text-white [text-shadow:0_8px_60px_rgba(0,0,0,0.65)]">
                KRISHIMITRA <span className="km-gradient-text">AI</span>
              </h1>
              <div className="km-intro-line mx-auto mt-4 h-px w-48 bg-gradient-to-r from-transparent via-emerald-300/80 to-transparent sm:w-72" />
              <p className="mt-4 text-base font-medium text-white/90 sm:text-2xl">
                Your Intelligent Partner in Every Field
              </p>
              <p className="mt-2 text-xs font-medium italic text-emerald-100/70 sm:text-base">
                “Empowering Farmers with Artificial Intelligence”
              </p>
            </div>
            <p className="km-intro-hint mt-7 inline-flex items-center gap-2 text-[9.5px] font-semibold uppercase tracking-[0.3em] text-white/50 sm:text-[10px]">
              <Leaf className="size-3 text-emerald-300" aria-hidden="true" />
              Entering the KrishiMitra AI experience
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
