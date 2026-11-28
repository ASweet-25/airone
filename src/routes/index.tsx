import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ProductCard } from "@/components/product/ProductCard";
import { getProductsByCategory } from "@/lib/mock-data";
import { SwipeRow } from "@/components/ui/SwipeRow";
import { notifySignup } from "@/lib/newsletter.functions";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "AIRONÉ — Signature Fragrance & Scent Systems" },
      { name: "description", content: "Shop Aironé Signature fragrance refills No. 1–4 and the diffusion systems — Essential, Studio, Home, and Estate — engineered to carry them." },
      { property: "og:title", content: "AIRONÉ — Signature Fragrance & Scent Systems" },
      { property: "og:description", content: "Signature fragrances and the diffusion systems engineered to carry them." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

const fadeUp = {
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
};

function HomePage() {
  const signature = getProductsByCategory("tracks");
  const system = getProductsByCategory("diffusers");

  const heroProduct = signature[0];

  return (
    <div className="bg-bone min-h-screen">
      <Header transparentOnTop />

      {/* 1. HERO */}
      <section className="relative bg-noir text-bone overflow-hidden min-h-[520px] lg:min-h-[calc(100vh-120px)] flex items-center">
        <div className="absolute inset-0 opacity-30 pointer-events-none">
          <div className="absolute -top-1/3 -left-1/4 w-[800px] h-[800px] rounded-full blur-3xl" style={{ background: "radial-gradient(circle, var(--champagne-deep), transparent 70%)" }} />
          <div className="absolute -bottom-1/3 -right-1/4 w-[700px] h-[700px] rounded-full blur-3xl" style={{ background: "radial-gradient(circle, var(--ember), transparent 70%)" }} />
        </div>
        <div className="hairline-gold absolute top-0 left-0 right-0" />
        <div className="hairline-gold absolute bottom-0 left-0 right-0" />

        <div className="relative mx-auto max-w-[1280px] w-full px-6 lg:px-10 py-20 lg:py-32 grid lg:grid-cols-[1.2fr_0.8fr] gap-16 items-center">
          <motion.div {...fadeUp} className="min-w-0">
            <p className="eyebrow mb-6 lg:mb-10 flex items-center gap-3" style={{ color: "var(--champagne-light)" }}>
              <span className="inline-block w-8 h-px bg-champagne shrink-0" />
              Aironé Signature
            </p>
            <h1 className="font-display leading-[0.92]" style={{ fontSize: "clamp(46px, 10vw, 152px)", color: "var(--champagne-light)" }}>
              <span className="shimmer-gold">The art of</span><br />
              <em className="italic font-normal shimmer-gold">subtle luxury.</em>
            </h1>
            <p className="mt-6 lg:mt-12 text-bone/70 max-w-[480px]" style={{ fontSize: 16, lineHeight: 1.7 }}>
              Four signature fragrance refills and the diffusion systems engineered to carry them — from personal spaces to whole-home HVAC.
            </p>
            <div className="mt-9 lg:mt-14 flex flex-col sm:flex-row items-start sm:items-center gap-6 sm:gap-8">
              <Link
                to="/collections/signature"
                className="group relative inline-flex items-center gap-3 px-9 py-4 text-noir overflow-hidden transition-all duration-500 hover:brightness-110"
                style={{ background: "var(--gradient-gold-soft)", fontSize: 12, letterSpacing: "0.24em", textTransform: "uppercase", boxShadow: "0 12px 40px -12px var(--champagne-deep)" }}
              >
                <span className="relative z-10">Shop the Signature Line</span>
                <span className="relative z-10 transition-transform duration-500 group-hover:translate-x-1">→</span>
              </Link>
              <Link
                to="/collections/diffusers"
                className="link-champagne text-bone/80 hover:text-champagne-light"
                style={{ fontSize: 12, letterSpacing: "0.08em", textTransform: "uppercase" }}
              >
                Explore The System
              </Link>
            </div>
          </motion.div>

          {heroProduct && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
              className="relative hidden lg:flex items-center justify-center"
            >
              <div className="absolute inset-0 rounded-full blur-3xl opacity-40" style={{ background: "radial-gradient(circle, var(--champagne), transparent 65%)" }} />
              <div className="relative aspect-[3/4] w-full max-w-[520px] flex items-center justify-center p-6 bg-bone/[0.03] border border-champagne/20 backdrop-blur-sm float-slow">
                <img
                  src={heroProduct.image}
                  alt={heroProduct.name}
                  loading="eager"
                  className="w-full h-full object-contain"
                />
                <div className="absolute top-6 left-6 right-6 flex items-center justify-between uppercase" style={{ fontSize: 10, letterSpacing: "0.22em" }}>
                  <span className="text-champagne-light">The Signature</span>
                  <span className="text-bone/60">{heroProduct.name}</span>
                </div>
                <div className="absolute bottom-6 left-6 right-6 text-bone/60 italic font-display" style={{ fontSize: 13 }}>
                  {heroProduct.tagline}
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </section>

      {/* 2. SIGNATURE LINEUP */}
      <section className="py-24 lg:py-40 bg-bone border-t border-ash">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
          <motion.div {...fadeUp} className="flex items-end justify-between mb-16 gap-8 flex-wrap">
            <div className="max-w-[640px]">
              <p className="eyebrow mb-5">Aironé Signature</p>
              <h2 className="font-display text-ink leading-[1.02]" style={{ fontSize: "clamp(40px, 5.5vw, 72px)" }}>
                <em className="italic">The Signature Line.</em>
              </h2>
              <p className="mt-6 text-smoke" style={{ fontSize: 15, lineHeight: 1.7 }}>
                Four fragrances. Four atmospheres. Composed for the rooms that matter — from bright citrus to warm woods and coastal florals.
              </p>
            </div>
            <Link to="/collections/signature" className="link-champagne text-ink hover:text-champagne" style={{ fontSize: 12, letterSpacing: "0.08em", textTransform: "uppercase" }}>
              View all four →
            </Link>
          </motion.div>

          <SwipeRow columns={4}>
            {signature.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </SwipeRow>

        </div>
      </section>

      {/* 3. THE SYSTEM */}
      <section className="relative bg-noir text-bone py-24 lg:py-40 overflow-hidden">
        <div className="hairline-gold absolute top-0 left-0 right-0" />
        <div className="absolute inset-0 opacity-40 pointer-events-none" style={{ background: "radial-gradient(ellipse 60% 50% at 50% 0%, rgba(184,147,90,0.25), transparent 70%)" }} />
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10 relative">
          <motion.div {...fadeUp} className="mb-16 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 lg:gap-12">
            <div className="max-w-[640px]">
              <p className="eyebrow mb-5" style={{ color: "var(--champagne-light)" }}>The System</p>
              <h2 className="font-display leading-[1.02]" style={{ fontSize: "clamp(40px, 5.5vw, 72px)", color: "var(--champagne-light)" }}>
                <em className="italic">Engineered to carry the scent.</em>
              </h2>
              <p className="mt-6 text-bone/60" style={{ fontSize: 15, lineHeight: 1.7 }}>
                Four diffusion systems — Essential, Studio, Home, and Estate — designed for every scale, from a bedside table to a hotel lobby.
              </p>
            </div>
            <Link to="/collections/diffusers" className="link-champagne text-champagne-light hover:text-bone shrink-0 self-start lg:self-end lg:pb-1" style={{ fontSize: 12, letterSpacing: "0.08em", textTransform: "uppercase" }}>
              Explore the System →
            </Link>
          </motion.div>

          <SwipeRow columns={4}>
            {system.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </SwipeRow>

        </div>
      </section>

      {/* 4. Two lines editorial */}
      <section className="py-24 lg:py-40">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
          <motion.div {...fadeUp} className="mb-16 max-w-[640px]">
            <p className="eyebrow mb-5">Two lines · One house</p>
            <h2 className="font-display text-ink leading-[1.02]" style={{ fontSize: "clamp(40px, 5.5vw, 72px)" }}>
              Composed by mood,<br /><em className="italic">delivered by design.</em>
            </h2>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-6 lg:gap-8">
            {[
              {
                eyebrow: "Aironé Signature",
                title: "Signature",
                kicker: "No. 1 – No. 4",
                copy: "Signature fragrance refills for the Aironé system. Modern Luxury, Timeless Woods, Lasting Impression, and Coastal Retreat.",
                to: "/collections/signature",
                dark: true,
                image: signature[0]?.image,
              },
              {
                eyebrow: "The System",
                title: "System",
                kicker: "Essential · Studio · Home · Estate",
                copy: "Diffusion systems engineered to carry every Aironé fragrance refill at the right volume, from personal spaces to whole-home HVAC.",
                to: "/collections/diffusers",
                dark: false,
                image: system[0]?.image,
              },
            ].map((card, i) => (
              <motion.div key={card.title} {...fadeUp} transition={{ ...fadeUp.transition, delay: i * 0.08 }}>
                <Link
                  to={card.to}
                  className={`group block h-full min-h-[520px] border transition-all duration-500 hover:shadow-elevated relative overflow-hidden flex flex-col ${
                    card.dark
                      ? "bg-noir text-bone border-champagne/20 hover:border-champagne"
                      : "bg-ivory text-ink border-ash hover:border-ink"
                  }`}
                >
                  {card.dark && (
                    <div className="absolute -top-20 -right-20 w-[300px] h-[300px] rounded-full blur-3xl opacity-30 pointer-events-none" style={{ background: "radial-gradient(circle, var(--champagne), transparent 70%)" }} />
                  )}
                  <div className="relative flex-1 min-h-[240px] flex items-center justify-center p-6 overflow-hidden">
                    {card.image && (
                      <img
                        src={card.image}
                        alt={card.title}
                        loading="lazy"
                        className="max-h-[260px] w-auto max-w-[340px] object-contain transition-transform duration-700 group-hover:scale-[1.05]"
                      />
                    )}
                  </div>
                  <div className="relative p-8">
                    <p className="eyebrow mb-3" style={card.dark ? { color: "var(--champagne-light)" } : undefined}>
                      {card.eyebrow}
                    </p>
                    <h3 className="font-display leading-[1.02]" style={{ fontSize: "clamp(30px, 3.4vw, 48px)" }}>
                      <em className="italic font-normal">{card.kicker}.</em>
                    </h3>
                    <p className="mt-5 max-w-[380px]" style={{ fontSize: 14, lineHeight: 1.65, opacity: 0.75 }}>
                      {card.copy}
                    </p>
                    <span className="mt-6 inline-flex items-center gap-2 uppercase group-hover:gap-3 transition-all" style={{ fontSize: 11, letterSpacing: "0.22em" }}>
                      Enter <span>→</span>
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Newsletter */}
      <section className="bg-noir text-bone py-24 lg:py-40 relative overflow-hidden">
        <div className="hairline-gold absolute top-0 left-0 right-0" />
        <div className="absolute -bottom-1/2 left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full blur-3xl opacity-30 pointer-events-none" style={{ background: "radial-gradient(circle, var(--champagne), transparent 70%)" }} />
        <motion.div {...fadeUp} className="relative text-center px-6 max-w-[640px] mx-auto">
          <p className="eyebrow mb-8" style={{ color: "var(--champagne-light)" }}>The Aironé List</p>
          <h2 className="font-display leading-[1.05]" style={{ fontSize: "clamp(36px, 4.5vw, 56px)" }}>
            Join the <em className="italic shimmer-gold">Aironé list.</em>
          </h2>
          <p className="mt-6 text-bone/70 max-w-[520px] mx-auto" style={{ fontSize: 15, lineHeight: 1.8 }}>
            One email or two a month — no more. You&apos;ll get first access to new fragrances and
            systems, restock alerts on Aironé No. 1–4, subscriber-only offers, and short notes on
            how to scent a space well. Unsubscribe in one click, any time. We never share your email.
          </p>
          <form
            className="mt-10 lg:mt-12 flex flex-col sm:flex-row sm:items-end justify-center gap-5 sm:gap-6 max-w-[480px] mx-auto"
            onSubmit={(e) => {
              e.preventDefault();
              const email = new FormData(e.currentTarget).get("email");
              const form = e.currentTarget;
              if (typeof email === "string" && email) {
                void notifySignup({ data: { email, source: "homepage journal" } }).catch(() => {
                  /* best-effort */
                });
              }
              form.reset();
            }}
          >
            <input
              type="email"
              name="email"
              required
              placeholder="your email address"
              aria-label="Email address"
              className="flex-1 h-12 sm:h-auto bg-transparent border-b border-bone/30 focus:border-champagne outline-none pb-2 text-bone placeholder:text-bone/40 text-center sm:text-left"
              style={{ fontSize: 15 }}
            />
            <button
              type="submit"
              className="h-12 px-7 text-noir uppercase shrink-0 transition-all hover:brightness-110"
              style={{ fontSize: 12, letterSpacing: "0.18em", background: "var(--gradient-gold-soft)" }}
            >
              Sign me up
            </button>
          </form>

        </motion.div>
      </section>

      <Footer />
    </div>
  );
}

