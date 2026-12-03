import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Pause,
  Play,
  RotateCcw,
  SkipForward,
  Volume2,
  VolumeX,
} from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { INTRO_SCENES, INTRO_TOTAL_SECONDS } from "@/components/intro/scenes";

/**
 * Cinematic intro player.
 *
 * The film is rendered in the browser from optimised photographic plates, so
 * there is no video download, no buffering and no codec support to worry
 * about. Playback state drives the scene timer; images are preloaded two
 * chapters ahead, and the closing chapter is a poster-quality still.
 *
 * Everything is lazily reachable: this module is only imported by the
 * `/entry` route, which itself is a lazy route in main.tsx.
 */

const CAMERA_MOVES = [
  { scale: [1.02, 1.12], x: [0, -14] },
  { scale: [1.12, 1.03], x: [12, -8] },
  { scale: [1.03, 1.11], y: [0, -12] },
  { scale: [1.1, 1.02], x: [-10, 6] },
];

const formatTime = (seconds: number) => {
  const whole = Math.max(0, Math.floor(seconds));
  const m = Math.floor(whole / 60);
  const s = whole % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
};

/* ------------------------------------------------------------------ */
/* Ambient score (Web Audio, no asset)                                 */
/* ------------------------------------------------------------------ */

function useCinematicScore(active: boolean, sceneIndex: number) {
  const ctxRef = useRef<AudioContext | null>(null);
  const masterRef = useRef<GainNode | null>(null);
  const chimeRef = useRef<((index: number) => void) | null>(null);

  // Build (once) on first enable — always inside a click handler.
  useEffect(() => {
    if (!active) {
      const ctx = ctxRef.current;
      if (ctx && ctx.state === "running") void ctx.suspend();
      return;
    }

    let ctx = ctxRef.current;
    if (!ctx) {
      const AudioCtor =
        window.AudioContext ??
        (
          window as unknown as { webkitAudioContext?: typeof AudioContext }
        ).webkitAudioContext;
      if (!AudioCtor) return;

      try {
        ctx = new AudioCtor();
      } catch {
        return;
      }
      ctxRef.current = ctx;

      const master = ctx.createGain();
      master.gain.value = 0;
      master.connect(ctx.destination);
      masterRef.current = master;

      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = 720;
      filter.Q.value = 0.6;
      filter.connect(master);

      const pad = ctx.createGain();
      pad.gain.value = 0.5;
      pad.connect(filter);

      [110, 164.81, 220, 277.18].forEach((freq, i) => {
        const osc = ctx!.createOscillator();
        osc.type = i % 2 === 0 ? "sine" : "triangle";
        osc.frequency.value = freq;
        osc.detune.value = i * 4 - 6;
        const gain = ctx!.createGain();
        gain.gain.value = 0.16 / (i + 1);
        osc.connect(gain).connect(pad);
        osc.start();
      });

      // Slow filter breathing for movement between shots.
      const lfo = ctx.createOscillator();
      lfo.frequency.value = 0.05;
      const lfoGain = ctx.createGain();
      lfoGain.gain.value = 240;
      lfo.connect(lfoGain).connect(filter.frequency);
      lfo.start();

      // Faint air / field noise.
      const buffer = ctx.createBuffer(1, ctx.sampleRate * 4, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < data.length; i += 1) {
        data[i] = (Math.random() * 2 - 1) * 0.4;
      }
      const noise = ctx.createBufferSource();
      noise.buffer = buffer;
      noise.loop = true;
      const noiseFilter = ctx.createBiquadFilter();
      noiseFilter.type = "bandpass";
      noiseFilter.frequency.value = 540;
      noiseFilter.Q.value = 0.5;
      const noiseGain = ctx.createGain();
      noiseGain.gain.value = 0.05;
      noise.connect(noiseFilter).connect(noiseGain).connect(filter);
      noise.start();

      const masterNode = master;
      chimeRef.current = (index: number) => {
        if (!ctxRef.current || ctxRef.current.state !== "running") return;
        const t = ctxRef.current.currentTime;
        [660, 990].forEach((freq, k) => {
          const osc = ctxRef.current!.createOscillator();
          osc.type = "sine";
          osc.frequency.value = index % 2 === 0 ? freq : freq * 1.12;
          const gain = ctxRef.current!.createGain();
          gain.gain.setValueAtTime(0.0001, t);
          gain.gain.exponentialRampToValueAtTime(0.06, t + 0.03 + k * 0.04);
          gain.gain.exponentialRampToValueAtTime(0.0001, t + 1.9);
          osc.connect(gain).connect(masterNode);
          osc.start(t);
          osc.stop(t + 2.1);
        });
      };
    }

    if (!ctx) return;
    if (ctx.state === "suspended") void ctx.resume();
    const master = masterRef.current;
    if (master) {
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.setTargetAtTime(0.55, ctx.currentTime, 1.4);
    }
  }, [active]);

  // Closing a context is safe only on unmount; StrictMode may re-run this once.
  useEffect(() => {
    return () => {
      const ctx = ctxRef.current;
      ctxRef.current = null;
      masterRef.current = null;
      chimeRef.current = null;
      if (ctx && ctx.state !== "closed") void ctx.close();
    };
  }, []);

  useEffect(() => {
    if (!active) return;
    chimeRef.current?.(sceneIndex);
  }, [active, sceneIndex]);
}

