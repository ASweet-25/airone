import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ProductCard } from "@/components/product/ProductCard";
import { products, getProductsByCategory } from "@/lib/mock-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "AIRONÉ — Music for the air." },
      { name: "description", content: "Music, atmosphere, luxury scenting. Artistic fragrance compositions for the rooms that matter." },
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
  const tracks = getProductsByCategory("tracks");
  const genres = getProductsByCategory("genres");
  const features = getProductsByCategory("features");
  const system = getProductsByCategory("diffusers");

  const heroTrack = tracks[0];

  return (
    <div className="bg-bone min-h-screen">
      <Header transparentOnTop />

      {/* 1. HERO — music for the air */}
      <section className="relative bg-noir text-bone overflow-hidden min-h-[calc(100vh-120px)] flex items-center">
        <div className="absolute inset-0 opacity-30 pointer-events-none">
          <div className="absolute -top-1/3 -left-1/4 w-[800px] h-[800px] rounded-full blur-3xl" style={{ background: "radial-gradient(circle, var(--champagne-deep), transparent 70%)" }} />
          <div className="absolute -bottom-1/3 -right-1/4 w-[700px] h-[700px] rounded-full blur-3xl" style={{ background: "radial-gradient(circle, var(--ember), transparent 70%)" }} />
        </div>
        <div className="hairline-gold absolute top-0 left-0 right-0" />
        <div className="hairline-gold absolute bottom-0 left-0 right-0" />

        <div className="relative mx-auto max-w-[1280px] w-full px-6 lg:px-10 py-32 grid lg:grid-cols-[1.2fr_0.8fr] gap-16 items-center">
          <motion.div {...fadeUp}>
            <p className="eyebrow mb-10 flex items-center gap-3" style={{ color: "var(--champagne-light)" }}>
              <span className="inline-block w-8 h-px bg-champagne" />
              An AIRONÉ Release · MMXXVI
            </p>
            <h1 className="font-display leading-[0.92]" style={{ fontSize: "clamp(64px, 11vw, 168px)" }}>
              Music<br />
              <em className="italic font-normal shimmer-gold">for the air.</em>
            </h1>
            <p className="mt-12 text-bone/70 max-w-[480px]" style={{ fontSize: 17, lineHeight: 1.7 }}>
              Artistic fragrance composed at the intersection of music, atmosphere, and luxury interior scenting. Three lines. One house.
            </p>
            <div className="mt-14 flex flex-col sm:flex-row items-start sm:items-center gap-8">
              <Link
                to="/collections/tracks"
                className="group relative inline-flex items-center gap-3 px-9 py-4 bg-bone text-ink overflow-hidden transition-all duration-500 hover:bg-champagne-light"
                style={{ fontSize: 12, letterSpacing: "0.24em", textTransform: "uppercase" }}
              >
                <span className="relative z-10">Hear the Collection</span>
                <span className="relative z-10 transition-transform duration-500 group-hover:translate-x-1">→</span>
              </Link>
              <Link
                to="/collections/genres"
                className="link-champagne text-bone/80 hover:text-champagne-light"
                style={{ fontSize: 12, letterSpacing: "0.08em", textTransform: "uppercase" }}
              >
                Browse the Genres
              </Link>
            </div>
          </motion.div>

          {heroTrack && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
              className="relative hidden lg:flex items-center justify-center"
            >
              <div className="absolute inset-0 rounded-full blur-3xl opacity-40" style={{ background: "radial-gradient(circle, var(--champagne), transparent 65%)" }} />
              <div className="relative aspect-square w-full max-w-[460px] flex items-center justify-center p-12 bg-bone/[0.03] border border-champagne/20 backdrop-blur-sm float-slow">
                <img
                  src={heroTrack.image}
                  alt={heroTrack.name}
                  className="relative w-full h-full object-contain"
                />
                <div className="absolute top-6 left-6 right-6 flex items-center justify-between uppercase" style={{ fontSize: 10, letterSpacing: "0.22em" }}>
                  <span className="text-champagne-light">Now Playing</span>
                  <span className="text-bone/60">{heroTrack.name}</span>
                </div>
                <div className="absolute bottom-6 left-6 right-6 text-bone/60 italic font-display" style={{ fontSize: 13 }}>
                  {heroTrack.mood}
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </section>

      {/* 2. Three lines */}
      <section className="py-24 lg:py-40">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
          <motion.div {...fadeUp} className="mb-16 max-w-[640px]">
            <p className="eyebrow mb-5">Three lines · One house</p>
            <h2 className="font-display text-ink leading-[1.02]" style={{ fontSize: "clamp(40px, 5.5vw, 72px)" }}>
              Composed by mood,<br /><em className="italic">released as music.</em>
            </h2>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-6 lg:gap-8">
            {[
              {
                eyebrow: "Boutique · Signature",
                title: "Collection",
                kicker: "Tracks",
                copy: "Artistic scent compositions inspired by music, emotion, and atmosphere.",
                to: "/collections/tracks",
                dark: true,
              },
              {
                eyebrow: "Everyday Luxury",
                title: "Essentials",
                kicker: "Genres",
                copy: "Everyday atmospheres designed to shape the feeling of a space.",
                to: "/collections/genres",
                dark: false,
              },
              {
                eyebrow: "Curated · Collaborative",
                title: "Features",
                kicker: "Releases",
                copy: "Curated fragrance releases and collaborative scent experiences.",
                to: "/collections/features",
                dark: false,
              },
            ].map((card, i) => (
              <motion.div key={card.title} {...fadeUp} transition={{ ...fadeUp.transition, delay: i * 0.08 }}>
                <Link
                  to={card.to}
                  className={`group block aspect-[3/4] p-10 border transition-all duration-500 hover:shadow-elevated relative overflow-hidden ${
                    card.dark
                      ? "bg-noir text-bone border-champagne/20 hover:border-champagne"
                      : "bg-ivory text-ink border-ash hover:border-ink"
                  }`}
                >
                  {card.dark && (
                    <div className="absolute -top-20 -right-20 w-[300px] h-[300px] rounded-full blur-3xl opacity-30 pointer-events-none" style={{ background: "radial-gradient(circle, var(--champagne), transparent 70%)" }} />
                  )}
                  <div className="relative flex flex-col h-full justify-between">
                    <div>
                      <p className="eyebrow" style={card.dark ? { color: "var(--champagne-light)" } : undefined}>
                        {card.eyebrow}
                      </p>
                    </div>
                    <div>
                      <p className="uppercase mb-3" style={{ fontSize: 11, letterSpacing: "0.22em", opacity: 0.55 }}>
                        AIRONÉ {card.title}
                      </p>
                      <h3 className="font-display leading-[0.95]" style={{ fontSize: "clamp(48px, 6vw, 84px)" }}>
                        <em className="italic font-normal">{card.kicker}.</em>
                      </h3>
                      <p className="mt-6 max-w-[300px]" style={{ fontSize: 14, lineHeight: 1.65, opacity: 0.7 }}>
                        {card.copy}
                      </p>
                      <span className="mt-8 inline-flex items-center gap-2 uppercase group-hover:gap-3 transition-all" style={{ fontSize: 11, letterSpacing: "0.22em" }}>
                        Enter <span>→</span>
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. TRACKS feature strip */}
      <section className="relative bg-noir text-bone py-24 lg:py-40 overflow-hidden">
        <div className="hairline-gold absolute top-0 left-0 right-0" />
        <div className="absolute inset-0 opacity-40 pointer-events-none" style={{ background: "radial-gradient(ellipse 60% 50% at 50% 0%, rgba(184,147,90,0.25), transparent 70%)" }} />
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10 relative">
          <motion.div {...fadeUp} className="flex items-end justify-between mb-16 gap-8 flex-wrap">
            <div>
              <p className="eyebrow mb-5" style={{ color: "var(--champagne-light)" }}>AIRONÉ Collection — Tracks</p>
              <h2 className="font-display leading-[1.02]" style={{ fontSize: "clamp(40px, 5vw, 64px)" }}>
                <em className="italic">Side A.</em>
              </h2>
              <p className="mt-6 text-bone/60 italic font-display max-w-[440px]" style={{ fontSize: 16 }}>
                Four signature compositions. Four atmospheres. One side of the record.
              </p>
            </div>
            <Link to="/collections/tracks" className="link-champagne text-champagne-light hover:text-bone" style={{ fontSize: 12, letterSpacing: "0.08em", textTransform: "uppercase" }}>
              Listen to all Tracks →
            </Link>
          </motion.div>

          <div className="border-t border-champagne/20">
            {tracks.map((t, i) => (
              <motion.div key={t.slug} {...fadeUp} transition={{ ...fadeUp.transition, delay: i * 0.06 }}>
                <Link
                  to="/products/$slug"
                  params={{ slug: t.slug }}
                  className="group grid grid-cols-[60px_1fr_auto] sm:grid-cols-[80px_1fr_2fr_auto] items-center gap-6 py-7 border-b border-champagne/20 hover:bg-bone/[0.03] transition-colors px-2"
                >
                  <span className="font-display text-champagne-light" style={{ fontSize: 28, letterSpacing: "0.1em" }}>
                    {t.trackNumber}
                  </span>
                  <span className="font-display group-hover:italic transition-all" style={{ fontSize: 28 }}>
                    {t.name}
                  </span>
                  <span className="hidden sm:block text-bone/60 italic font-display" style={{ fontSize: 14 }}>
                    {t.mood}
                  </span>
                  <span className="text-bone/50 uppercase flex items-center gap-3 group-hover:text-champagne-light transition-colors" style={{ fontSize: 11, letterSpacing: "0.18em" }}>
                    ${t.price}
                    <span className="transition-transform duration-500 group-hover:translate-x-1">→</span>
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. GENRES grid */}
      <section className="py-24 lg:py-40 bg-bone">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
          <motion.div {...fadeUp} className="mb-16 max-w-[640px]">
            <p className="eyebrow mb-5">AIRONÉ Essentials — Genres</p>
            <h2 className="font-display text-ink leading-[1.02]" style={{ fontSize: "clamp(40px, 5vw, 64px)" }}>
              Six atmospheres,<br />
              <em className="italic">one for every room.</em>
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 lg:grid-cols-3 gap-px bg-ash">
            {genres.map((g, i) => (
              <motion.div key={g.slug} {...fadeUp} transition={{ ...fadeUp.transition, delay: i * 0.05 }}>
                <Link
                  to="/products/$slug"
                  params={{ slug: g.slug }}
                  className="group block bg-bone hover:bg-ivory transition-colors p-8 lg:p-12 aspect-[5/4] flex flex-col justify-between"
                >
                  <div className="flex items-start justify-between">
                    <span className="font-display text-ink group-hover:text-champagne transition-colors" style={{ fontSize: "clamp(40px, 5vw, 56px)", letterSpacing: "0.04em" }}>
                      {g.name}
                    </span>
                    <span className="text-smoke uppercase pt-3" style={{ fontSize: 10, letterSpacing: "0.2em" }}>
                      0{i + 1}
                    </span>
                  </div>
                  <div>
                    <p className="text-smoke italic font-display max-w-[280px]" style={{ fontSize: 14, lineHeight: 1.5 }}>
                      {g.mood}
                    </p>
                    <div className="mt-6 flex items-center justify-between">
                      <span className="text-ink uppercase" style={{ fontSize: 11, letterSpacing: "0.18em" }}>
                        From ${g.price}
                      </span>
                      <span className="text-champagne transition-transform duration-500 group-hover:translate-x-1">→</span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link to="/collections/genres" className="link-champagne text-ink" style={{ fontSize: 12, letterSpacing: "0.08em", textTransform: "uppercase" }}>
              All Genres →
            </Link>
          </div>
        </div>
      </section>

      {/* 5. FEATURES */}
      <section className="py-24 lg:py-40 bg-ivory">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
          <motion.div {...fadeUp} className="flex items-end justify-between mb-16 gap-8 flex-wrap">
            <div>
              <p className="eyebrow mb-5">AIRONÉ Features</p>
              <h2 className="font-display text-ink leading-[1.02]" style={{ fontSize: "clamp(40px, 5vw, 64px)" }}>
                <em className="italic">Featured releases.</em>
              </h2>
              <p className="mt-6 text-smoke max-w-[440px]" style={{ fontSize: 15, lineHeight: 1.7 }}>
                Curated fragrance releases and collaborative scent experiences from partner houses and ateliers.
              </p>
            </div>
            <Link to="/collections/features" className="link-champagne text-ink" style={{ fontSize: 12, letterSpacing: "0.08em", textTransform: "uppercase" }}>
              All Features →
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {features.map((p, i) => (
              <motion.div key={p.slug} {...fadeUp} transition={{ ...fadeUp.transition, delay: i * 0.08 }} className="relative">
                <span className="absolute top-3 left-3 z-10 bg-noir text-bone px-3 py-1 uppercase" style={{ fontSize: 9, letterSpacing: "0.22em" }}>
                  Featured
                </span>
                <ProductCard product={p} />
                {p.collaborator && (
                  <p className="mt-2 text-smoke uppercase px-5" style={{ fontSize: 10, letterSpacing: "0.18em" }}>
                    with {p.collaborator}
                  </p>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. THE SYSTEM (demoted hardware band) */}
      <section className="py-24 lg:py-32 bg-bone border-t border-ash">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10 grid lg:grid-cols-[1fr_1.4fr] gap-12 lg:gap-20 items-center">
          <motion.div {...fadeUp}>
            <p className="eyebrow mb-5">The System</p>
            <h2 className="font-display text-ink leading-[1.05]" style={{ fontSize: "clamp(32px, 4vw, 48px)" }}>
              The hardware behind the atmosphere.
            </h2>
            <p className="mt-6 text-smoke" style={{ fontSize: 15, lineHeight: 1.7 }}>
              Six precision diffusion systems — from personal nebulizers to commercial HVAC-grade towers — engineered to carry every AIRONÉ scent at the right volume.
            </p>
            <div className="mt-10">
              <Link
                to="/collections/diffusers"
                className="inline-flex items-center gap-3 px-7 py-3.5 border border-ink text-ink hover:bg-ink hover:text-bone transition-all duration-500"
                style={{ fontSize: 12, letterSpacing: "0.22em", textTransform: "uppercase" }}
              >
                Explore the System →
              </Link>
            </div>
          </motion.div>
          <motion.div {...fadeUp} className="grid grid-cols-3 gap-3">
            {system.slice(0, 6).map((d) => (
              <Link
                key={d.slug}
                to="/products/$slug"
                params={{ slug: d.slug }}
                className="group aspect-square bg-ivory p-4 flex items-center justify-center relative hover:shadow-elevated transition-all"
              >
                <img src={d.image} alt={d.name} loading="lazy" className="max-h-[80%] object-contain transition-transform duration-500 group-hover:scale-105" />
                <span className="absolute bottom-2 left-3 text-smoke uppercase" style={{ fontSize: 9, letterSpacing: "0.18em" }}>
                  {d.name}
                </span>
              </Link>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 7. Journal / newsletter */}
      <section className="bg-noir text-bone py-24 lg:py-40 relative overflow-hidden">
        <div className="hairline-gold absolute top-0 left-0 right-0" />
        <div className="absolute -bottom-1/2 left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full blur-3xl opacity-30 pointer-events-none" style={{ background: "radial-gradient(circle, var(--champagne), transparent 70%)" }} />
        <motion.div {...fadeUp} className="relative text-center px-6 max-w-[640px] mx-auto">
          <p className="eyebrow mb-8" style={{ color: "var(--champagne-light)" }}>Liner Notes</p>
          <h2 className="font-display leading-[1.05]" style={{ fontSize: "clamp(36px, 4.5vw, 56px)" }}>
            Letters on <em className="italic shimmer-gold">scent &amp; sound.</em>
          </h2>
          <p className="mt-6 text-bone/60" style={{ fontSize: 14, lineHeight: 1.7 }}>
            Quiet dispatches from the studio. New Tracks first.
          </p>
          <form className="mt-12 flex items-end justify-center gap-6 max-w-[480px] mx-auto" onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              placeholder="your email"
              className="flex-1 bg-transparent border-b border-bone/30 focus:border-champagne outline-none pb-2 text-bone placeholder:text-bone/40"
              style={{ fontSize: 15 }}
            />
            <button
              type="submit"
              className="text-bone hover:text-champagne-light uppercase border-b border-champagne pb-2"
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
