import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

/** Tracks the user's reduced-motion preference. */
function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  return reduced;
}

/**
 * Full-screen cinematic farmland film (rendered from the photoreal plates:
 * sunrise paddy fields, farmer with phone, field tech, aerial survey, weather).
 * Muted, looping, object-cover, with a poster for instant first paint.
 */
export function CinematicBackground() {
  const reduced = usePrefersReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (reduced) {
      video.pause();
      return;
    }
    void video.play().catch(() => undefined);
  }, [reduced]);

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      void video
        .play()
        .then(() => setPlaying(true))
        .catch(() => setPlaying(false));
      return;
    }
    video.pause();
    setPlaying(false);
  };

  return (
    <div className="absolute inset-0 overflow-hidden">
      <video
        ref={videoRef}
        className="absolute inset-0 h-full w-full object-cover"
        src="/cinema/farm-cinematic.mp4"
        poster="/cinema/farm-poster.jpg"
        autoPlay={!reduced}
        muted
        loop
        playsInline
        preload="metadata"
        disablePictureInPicture
        aria-hidden="true"
        tabIndex={-1}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />

      {/* readability: top + bottom scrims, warm sunlight, vignette */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(3,14,9,0.82)_0%,rgba(3,14,9,0.3)_26%,rgba(3,14,9,0.32)_58%,rgba(3,14,9,0.94)_100%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(120%_90%_at_78%_16%,rgba(52,211,153,0.18),transparent_56%)]"
      />
      <div aria-hidden="true" className="km-film-vignette absolute inset-0" />

      <button
        type="button"
        onClick={togglePlayback}
        aria-label={playing ? "Pause background film" : "Play background film"}
        className="liquid-glass liquid-glass--tint absolute bottom-5 right-4 z-20 grid size-11 place-items-center rounded-full text-white/85 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-300 sm:bottom-8 sm:right-8"
      >
        {playing ? (
          <Pause className="size-4" aria-hidden="true" />
        ) : (
          <Play className="size-4" aria-hidden="true" />
        )}
      </button>
    </div>
  );
}
