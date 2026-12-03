import { Download, Share, Smartphone, Wifi, X } from "lucide-react";
import { useState } from "react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useInstallPrompt } from "@/pwa/use-install-prompt";

interface InstallAppButtonProps {
  /** Dark glass sits on the cinematic landing; light sits on cream app headers. */
  tone?: "dark" | "light";
  /** Stretch the pill to the container width (mobile menus). */
  block?: boolean;
}

/**
 * Liquid-glass "Install App" control.
 *
 * Fires the browser's native install prompt where it exists, opens the Safari
 * Add-to-Home-Screen guide on iPhone/iPad, and hides itself once installed
 * or after the visitor dismisses the suggestion.
 */
export function InstallAppButton({ tone = "dark", block = false }: InstallAppButtonProps) {
  const { visible, installable, iosGuideOnly, promptInstall, dismiss } = useInstallPrompt();
  const [guideOpen, setGuideOpen] = useState(false);

  if (!visible) return null;

  const pill =
    tone === "dark"
      ? "liquid-glass liquid-glass--tint relative inline-flex items-center justify-center gap-2 rounded-full px-3.5 py-2 text-[11.5px] font-semibold tracking-wide text-emerald-50 ring-1 ring-emerald-300/40 shadow-[0_10px_30px_-16px_rgba(16,185,129,0.9)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-emerald-300/20 hover:text-white hover:ring-emerald-200/70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-300"
      : "inline-flex items-center justify-center gap-2 rounded-full border border-emerald-700/30 bg-emerald-600/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wide text-emerald-900 shadow-[0_10px_24px_-18px_rgba(6,78,59,0.9)] backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:bg-emerald-600/15 hover:text-emerald-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700";

  const handleClick = async () => {
    if (installable) {
      await promptInstall();
      return;
    }
    if (iosGuideOnly) setGuideOpen(true);
  };

  return (
    <>
      <div className={`inline-flex items-center gap-1 ${block ? "w-full" : ""}`}>
        <button
          type="button"
          onClick={handleClick}
          className={`${pill} ${block ? "flex-1" : ""}`}
          aria-label={
            iosGuideOnly
              ? "Show how to install KrishiMitra AI on iPhone or iPad"
              : "Install KrishiMitra AI on this device"
          }
        >
          <Download className="size-3.5 text-emerald-300" aria-hidden="true" />
          Install App
        </button>
        <button
          type="button"
          onClick={dismiss}
          aria-label="Hide the install suggestion"
          title="Don't show this for two weeks"
          className={
            tone === "dark"
              ? "grid size-6 place-items-center rounded-full text-white/50 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-300"
              : "grid size-6 place-items-center rounded-full text-[#496352]/70 transition-colors hover:bg-emerald-900/10 hover:text-[#102318] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
          }
        >
          <X className="size-3" aria-hidden="true" />
        </button>
      </div>

      <Dialog open={guideOpen} onOpenChange={setGuideOpen}>
        <DialogContent className="max-w-md border-emerald-900/10 bg-[#f0fdf4] text-[#102318]">
          <DialogHeader>
            <DialogTitle className="font-display text-lg uppercase">
              Install on iPhone or iPad
            </DialogTitle>
            <DialogDescription className="text-[#496352]">
              Apple only allows Home Screen installs from Safari, so add KrishiMitra AI there — it
              then opens full screen like any other app.
            </DialogDescription>
          </DialogHeader>

          <ol className="mt-2 space-y-3 text-sm">
            <li className="flex gap-3">
              <span className="grid size-6 shrink-0 place-items-center rounded-full bg-emerald-700 text-xs font-bold text-white">
                1
              </span>
              <span>
                Open <strong>krishimitra-ai-assistant.vercel.app</strong> in Safari. Chrome,
                Firefox and other iPhone browsers cannot install apps.
              </span>
            </li>
            <li className="flex gap-3">
              <span className="grid size-6 shrink-0 place-items-center rounded-full bg-emerald-700 text-xs font-bold text-white">
                2
              </span>
              <span className="flex flex-wrap items-center gap-1.5">
                Tap the
                <Share className="inline size-4 text-emerald-700" aria-label="Share" />
                <strong>Share</strong> button in Safari&apos;s toolbar.
              </span>
            </li>
            <li className="flex gap-3">
              <span className="grid size-6 shrink-0 place-items-center rounded-full bg-emerald-700 text-xs font-bold text-white">
                3
              </span>
              <span>
                Scroll the share sheet and tap <strong>Add to Home Screen</strong>.
              </span>
            </li>
            <li className="flex gap-3">
              <span className="grid size-6 shrink-0 place-items-center rounded-full bg-emerald-700 text-xs font-bold text-white">
                4
              </span>
              <span>
                Tap <strong>Add</strong>. The KrishiMitra AI icon appears on your Home Screen.
              </span>
            </li>
            <li className="flex gap-3">
              <span className="grid size-6 shrink-0 place-items-center rounded-full bg-emerald-700 text-xs font-bold text-white">
                5
              </span>
              <span>
                Launch it from the Home Screen — it runs in standalone mode with this site&apos;s
                navigation and login intact.
              </span>
            </li>
          </ol>

          <p className="mt-3 flex items-start gap-2 rounded-2xl bg-emerald-900/5 p-3 text-xs text-[#496352]">
            <Smartphone className="mt-0.5 size-4 shrink-0 text-emerald-700" aria-hidden="true" />
            On Android and desktop Chrome or Edge the Install App button shows the browser&apos;s own
            install prompt — no share menu needed.
          </p>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => {
                dismiss();
                setGuideOpen(false);
              }}
              className="text-xs font-semibold text-[#496352] underline-offset-4 hover:underline"
            >
              Don&apos;t show this again
            </button>
            <button
              type="button"
              onClick={() => setGuideOpen(false)}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#15803d] px-4 py-2 text-xs font-bold uppercase text-white shadow-[0_10px_24px_-16px_rgba(6,78,59,0.9)] transition-colors hover:bg-[#166534] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
            >
              <Wifi className="size-3.5" aria-hidden="true" />
              Got it
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
