import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";

const POSTER_DISMISSED_KEY = "tk3_launch_poster_dismissed";

export function LaunchPosterModal() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      if (typeof window === "undefined") return;
      if (window.sessionStorage.getItem(POSTER_DISMISSED_KEY) !== "1") {
        setOpen(true);
      }
    } catch {
      setOpen(true);
    }
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        dismiss();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const dismiss = () => {
    setOpen(false);
    try {
      if (typeof window !== "undefined") {
        window.sessionStorage.setItem(POSTER_DISMISSED_KEY, "1");
      }
    } catch {
      // ignore storage errors
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-[95] flex items-center justify-center bg-black/80 p-3 backdrop-blur-md sm:p-6"
          onClick={dismiss}
          role="dialog"
          aria-modal="true"
          aria-label="Techकृति 3.0 Official Poster"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 10 }}
            transition={{ type: "spring", stiffness: 260, damping: 24 }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[90dvh] max-w-[94vw] flex-col items-center sm:max-w-lg"
          >
            <button
              type="button"
              onClick={dismiss}
              aria-label="Close poster"
              className="absolute -right-2 -top-2 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-slate-950/90 text-white shadow-xl transition hover:scale-105 hover:bg-primary hover:text-primary-foreground sm:-right-3 sm:-top-3"
            >
              <X className="h-5 w-5" />
            </button>

            <img
              src="/img/techkriti-launch-poster.jpg"
              alt="Techकृति 3.0 — Kashi Institute of Technology, Varanasi"
              className="max-h-[82dvh] w-auto rounded-2xl border border-primary/40 object-contain shadow-[0_0_50px_-10px_rgba(56,189,248,0.5)]"
            />

            <button
              type="button"
              onClick={dismiss}
              className="mt-3 rounded-full border border-white/25 bg-slate-900/90 px-5 py-2 text-xs font-semibold text-white shadow-md backdrop-blur transition hover:bg-primary hover:text-primary-foreground"
            >
              Close &amp; Continue to Website
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
