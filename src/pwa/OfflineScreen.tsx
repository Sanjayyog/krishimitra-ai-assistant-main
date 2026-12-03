import { RefreshCw, Sprout, WifiOff } from "lucide-react";
import { useCallback, useEffect, useState } from "react";

/**
 * The browser can report "online" while the internet is unreachable (captive
 * portals, dropped Wi-Fi), so the offline page confirms reachability with a tiny
 * uncached HEAD request before trusting `navigator.onLine`.
 */
async function hasNetwork(): Promise<boolean> {
  if (typeof navigator !== "undefined" && !navigator.onLine) return false;
  try {
    const response = await fetch(
      `${window.location.origin}/connection-check?probe=${Date.now()}`,
      { method: "HEAD", cache: "no-store" },
    );
    return response.ok;
  } catch {
    return false;
  }
}

/**
 * Full-screen offline page.
 *
 * The service worker keeps the app shell on the device, so the site still opens
 * without a connection. Live data (weather, soil, mandi prices, AI results) is
 * never fabricated here — it simply pauses until the network is back.
 */
export function OfflineScreen() {
  const [online, setOnline] = useState(() =>
    typeof navigator === "undefined" ? true : navigator.onLine,
  );
  const [retrying, setRetrying] = useState(false);
  const [retryFailed, setRetryFailed] = useState(false);

  useEffect(() => {
    const handleOnline = () => {
      setOnline(true);
      setRetryFailed(false);
      setRetrying(false);
    };
    const handleOffline = () => setOnline(false);

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);
    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  useEffect(() => {
    let cancelled = false;
    if (!navigator.onLine) return;

    hasNetwork().then((reachable) => {
      if (!cancelled && !reachable) setOnline(false);
    });

    return () => {
      cancelled = true;
    };
  }, []);

  const retry = useCallback(async () => {
    setRetrying(true);
    setRetryFailed(false);

    if (await hasNetwork()) {
      window.location.reload();
      return;
    }

    setRetrying(false);
    setRetryFailed(true);
  }, []);

  if (online) return null;

  return (
    <div
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="km-offline-title"
      aria-describedby="km-offline-copy"
      className="fixed inset-0 z-[200] grid min-h-[100svh] place-items-center overflow-y-auto bg-[#04120c] px-4 py-10 text-white"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_0%,rgba(16,185,129,0.24),transparent_70%),radial-gradient(50%_40%_at_85%_90%,rgba(52,211,153,0.16),transparent_70%)]"
      />

      <div className="liquid-glass liquid-glass--deep relative w-full max-w-md rounded-[2rem] p-7 text-center sm:p-9">
        <img
          src="/logo.svg"
          alt="KrishiMitra AI"
          width={64}
          height={64}
          className="mx-auto size-14 rounded-2xl ring-1 ring-white/20"
        />

        <div className="mx-auto mt-5 grid size-12 place-items-center rounded-full bg-emerald-300/15 ring-1 ring-emerald-300/40">
          <WifiOff className="size-5 text-emerald-200" aria-hidden="true" />
        </div>

        <h1
          id="km-offline-title"
          className="mt-5 text-2xl font-semibold tracking-tight text-white"
        >
          You are currently offline
        </h1>

        <p id="km-offline-copy" className="mt-3 text-sm leading-6 text-white/70">
          KrishiMitra AI can&apos;t reach the network right now. This app and the pages you already
          opened stay cached on your device, so nothing is lost.
        </p>

        <p className="mt-3 flex items-start justify-center gap-2 rounded-2xl bg-white/5 p-3 text-left text-xs leading-5 text-white/60 ring-1 ring-white/10">
          <Sprout className="mt-0.5 size-4 shrink-0 text-emerald-300" aria-hidden="true" />
          Live weather, soil readings, mandi prices and AI recommendations are paused while you are
          offline — they will load again as soon as you reconnect.
        </p>

        {retryFailed && (
          <p className="mt-3 text-xs font-medium text-amber-200" role="status">
            Still no connection. Check Wi-Fi or mobile data, then try again.
          </p>
        )}

        <button
          type="button"
          onClick={retry}
          disabled={retrying}
          className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-emerald-300 px-5 py-3 text-sm font-semibold text-[#04120c] shadow-[0_18px_40px_-18px_rgba(52,211,153,0.9)] transition-colors hover:bg-emerald-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-100 disabled:cursor-wait disabled:opacity-70"
        >
          <RefreshCw
            className={`size-4 ${retrying ? "animate-spin" : ""}`}
            aria-hidden="true"
          />
          {retrying ? "Checking connection…" : "Retry Connection"}
        </button>

        <p className="mt-4 text-[11px] uppercase tracking-[0.24em] text-white/35">
          KrishiMitra AI · Smarter Farming
        </p>
      </div>
    </div>
  );
}
