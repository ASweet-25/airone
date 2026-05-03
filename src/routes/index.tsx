import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ProductCard } from "@/components/product/ProductCard";
import { products, journalArticles } from "@/lib/mock-data";
import heroImg from "@/assets/hero-main.jpg";
import diffusersImg from "@/assets/cat-diffusers.jpg";
import scentsImg from "@/assets/cat-scents.jpg";
import homebodyImg from "@/assets/cat-homebody.jpg";
import ritualImg from "@/assets/ritual.jpg";
import journal1 from "@/assets/journal-1.jpg";
import journal2 from "@/assets/journal-2.jpg";
import journal3 from "@/assets/journal-3.jpg";

export const Route = createFileRoute("/")({
  component: HomePage,
});

const journalImages: Record<string, string> = {
  "/journal-1": journal1,
  "/journal-2": journal2,
  "/journal-3": journal3,
};

const fadeUp = {
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
};

function HomePage() {
  const featured = products.slice(0, 4);
  const categoryTiles = [
    { eyebrow: "01 / Diffusers", title: "Diffusers", to: "/collections/diffusers" as const, img: diffusersImg },
    { eyebrow: "02 / Scents", title: "Scents", to: "/collections/scents" as const, img: scentsImg },
    { eyebrow: "03 / Home & Body", title: "Home & Body", to: "/collections/home-body" as const, img: homebodyImg },
  ];

  return (
    <div className="bg-bone min-h-screen">
      <Header transparentOnTop />

      {/* 1. Hero */}
      <section className="relative grid lg:grid-cols-2 min-h-[calc(100vh-120px)] overflow-hidden">
        <div className="relative bg-ivory order-2 lg:order-1 vignette overflow-hidden">
          <img src={heroImg} alt="Aironé fragrance" className="w-full h-full object-cover float-slow" />
          <div className="absolute inset-0 bg-gradient-to-tr from-noir/30 via-transparent to-champagne-light/15 mix-blend-multiply pointer-events-none" />
          <div className="absolute top-8 right-8 w-24 h-24 rounded-full opacity-60 blur-2xl" style={{ background: "var(--gradient-gold)" }} />
        </div>
        <div className="relative flex items-center px-6 lg:px-20 py-24 order-1 lg:order-2" style={{ background: "var(--gradient-bone)" }}>
          <div className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full opacity-30 blur-3xl pointer-events-none" style={{ background: "radial-gradient(circle, var(--champagne-light), transparent 70%)" }} />
          <motion.div {...fadeUp} className="max-w-[520px] relative">
            <p className="eyebrow mb-10 flex items-center gap-3">
              <span className="inline-block w-8 h-px bg-gold" />
              Spring Edition · 2026
            </p>
            <h1
              className="font-display text-ink leading-[0.92]"
              style={{ fontSize: "clamp(56px, 10vw, 120px)" }}
            >
              The art of <em className="italic font-normal shimmer-gold">subtle</em> luxury.
            </h1>
            <p className="mt-10 text-smoke max-w-[360px]" style={{ fontSize: 16, lineHeight: 1.7 }}>
              Diffusers, oils, and candles for spaces that speak softly.
            </p>
            <div className="mt-12 flex items-center gap-8">
              <Link
                to="/collections"
                className="group relative inline-flex items-center gap-3 px-8 py-4 bg-noir text-bone overflow-hidden transition-all duration-500 hover:shadow-gold-glow"
                style={{ fontSize: 12, letterSpacing: "0.22em", textTransform: "uppercase" }}
              >
                <span className="relative z-10">Shop the collection</span>
                <span className="relative z-10 transition-transform duration-500 group-hover:translate-x-1">→</span>
                <span className="absolute inset-0 bg-gold opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <span className="absolute inset-0 group-hover:[mix-blend-mode:multiply]" />
              </Link>
              <Link
                to="/scent-quiz"
                className="link-champagne text-ink"
                style={{ fontSize: 12, letterSpacing: "0.18em", textTransform: "uppercase" }}
              >
                Find your scent
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. Values strip */}
      <section className="relative bg-noir overflow-hidden">
        <div className="hairline-gold absolute top-0 left-0 right-0" />
        <div className="hairline-gold absolute bottom-0 left-0 right-0" />
        <div className="mx-auto max-w-[1280px] px-6 py-6 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-0 text-center uppercase" style={{ fontSize: 11, letterSpacing: "0.22em" }}>
          <span className="text-bone/85">Hand-poured fragrance</span>
          <span className="hidden sm:inline mx-8 text-champagne-light">◆</span>
          <span className="text-bone/85">Crafted in small batches</span>
          <span className="hidden sm:inline mx-8 text-champagne-light">◆</span>
          <span className="text-bone/85">Considered design</span>
        </div>
      </section>

      {/* 3. Three pillar grid */}
      <section className="py-24 lg:py-40">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10 grid md:grid-cols-3 gap-6 lg:gap-8">
          {categoryTiles.map((t, i) => (
            <motion.div key={t.to} {...fadeUp} transition={{ ...fadeUp.transition, delay: i * 0.08 }}>
              <Link to={t.to} className="group block aspect-square relative overflow-hidden bg-ivory">
                <img
                  src={t.img}
                  alt={t.title}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-[600ms] ease-out group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-ink/0 via-ink/0 to-ink/30" />
                <p className="absolute top-6 left-6 text-bone uppercase" style={{ fontSize: 11, letterSpacing: "0.18em" }}>
                  {t.eyebrow}
                </p>
                <h3
                  className="absolute bottom-6 left-6 font-display text-bone leading-none inline-block"
                  style={{ fontSize: 48 }}
                >
                  <span
                    style={{
                      backgroundImage: "linear-gradient(var(--champagne), var(--champagne))",
                      backgroundSize: "0% 1px",
                      backgroundRepeat: "no-repeat",
                      backgroundPosition: "0 100%",
                      transition: "background-size 400ms ease-out",
                    }}
                    className="group-hover:[background-size:100%_1px] pb-1"
                  >
                    {t.title}
                  </span>
                </h3>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 4. Featured products */}
      <section className="py-24 lg:py-40 bg-ivory">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
          <motion.div {...fadeUp} className="flex items-end justify-between mb-16 gap-8 flex-wrap">
            <div>
              <p className="eyebrow mb-5">The House</p>
              <h2 className="font-display text-ink leading-none" style={{ fontSize: "clamp(40px, 5vw, 64px)" }}>
                Quietly considered.
              </h2>
            </div>
            <Link to="/collections" className="link-champagne text-ink" style={{ fontSize: 13 }}>
              View all →
            </Link>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {featured.map((p, i) => (
              <motion.div key={p.slug} {...fadeUp} transition={{ ...fadeUp.transition, delay: i * 0.08 }}>
                <ProductCard product={p} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Editorial split — The Ritual */}
      <section className="py-24 lg:py-40">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10 grid md:grid-cols-2 gap-12 lg:gap-24 items-center">
          <motion.div {...fadeUp} className="aspect-[4/5] bg-ivory overflow-hidden">
            <img src={ritualImg} alt="The ritual" loading="lazy" className="w-full h-full object-cover" />
          </motion.div>
          <motion.div {...fadeUp} className="max-w-[480px]">
            <p className="eyebrow mb-8">The Ritual</p>
            <h2 className="font-display text-ink leading-[1.05]" style={{ fontSize: "clamp(36px, 4.5vw, 56px)" }}>
              Scent as architecture.
            </h2>
            <p className="mt-8 text-smoke" style={{ fontSize: 16, lineHeight: 1.7 }}>
              We approach fragrance the way an architect approaches a room — by what is taken away. Each
              composition begins with a single note, then is reduced until only what is essential remains.
            </p>
            <p className="mt-5 text-smoke" style={{ fontSize: 16, lineHeight: 1.7 }}>
              The result is a fragrance that does not announce itself. It simply changes the air.
            </p>
            <div className="mt-12 mb-12 relative">
              <div className="hairline-gold mb-10" />
              <span className="absolute -left-2 -top-2 font-display text-7xl text-champagne/30 leading-none select-none">"</span>
              <p className="font-display italic text-ink pl-6" style={{ fontSize: 34, lineHeight: 1.3 }}>
                What you leave out is what makes it sing.
              </p>
              <div className="hairline-gold mt-10" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* 6. Quiz teaser */}
      <section className="relative bg-noir py-32 lg:py-48 overflow-hidden">
        <div className="absolute inset-0 opacity-40 pointer-events-none" style={{ background: "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(184,147,90,0.35), transparent 70%)" }} />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-px" style={{ background: "linear-gradient(90deg, transparent, var(--champagne), transparent)" }} />
        <motion.div {...fadeUp} className="relative text-center px-6">
          <p className="mb-8 uppercase" style={{ fontSize: 11, letterSpacing: "0.22em", color: "var(--champagne-light)" }}>◆ Find Your Scent ◆</p>
          <h2 className="font-display text-bone leading-[1.05] max-w-[900px] mx-auto" style={{ fontSize: "clamp(40px, 6vw, 72px)" }}>
            What does your space <em className="italic shimmer-gold">want to feel like?</em>
          </h2>
          <p className="mt-10 text-bone/70 max-w-[460px] mx-auto" style={{ fontSize: 15, lineHeight: 1.7 }}>
            A short series of questions, calibrated by our perfumers, to find the composition that suits you.
          </p>
          <Link
            to="/scent-quiz"
            className="group mt-14 inline-flex items-center gap-3 px-10 py-4 border border-champagne/60 text-champagne-light hover:bg-gold hover:text-ink hover:border-transparent transition-all duration-500"
            style={{ fontSize: 12, letterSpacing: "0.22em", textTransform: "uppercase" }}
          >
            Take the quiz · 90 seconds
            <span className="transition-transform duration-500 group-hover:translate-x-1">→</span>
          </Link>
        </motion.div>
      </section>

      {/* 7. Journal teaser */}
      <section className="py-24 lg:py-40">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
          <motion.div {...fadeUp} className="flex items-end justify-between mb-16">
            <div>
              <p className="eyebrow mb-5">Journal</p>
              <h2 className="font-display text-ink leading-none" style={{ fontSize: "clamp(36px, 4.5vw, 56px)" }}>
                Letters on scent.
              </h2>
            </div>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
            {journalArticles.map((a, i) => (
              <motion.div key={a.slug} {...fadeUp} transition={{ ...fadeUp.transition, delay: i * 0.08 }}>
                <Link to="/journal/$slug" params={{ slug: a.slug }} className="group block">
                  <div className="aspect-[4/5] overflow-hidden bg-ivory">
                    <img
                      src={journalImages[a.image]}
                      alt={a.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-[600ms] ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                  <p className="text-smoke mt-6" style={{ fontSize: 11, letterSpacing: "0.05em" }}>
                    {a.date}
                  </p>
                  <h3 className="font-display text-ink mt-3" style={{ fontSize: 24 }}>
                    {a.title}
                  </h3>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Newsletter */}
      <section className="bg-bone py-24 lg:py-40">
        <motion.div {...fadeUp} className="text-center px-6 max-w-[640px] mx-auto">
          <p className="eyebrow mb-8">The Journal</p>
          <h2 className="font-display text-ink leading-[1.05]" style={{ fontSize: "clamp(36px, 4.5vw, 48px)" }}>
            Letters on scent.
          </h2>
          <p className="mt-6 text-smoke" style={{ fontSize: 14, lineHeight: 1.7 }}>
            Quiet dispatches from the studio. New releases first.
          </p>
          <form className="mt-12 flex items-end justify-center gap-6 max-w-[480px] mx-auto" onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              placeholder="your email"
              className="flex-1 bg-transparent border-b border-ink/40 focus:border-champagne outline-none pb-2 text-ink placeholder:text-smoke"
              style={{ fontSize: 15 }}
            />
            <button
              type="submit"
              className="text-ink hover:text-champagne uppercase border-b border-champagne pb-2"
              style={{ fontSize: 12, letterSpacing: "0.18em" }}
            >
              Subscribe
            </button>
          </form>
        </motion.div>
      </section>

      <Footer />
    </div>
  );
}