/* ------------------------------------------------------------------ */
/* Player                                                              */
/* ------------------------------------------------------------------ */

export default function CinematicIntro() {
  const reduced = useReducedMotion();
  const [started, setStarted] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [index, setIndex] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const [ended, setEnded] = useState(false);
  const elapsedRef = useRef(0);

  const scene = INTRO_SCENES[index];
  const sceneCount = INTRO_SCENES.length;

  const totalBefore = useMemo(
    () =>
      INTRO_SCENES.slice(0, index).reduce((sum, s) => sum + s.seconds, 0),
    [index],
  );
  const overall = Math.min(
    1,
    (totalBefore + Math.min(elapsed, scene.seconds)) / INTRO_TOTAL_SECONDS,
  );

  useCinematicScore(started && !muted, index);

  /* scene timer */
  useEffect(() => {
    if (!started || !playing || ended) return;
    let raf = 0;
    let last = performance.now();
    let current = elapsedRef.current;
    const duration = scene.seconds;

    const tick = (now: number) => {
      const dt = Math.min(0.2, (now - last) / 1000);
      last = now;
      current = Math.min(duration, current + dt);
      elapsedRef.current = current;
      setElapsed(current);

      if (current >= duration) {
        if (index < sceneCount - 1) {
          elapsedRef.current = 0;
          setElapsed(0);
          setIndex(index + 1);
        } else {
          setPlaying(false);
          setEnded(true);
        }
        return;
      }
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [started, playing, ended, index, scene.seconds, sceneCount]);

  /* preload the next two chapters */
  useEffect(() => {
    [index, index + 1, index + 2]
      .filter((i) => i >= 0 && i < sceneCount)
      .forEach((i) => {
        const img = new Image();
        img.decoding = "async";
        img.src = INTRO_SCENES[i].image;
      });
  }, [index, sceneCount]);

  const start = useCallback(() => {
    setStarted(true);
    setPlaying(true);
    setEnded(false);
  }, []);

  const togglePlay = useCallback(() => {
    if (!started) {
      start();
      return;
    }
    if (ended) {
      elapsedRef.current = 0;
      setElapsed(0);
      setIndex(0);
      setEnded(false);
      setPlaying(true);
      return;
    }
    setPlaying((p) => !p);
  }, [ended, started, start]);

  const restart = useCallback(() => {
    elapsedRef.current = 0;
    setElapsed(0);
    setIndex(0);
    setEnded(false);
    setStarted(true);
    setPlaying(true);
  }, []);

  const skipToEnd = useCallback(() => {
    const last = sceneCount - 1;
    elapsedRef.current = INTRO_SCENES[last].seconds;
    setElapsed(INTRO_SCENES[last].seconds);
    setIndex(last);
    setStarted(true);
    setPlaying(false);
    setEnded(true);
  }, [sceneCount]);

  const goTo = useCallback(
    (i: number) => {
      elapsedRef.current = 0;
      setElapsed(0);
      setEnded(false);
      setIndex(i);
      setStarted(true);
      setPlaying(true);
    },
    [],
  );

  return (
    <section
      aria-label="KrishiMitra AI cinematic introduction"
      className="overflow-hidden rounded-2xl border border-white/12 bg-[#04120c] shadow-[0_40px_100px_-40px_rgba(0,0,0,0.9)]"
    >
      {/* ---------------- stage ---------------- */}
      <div className="relative aspect-[2/3] w-full overflow-hidden bg-[#04120c] sm:aspect-video">
        <AnimatePresence initial={false}>
          <motion.div
            key={scene.id}
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease: "easeInOut" }}
          >
            <motion.img
              src={scene.image}
              alt=""
              draggable={false}
              className="h-full w-full object-cover will-change-transform"
              initial={reduced ? false : { scale: 1.02, x: 0, y: 0 }}
              animate={reduced ? undefined : CAMERA_MOVES[index % CAMERA_MOVES.length]}
              transition={{ duration: scene.seconds + 3, ease: "linear" }}
            />
          </motion.div>
        </AnimatePresence>

        {/* cinematic grade: vignette + subtle grain */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-[2] bg-[radial-gradient(120%_90%_at_50%_40%,transparent_30%,rgba(2,10,6,0.55)_100%)]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-[2] opacity-[0.07] mix-blend-overlay"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3'/%3E%3C/filter%3E%3Crect width='120' height='120' filter='url(%23n)' opacity='0.55'/%3E%3C/svg%3E\")",
          }}
        />

        {/* scene overlay — hidden behind the poster until playback starts */}
        {started && (
          <AnimatePresence mode="wait">
            <motion.div
              key={`overlay-${scene.id}`}
              className="absolute inset-0 z-[6]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
            >
              {scene.render()}
            </motion.div>
          </AnimatePresence>
        )}

        {/* player chrome: watermark + skip */}
        <div className="absolute inset-x-0 top-0 z-20 flex items-center justify-between gap-2 bg-gradient-to-b from-black/55 to-transparent px-4 py-3 sm:px-6">
          <p className="flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-[0.28em] text-white/70 sm:text-[10px]">
            <span className="size-1.5 rounded-full bg-emerald-400" />
            KrishiMitra AI
          </p>
          {started && !ended ? (
            <button
              type="button"
              onClick={skipToEnd}
              className="flex items-center gap-1 rounded-full border border-white/20 bg-black/35 px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider text-white/80 backdrop-blur-md transition-colors hover:bg-black/60 hover:text-white sm:text-[10px]"
            >
              Skip intro <SkipForward className="size-3" />
            </button>
          ) : (
            <span className="rounded-full border border-white/15 bg-black/40 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.2em] text-white/70 backdrop-blur-md">
              {String(index + 1).padStart(2, "0")} / {String(sceneCount).padStart(2, "0")}
            </span>
          )}
        </div>

        {/* caption bar */}
        <div className="absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-black/85 via-black/55 to-transparent px-4 pb-3.5 pt-10 sm:px-6 sm:pb-5">
          <div className="flex items-end justify-between gap-4">
            <div className="min-w-0">
              <p className="text-[8px] font-bold uppercase tracking-[0.3em] text-emerald-300/90 sm:text-[9px]">
                {scene.chapter}
              </p>
              <p
                aria-live="polite"
                className="mt-1 max-w-2xl text-[10px] font-medium leading-snug text-white/90 sm:text-[13px]"
              >
                {scene.caption}
              </p>
            </div>
            <p className="hidden shrink-0 text-[10px] font-bold tabular-nums text-white/55 sm:block">
              {String(index + 1).padStart(2, "0")} /{" "}
              {String(sceneCount).padStart(2, "0")}
            </p>
          </div>
        </div>

        {/* poster / start cover */}
        {!started && (
          <div className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-[#04120c]/70 px-6 text-center">
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/65 via-[#04120c]/40 to-black/85" />
            <div className="relative flex flex-col items-center">
              <p className="text-[9px] font-bold uppercase tracking-[0.4em] text-emerald-200/85 sm:text-[11px]">
                Cinematic introduction
              </p>
              <h2 className="font-display mt-2 text-4xl uppercase leading-none text-white drop-shadow-[0_6px_30px_rgba(0,0,0,0.85)] sm:text-6xl">
                KrishiMitra AI
              </h2>
              <p className="font-display mt-3 text-xs text-[#FDE68A] sm:text-lg">
                Your Intelligent Partner in Every Field
              </p>
              <button
                type="button"
                onClick={start}
                aria-label="Play the introduction"
                className="mt-6 grid size-16 place-items-center rounded-full bg-[#EAB308] text-[#102318] shadow-[0_16px_40px_-12px_rgba(234,179,8,0.7)] transition-transform hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300 sm:size-20"
              >
                <Play className="ml-1 size-7 fill-current sm:size-8" />
              </button>
              <p className="mt-4 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/65">
                {formatTime(INTRO_TOTAL_SECONDS)} · {sceneCount} chapters · best with sound
              </p>
              <p className="mt-1 max-w-xs text-[9px] font-medium leading-relaxed text-white/45 sm:text-[10px]">
                Crop advisory, disease scan, weather, market, schemes and field
                mapping — in one short film.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* ---------------- controls ---------------- */}
      <div className="border-t border-white/10 bg-[#061810] px-3 py-3 sm:px-5">
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={togglePlay}
            aria-label={playing ? "Pause" : ended ? "Replay" : "Play"}
            className="grid size-10 shrink-0 place-items-center rounded-full bg-[#EAB308] text-[#102318] transition-transform hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
          >
            {playing ? (
              <Pause className="size-4 fill-current" />
            ) : (
              <Play className="ml-0.5 size-4 fill-current" />
            )}
          </button>

          <div className="min-w-0 flex-1">
            <div
              role="progressbar"
              aria-label="Film progress"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(overall * 100)}
              className="h-1.5 w-full overflow-hidden rounded-full bg-white/12"
            >
              <div
                className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-[#EAB308] transition-[width] duration-150"
                style={{ width: `${overall * 100}%` }}
              />
            </div>
            <p className="mt-1.5 text-[9px] font-bold uppercase tracking-[0.16em] text-white/45 sm:text-[10px]">
              {scene.title}
            </p>
          </div>

          <span className="shrink-0 text-[10px] font-bold tabular-nums text-white/60">
            {formatTime(totalBefore + elapsed)} /{" "}
            {formatTime(INTRO_TOTAL_SECONDS)}
          </span>

          <button
            type="button"
            onClick={() => setMuted((m) => !m)}
            aria-label={muted ? "Unmute ambient score" : "Mute ambient score"}
            aria-pressed={!muted}
            className="grid size-9 shrink-0 place-items-center rounded-full border border-white/15 text-white/75 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
          >
            {muted ? (
              <VolumeX className="size-4" />
            ) : (
              <Volume2 className="size-4" />
            )}
          </button>

          <button
            type="button"
            onClick={restart}
            aria-label="Replay from the beginning"
            className="grid size-9 shrink-0 place-items-center rounded-full border border-white/15 text-white/75 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
          >
            <RotateCcw className="size-4" />
          </button>
        </div>

        {/* chapter seeking */}
        <div className="mt-2.5 flex gap-1 overflow-x-auto pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {INTRO_SCENES.map((s, i) => (
            <button
              key={s.id}
              type="button"
              onClick={() => goTo(i)}
              aria-current={i === index ? "true" : undefined}
              className={`shrink-0 rounded-full border px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider transition-colors ${
                i === index
                  ? "border-[#EAB308]/60 bg-[#EAB308]/15 text-[#FDE68A]"
                  : "border-white/10 text-white/45 hover:border-white/25 hover:text-white/80"
              }`}
            >
              {String(i + 1).padStart(2, "0")} · {s.label}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
