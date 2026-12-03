import { useEffect, useState } from "react";
import { Link } from "react-router";
import { ArrowRight, Leaf, LogIn, Menu, X } from "lucide-react";
import { InstallAppButton } from "@/pwa/InstallAppButton";
import { useAuth } from "@/hooks/use-auth";

const NAV_LINKS = [
  { href: "#home", label: "Home" },
  { href: "#features", label: "Smart Features" },
  { href: "#how", label: "How It Works" },
  { href: "#about", label: "About Us" },
] as const;

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { isAuthenticated, user } = useAuth();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const accountHref = isAuthenticated ? "/dashboard" : "/auth";
  const accountLabel = isAuthenticated ? user?.name || "My Dashboard" : "Farmer Login";

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-5">
      <div
        className={`liquid-glass liquid-glass--tint relative mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-full pl-3 pr-2 py-2 transition-all duration-300 sm:pl-4 sm:pr-2.5 ${
          scrolled ? "shadow-[0_24px_60px_-32px_rgba(0,0,0,0.95)]" : ""
        }`}
      >
        <Link
          to="/"
          aria-label="KrishiMitra AI — home"
          className="flex items-center gap-2.5"
        >
          <span className="relative grid size-9 place-items-center rounded-full bg-emerald-300/15 ring-1 ring-emerald-300/45">
            <Leaf className="size-4 text-emerald-300" aria-hidden="true" />
            <span className="absolute -right-1 -top-1 grid size-4 place-items-center rounded-full bg-emerald-300 text-[7px] font-bold leading-none text-[#04120c]">
              AI
            </span>
          </span>
          <span className="leading-none">
            <span className="block text-[13px] font-semibold tracking-tight text-white">
              KrishiMitra AI
            </span>
            <span className="mt-1 hidden text-[7.5px] font-medium uppercase tracking-[0.24em] text-emerald-100/60 sm:block">
              Smart Agriculture Assistant
            </span>
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-3.5 py-2 text-[11.5px] font-medium tracking-wide text-white/70 transition-colors hover:bg-white/5 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-300"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2 sm:flex">
          <InstallAppButton />
          <Link
            to={accountHref}
            className="liquid-glass liquid-glass--tint relative inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[11.5px] font-medium text-white/85 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-300"
          >
            <LogIn className="size-3.5" aria-hidden="true" />
            {accountLabel}
          </Link>
          <Link
            to="/dashboard"
            className="inline-flex items-center gap-1.5 rounded-full bg-emerald-300 px-4 py-2 text-[11.5px] font-semibold text-[#04120c] shadow-[0_10px_30px_-14px_rgba(52,211,153,0.9)] transition-colors hover:bg-emerald-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-100"
          >
            Explore Platform
            <ArrowRight className="size-3.5" aria-hidden="true" />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="km-mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className="liquid-glass liquid-glass--tint relative grid size-9 place-items-center rounded-full text-white/85 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-300 md:hidden"
        >
          {open ? (
            <X className="size-4" aria-hidden="true" />
          ) : (
            <Menu className="size-4" aria-hidden="true" />
          )}
        </button>
      </div>

      {open && (
        <div
          id="km-mobile-menu"
          className="liquid-glass liquid-glass--deep relative mx-auto mt-2 max-w-6xl rounded-3xl p-3 md:hidden"
        >
          <nav aria-label="Mobile" className="flex flex-col">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-2xl px-4 py-3 text-sm font-medium text-white/80 transition-colors hover:bg-white/5 hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-2 grid gap-2 border-t border-white/10 pt-3">
            <InstallAppButton block />
            <Link
              to={accountHref}
              onClick={() => setOpen(false)}
              className="liquid-glass liquid-glass--tint relative flex items-center justify-center gap-2 rounded-full px-4 py-3 text-sm font-medium text-white"
            >
              <LogIn className="size-4" aria-hidden="true" />
              {accountLabel}
            </Link>
            <Link
              to="/dashboard"
              onClick={() => setOpen(false)}
              className="flex items-center justify-center gap-2 rounded-full bg-emerald-300 px-4 py-3 text-sm font-semibold text-[#04120c]"
            >
              Explore Platform
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
