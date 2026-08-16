import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useRouterState } from "@tanstack/react-router";
import { X } from "lucide-react";
import { notifySignup } from "@/lib/newsletter.functions";

const KEY = "airone-list-dismissed";

/** Delayed, once-per-visitor newsletter invitation. */
export function NewsletterPopup() {
  const [open, setOpen] = useState(false);
  const [done, setDone] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  // Never interrupt a payment or admin workflow in progress.
  const suppressed = pathname.startsWith("/checkout") || pathname.startsWith("/cart") || pathname.startsWith("/admin");

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.localStorage.getItem(KEY)) return;
    const t = setTimeout(() => setOpen(true), 12000);
    return () => clearTimeout(t);
  }, []);


  const dismiss = () => {
    setOpen(false);
    try {
      window.localStorage.setItem(KEY, "1");
    } catch {
      /* ignore */
    }
  };

  return (
    <AnimatePresence>
      {open && !suppressed && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[60] flex items-end justify-center bg-ink/60 p-0 backdrop-blur-sm sm:items-center sm:p-6"
          onClick={dismiss}
        >
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 40, opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[520px] bg-noir px-7 py-12 text-bone sm:px-12"
            style={{ borderTop: "1px solid var(--champagne)" }}
          >
            <button
              onClick={dismiss}
              aria-label="Close"
              className="absolute right-5 top-5 text-bone/60 transition-colors hover:text-champagne"
            >
              <X size={18} strokeWidth={1.25} />
            </button>

            {done ? (
              <div className="text-center">
                <p className="eyebrow mb-5" style={{ color: "var(--champagne-light)" }}>
                  You&apos;re on the list
                </p>
                <p className="font-display italic" style={{ fontSize: 30 }}>
                  Welcome to Aironé.
                </p>
              </div>
            ) : (
              <>
                <p className="eyebrow mb-5" style={{ color: "var(--champagne-light)" }}>
                  The Aironé List
                </p>
                <h2 className="font-display leading-[1.05]" style={{ fontSize: "clamp(28px, 7vw, 40px)" }}>
                  Two emails a month.<br />
                  <em className="italic">Nothing more.</em>
                </h2>
                <p className="mt-5 text-bone/70" style={{ fontSize: 14, lineHeight: 1.7 }}>
                  First access to new fragrances and systems, restock alerts on No. 1–4, and
                  subscriber-only offers. Unsubscribe any time.
                </p>
                <form
                  className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-end"
                  onSubmit={(e) => {
                    e.preventDefault();
                    const email = new FormData(e.currentTarget).get("email");
                    setDone(true);
                    if (typeof email === "string" && email) {
                      void notifySignup({
                        data: { email, source: "newsletter popup" },
                      }).catch(() => {
                        /* notification is best-effort */
                      });
                    }
                    try {
                      window.localStorage.setItem(KEY, "1");
                    } catch {
                      /* ignore */
                    }
                    setTimeout(() => setOpen(false), 1800);
                  }}
                >
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="your email address"
                    aria-label="Email address"
                    className="h-12 flex-1 border-b border-bone/30 bg-transparent text-bone outline-none placeholder:text-bone/40 focus:border-champagne"
                    style={{ fontSize: 15 }}
                  />

                  <button
                    type="submit"
                    className="h-12 px-7 uppercase text-noir transition-all hover:brightness-110"
                    style={{
                      background: "var(--gradient-gold-soft)",
                      fontSize: 11,
                      letterSpacing: "0.22em",
                    }}
                  >
                    Sign up
                  </button>
                </form>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
