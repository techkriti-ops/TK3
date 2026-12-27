import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, BellRing, ExternalLink, X } from "lucide-react";
import { usePublicAnnouncements } from "@/hooks/usePublicCatalog";
import { Badge } from "@/components/ui/badge";

interface NoticeItem {
  id: string;
  title: string;
  body: string;
  imageUrl?: string | null;
  severity: string;
}

export function NoticeMarqueeRibbon({ fallbackText }: { fallbackText?: string | null }) {
  const { data: notices = [] } = usePublicAnnouncements();
  const [selectedNotice, setSelectedNotice] = useState<NoticeItem | null>(null);

  const items: NoticeItem[] =
    notices.length > 0
      ? notices
      : fallbackText?.trim()
        ? [
            {
              id: "site-announcement",
              title: fallbackText.trim(),
              body: fallbackText.trim(),
              severity: "info",
            },
          ]
        : [];

  if (items.length === 0) return null;

  // Duplicate items for seamless continuous marquee loop
  const looped = [...items, ...items];

  return (
    <>
      <div
        role="region"
        aria-label="Important Notices"
        className="mx-auto mb-4 w-full max-w-2xl overflow-hidden rounded-full border border-primary/40 bg-card/85 shadow-[0_0_24px_-8px_hsl(var(--primary)/0.4)] backdrop-blur-md"
      >
        <div className="flex items-center">
          <div className="z-10 flex shrink-0 items-center gap-1.5 bg-primary px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-primary-foreground sm:px-3.5 sm:text-xs">
            <BellRing className="h-3.5 w-3.5 animate-pulse" aria-hidden="true" />
            <span>Notice</span>
          </div>

          <div className="relative flex-1 overflow-hidden py-1.5">
            <div className="tk-marquee-track flex w-max items-center gap-6 px-3 hover:[animation-play-state:paused]">
              {looped.map((item, idx) => (
                <button
                  key={`${item.id}-${idx}`}
                  type="button"
                  onClick={() => setSelectedNotice(item)}
                  className="inline-flex shrink-0 items-center gap-2 text-xs font-medium text-foreground transition hover:text-primary sm:text-sm"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
                  <span className="whitespace-nowrap">{item.title}</span>
                  <span className="inline-flex items-center gap-0.5 text-[11px] font-semibold text-primary underline underline-offset-2">
                    View <ExternalLink className="h-3 w-3" />
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {selectedNotice && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
            onClick={() => setSelectedNotice(null)}
            role="dialog"
            aria-modal="true"
            aria-label="Important Notice Details"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 10 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[90dvh] w-full max-w-lg overflow-y-auto rounded-2xl border border-primary/35 bg-card p-5 text-left shadow-2xl sm:p-6"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="border-primary/40 text-primary capitalize">
                    {selectedNotice.severity || "Notice"}
                  </Badge>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedNotice(null)}
                  aria-label="Close notice"
                  className="rounded-lg p-1 text-muted-foreground hover:bg-muted hover:text-foreground"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <h3 className="font-display mt-3 text-lg font-bold text-foreground">
                {selectedNotice.title}
              </h3>
              {selectedNotice.imageUrl && (
                <div className="mt-3 space-y-1.5">
                  <img
                    src={selectedNotice.imageUrl}
                    alt={selectedNotice.title}
                    className="max-h-[62dvh] w-full rounded-xl border border-border bg-black/15 object-contain"
                  />
                  <div className="text-right">
                    <a
                      href={selectedNotice.imageUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[11px] font-medium text-primary hover:underline"
                    >
                      Open full image <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              )}
              <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-muted-foreground">
                {selectedNotice.body}
              </p>

              <div className="mt-5 flex flex-wrap items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedNotice(null)}
                  className="rounded-xl border border-border px-4 py-2 text-xs font-medium text-muted-foreground hover:text-foreground"
                >
                  Close
                </button>
                <Link
                  to="/events"
                  onClick={() => setSelectedNotice(null)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground hover:opacity-90"
                >
                  Explore Events <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
