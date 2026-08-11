import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { EditorialHeader } from "@/components/layout/EditorialHeader";
import { ProductCard } from "@/components/product/ProductCard";
import { getProduct, getProductsByCategory } from "@/lib/mock-data";

export const Route = createFileRoute("/scent-quiz")({
  head: () => ({
    meta: [
      { title: "Scent Quiz — AIRONÉ" },
      { name: "description", content: "Three questions to find the Aironé fragrance and diffusion system that suit your space." },
      { property: "og:title", content: "Scent Quiz — AIRONÉ" },
      { property: "og:description", content: "Answer three questions and we'll match your fragrance and system." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: QuizPage,
});

type Answer = { label: string; sub: string; scores: Record<string, number>; system?: "small" | "large" };

const QUESTIONS: { id: string; question: string; options: Answer[] }[] = [
  {
    id: "space",
    question: "Which room are you scenting first?",
    options: [
      { label: "Entryway or living room", sub: "The first impression", scores: { "airone-no-1": 3, "airone-no-3": 1 }, system: "large" },
      { label: "Office or library", sub: "Focus and quiet", scores: { "airone-no-2": 3 }, system: "small" },
      { label: "Bedroom or primary suite", sub: "Wind-down", scores: { "airone-no-3": 2, "airone-no-2": 1 }, system: "small" },
      { label: "Bathroom or guest space", sub: "Fresh and clean", scores: { "airone-no-4": 3 }, system: "small" },
    ],
  },
  {
    id: "mood",
    question: "How should the room feel when someone walks in?",
    options: [
      { label: "Polished and modern", sub: "Boutique hotel energy", scores: { "airone-no-1": 3 } },
      { label: "Warm and grounded", sub: "Woods, leather, calm", scores: { "airone-no-2": 3 } },
      { label: "Rich and memorable", sub: "The one guests ask about", scores: { "airone-no-3": 3 } },
      { label: "Light and airy", sub: "Coastal and relaxed", scores: { "airone-no-4": 3 } },
    ],
  },
  {
    id: "scale",
    question: "How much space needs to be covered?",
    options: [
      { label: "A single room", sub: "Up to 800 sq ft", scores: {}, system: "small" },
      { label: "A few connected rooms", sub: "Open concept living", scores: {}, system: "small" },
      { label: "The whole home", sub: "Through the HVAC", scores: {}, system: "large" },
      { label: "A lobby or large estate", sub: "Commercial scale", scores: {}, system: "large" },
    ],
  },
];

function QuizPage() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answer[]>([]);

  const done = step >= QUESTIONS.length;

  const choose = (a: Answer) => {
    setAnswers((prev) => [...prev.slice(0, step), a]);
    setStep(step + 1);
  };

  const reset = () => {
    setAnswers([]);
    setStep(0);
  };

  // Tally the fragrance scores and decide the system scale.
  const totals: Record<string, number> = {};
  answers.forEach((a) => {
    Object.entries(a.scores).forEach(([slug, n]) => {
      totals[slug] = (totals[slug] ?? 0) + n;
    });
  });
  const fragrances = getProductsByCategory("tracks");
  const bestSlug = Object.entries(totals).sort((a, b) => b[1] - a[1])[0]?.[0] ?? fragrances[0]?.slug;
  const match = getProduct(bestSlug);
  const largeVotes = answers.filter((a) => a.system === "large").length;
  const smallVotes = answers.filter((a) => a.system === "small").length;
  const large = largeVotes > smallVotes;
  const systemSlugs = large ? ["airone-home", "airone-estate"] : ["airone-essential", "airone-studio"];
  const systems = systemSlugs.map((s) => getProduct(s)!).filter(Boolean);
  const bottle = large ? "16 oz" : "8 oz";

  return (
    <div className="bg-bone min-h-screen">
      <Header />
      <EditorialHeader
        eyebrow="Find Your Scent"
        title="Three questions."
        description="Tell us about the room, the mood, and the scale — we'll match the fragrance and the system that carries it."
      />

      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-[840px] px-6 lg:px-10">
          {!done ? (
            <div>
              <div className="flex items-center gap-3 mb-10">
                {QUESTIONS.map((_, i) => (
                  <span
                    key={i}
                    className={`h-px flex-1 ${i <= step ? "bg-champagne" : "bg-ash"}`}
                  />
                ))}
                <span className="uppercase text-smoke shrink-0" style={{ fontSize: 10, letterSpacing: "0.2em" }}>
                  {step + 1} / {QUESTIONS.length}
                </span>
              </div>

              <h2 className="font-display text-ink leading-tight" style={{ fontSize: "clamp(28px, 4vw, 44px)" }}>
                {QUESTIONS[step].question}
              </h2>

              <div className="mt-10 grid sm:grid-cols-2 gap-4">
                {QUESTIONS[step].options.map((o) => (
                  <button
                    key={o.label}
                    onClick={() => choose(o)}
                    className="text-left border border-ash hover:border-ink bg-ivory hover:bg-bone transition-colors px-6 py-6"
                  >
                    <span className="font-display text-ink block" style={{ fontSize: 20 }}>
                      {o.label}
                    </span>
                    <span className="text-smoke block mt-1" style={{ fontSize: 13 }}>
                      {o.sub}
                    </span>
                  </button>
                ))}
              </div>

              {step > 0 && (
                <button
                  onClick={() => setStep(step - 1)}
                  className="mt-10 link-champagne text-smoke hover:text-ink uppercase"
                  style={{ fontSize: 11, letterSpacing: "0.2em" }}
                >
                  ← Back
                </button>
              )}
            </div>
          ) : (
            <div>
              <p className="eyebrow mb-5">Your Match</p>
              <h2 className="font-display text-ink leading-tight" style={{ fontSize: "clamp(30px, 4.5vw, 52px)" }}>
                {match?.name} — <em className="italic">{match?.tagline}</em>
              </h2>
              <p className="mt-5 text-smoke max-w-[560px]" style={{ fontSize: 15, lineHeight: 1.8 }}>
                {match?.longDescription}
              </p>
              <p className="mt-4 text-ink" style={{ fontSize: 14 }}>
                Recommended refill volume: <strong>{bottle}</strong>

              </p>

              <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 gap-4 lg:gap-8">
                {match && <ProductCard product={match} />}
              </div>

              <div className="mt-16">
                <p className="eyebrow mb-3">Carry it with</p>
                <p className="text-smoke mb-8" style={{ fontSize: 14 }}>
                  Systems sized for your space — each has a built-in container that takes the {bottle} refill.
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 lg:gap-8">
                  {systems.map((s) => (
                    <ProductCard key={s.slug} product={s} />
                  ))}
                </div>
              </div>

              <div className="mt-14 flex flex-wrap items-center gap-8">
                <button
                  onClick={reset}
                  className="link-champagne text-ink hover:text-champagne uppercase"
                  style={{ fontSize: 11, letterSpacing: "0.2em" }}
                >
                  Retake the quiz
                </button>
                <Link
                  to="/collections/signature"
                  className="link-champagne text-ink hover:text-champagne uppercase"
                  style={{ fontSize: 11, letterSpacing: "0.2em" }}
                >
                  See all four fragrances →
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}
