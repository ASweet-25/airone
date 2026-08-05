import { createFileRoute, Link } from "@tanstack/react-router";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { EditorialHeader } from "@/components/layout/EditorialHeader";

export const Route = createFileRoute("/story")({
  head: () => ({
    meta: [
      { title: "Our Story — AIRONÉ" },
      { name: "description", content: "Aironé began in real estate — with the discovery that people always remembered the house that smelled good. Today we scent homes and businesses." },
      { property: "og:title", content: "Our Story — AIRONÉ" },
      { property: "og:description", content: "From flipped houses to hotel lobbies: how Aironé became a scenting house." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: StoryPage,
});

const CHAPTERS = [
  {
    n: "01",
    title: "The Discovery",
    body: [
      "Aironé began in an unexpected place — real estate. As a home flipper, I spent years walking through properties that were staged beautifully but felt forgettable once you left.",
      "That's when I realized scent wasn't just an accessory — it was a memory trigger. I began using scent intentionally in the homes I flipped, not to mask anything, but to create an experience people could feel the moment they walked in.",
      "The result was simple but powerful: homes stood out, showings felt different, and people remembered the space long after they left.",
    ],
  },
  {
    n: "02",
    title: "The Evolution",
    body: [
      "What started as a tool for real estate quickly grew into something more. Business owners began asking how they could create that same feeling in their spaces — places where first impressions, comfort, and atmosphere matter.",
      "Over time, Aironé naturally expanded into commercial scenting, helping businesses shape how their space feels, not just how it looks.",
    ],
  },
  {
    n: "03",
    title: "The Mission",
    body: [
      "More recently, we've brought that same approach into residential spaces — helping people experience what intentional scent can do in their own homes.",
      "At its core, Aironé isn't about selling diffusers. It's about helping spaces leave a lasting impression.",
    ],
  },
];

function StoryPage() {
  return (
    <div className="bg-bone min-h-screen">
      <Header />
      <EditorialHeader
        eyebrow="Our Story"
        title="The art of ambient luxury."
        description="At Aironé, we believe fragrance is the invisible architecture of memory and emotion. Every system we make is the meeting point of precision engineering and sensory artistry."
      />

      <section className="py-24 lg:py-32">
        <div className="mx-auto max-w-[840px] px-6 lg:px-10">
          <blockquote className="font-display italic text-ink border-l border-champagne pl-8" style={{ fontSize: "clamp(24px, 3vw, 34px)", lineHeight: 1.35 }}>
            “People might not remember the address, the roof condition, or the layout… but they
            always remembered the house that smelled good.”
          </blockquote>

          <div className="mt-20 space-y-20">
            {CHAPTERS.map((c) => (
              <article key={c.n} className="grid grid-cols-1 sm:grid-cols-[80px_1fr] gap-6 sm:gap-10">
                <span className="font-display text-champagne leading-none" style={{ fontSize: 44 }}>
                  {c.n}
                </span>
                <div>
                  <h2 className="font-display text-ink leading-tight" style={{ fontSize: 30 }}>
                    {c.title}
                  </h2>
                  <div className="mt-5 space-y-4 text-smoke" style={{ fontSize: 15, lineHeight: 1.8 }}>
                    {c.body.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ivory py-24 lg:py-32 border-t border-ash">
        <div className="mx-auto max-w-[840px] px-6 lg:px-10 text-center">
          <p className="eyebrow mb-6">Our Philosophy</p>
          <h2 className="font-display text-ink leading-[1.05]" style={{ fontSize: "clamp(32px, 4vw, 48px)" }}>
            Crafted for those who <em className="italic">understand true luxury.</em>
          </h2>
          <p className="mt-8 text-smoke max-w-[620px] mx-auto" style={{ fontSize: 15, lineHeight: 1.8 }}>
            True luxury isn't only seen — it's felt. Every Aironé system is built for silent
            operation, consistent diffusion, and seamless integration into the most discerning
            environments. Homes. Businesses. Anywhere experience matters.
          </p>
          <div className="mt-14 grid grid-cols-2 sm:grid-cols-4 gap-8 text-ink">
            {[
              { k: "4", v: "Signature Fragrances" },
              { k: "4", v: "Diffusion Systems" },
              { k: "100%", v: "Premium Materials" },
              { k: "1 Yr", v: "Full Warranty" },
            ].map((s) => (
              <div key={s.v}>
                <p className="font-display" style={{ fontSize: 38 }}>{s.k}</p>
                <p className="uppercase text-smoke mt-2" style={{ fontSize: 10, letterSpacing: "0.2em" }}>
                  {s.v}
                </p>
              </div>
            ))}
          </div>
          <Link
            to="/collections/signature"
            className="mt-14 inline-block px-9 py-4 text-noir uppercase"
            style={{ background: "var(--gradient-gold-soft)", fontSize: 12, letterSpacing: "0.24em" }}
          >
            View the collection
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
