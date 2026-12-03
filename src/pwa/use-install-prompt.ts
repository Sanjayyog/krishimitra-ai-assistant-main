import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { toast } from "sonner";

/** The non-standard event Chrome/Edge fire when the app becomes installable. */
export interface BeforeInstallPromptEvent extends Event {
  readonly platforms?: string[];
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
}

const DISMISS_KEY = "km-install-dismissed-at";
const ANNOUNCED_KEY = "km-install-announced";
const DISMISS_FOR_MS = 14 * 24 * 60 * 60 * 1000;

/**
 * Chrome can fire `beforeinstallprompt` before React mounts, so the event is
 * captured at module scope. Losing it would leave the Install App button hidden
 * even though the browser is ready to install.
 */
let deferredPrompt: BeforeInstallPromptEvent | null = null;
const promptListeners = new Set<() => void>();

function emitPromptChange() {
  for (const listener of promptListeners) listener();
}

function setDeferredPrompt(event: BeforeInstallPromptEvent | null) {
  deferredPrompt = event;
  emitPromptChange();
}

if (typeof window !== "undefined") {
  window.addEventListener("beforeinstallprompt", (event) => {
    // Keep the browser's mini-infobar away; the navbar button is our prompt.
    event.preventDefault();
    setDeferredPrompt(event as BeforeInstallPromptEvent);
  });
}

function subscribePrompt(listener: () => void) {
  promptListeners.add(listener);
  return () => {
    promptListeners.delete(listener);
  };
}

function getPromptSnapshot() {
  return deferredPrompt;
}

function getPromptServerSnapshot() {
  return null;
}

function detectStandalone(): boolean {
  if (typeof window === "undefined") return false;
  if (window.matchMedia("(display-mode: standalone)").matches) return true;
  if (window.matchMedia("(display-mode: window-controls-overlay)").matches) return true;
  return (window.navigator as Navigator & { standalone?: boolean }).standalone === true;
}

function detectIos(): boolean {
  if (typeof navigator === "undefined") return false;
  const touchMac = navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1;
  return /iPad|iPhone|iPod/.test(navigator.userAgent) || touchMac;
}

function wasDismissedRecently(): boolean {
  try {
    const raw = window.localStorage.getItem(DISMISS_KEY);
    if (!raw) return false;
    const at = Number(raw);
    return Number.isFinite(at) && Date.now() - at < DISMISS_FOR_MS;
  } catch {
    return false;
  }
}

/**
 * Tracks the browser's install state for the app.
 *
 * - Chrome/Edge/Android expose `beforeinstallprompt`; we keep the event and
 *   replay it when the farmer taps "Install App".
 * - iOS never fires that event, so `iosGuideOnly` opens a Safari guide instead
 *   of pretending a native prompt exists.
 * - Dismissals are remembered for two weeks so nobody gets nagged.
 */
export function useInstallPrompt() {
  const deferred = useSyncExternalStore(
    subscribePrompt,
    getPromptSnapshot,
    getPromptServerSnapshot,
  );
  const [installed, setInstalled] = useState(detectStandalone);
  const [dismissed, setDismissed] = useState(wasDismissedRecently);
  const [ios] = useState(detectIos);

  useEffect(() => {
    const onAppInstalled = () => {
      setDeferredPrompt(null);
      setInstalled(true);
      setDismissed(false);
      try {
        window.localStorage.removeItem(DISMISS_KEY);
      } catch {
        /* private mode — nothing to remember */
      }

      let alreadyAnnounced = false;
      try {
        alreadyAnnounced = window.localStorage.getItem(ANNOUNCED_KEY) === "1";
        window.localStorage.setItem(ANNOUNCED_KEY, "1");
      } catch {
        /* ignore */
      }
      if (!alreadyAnnounced) {
        toast.success("KrishiMitra AI is installed", {
          description:
            "Open it from your home screen or desktop app list — it starts in its own window.",
          duration: 9000,
        });
      }
    };

    const displayMode = window.matchMedia("(display-mode: standalone)");
    const onDisplayMode = () => {
      if (displayMode.matches) setInstalled(true);
    };

    window.addEventListener("appinstalled", onAppInstalled);
    displayMode.addEventListener?.("change", onDisplayMode);

    return () => {
      window.removeEventListener("appinstalled", onAppInstalled);
      displayMode.removeEventListener?.("change", onDisplayMode);
    };
  }, []);

  const promptInstall = useCallback(async () => {
    const promptEvent = deferredPrompt;
    if (!promptEvent) return "unavailable" as const;

    setDeferredPrompt(null);
    await promptEvent.prompt();
    const choice = await promptEvent.userChoice;

    if (choice.outcome === "dismissed") {
      try {
        window.localStorage.setItem(DISMISS_KEY, String(Date.now()));
      } catch {
        /* ignore */
      }
      setDismissed(true);
    }
    return choice.outcome;
  }, []);

  const dismiss = useCallback(() => {
    try {
      window.localStorage.setItem(DISMISS_KEY, String(Date.now()));
    } catch {
      /* ignore */
    }
    setDismissed(true);
  }, []);

  const installable = deferred !== null;
  const iosGuideOnly = ios && !installable && !installed;

  return {
    /** Native prompt is ready to be shown. */
    installable,
    /** iPhone/iPad: no native prompt, show the Safari guide instead. */
    iosGuideOnly,
    /** Already running as an installed app. */
    installed,
    /** Whether the navbar button should mount at all. */
    visible: !installed && !dismissed && (installable || iosGuideOnly),
    promptInstall,
    dismiss,
  };
}
