import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ProductCard } from "@/components/product/ProductCard";
import { products } from "@/lib/mock-data";
import diffJd116 from "@/assets/diffuser-jd116.jpg";
import diffJ326 from "@/assets/diffuser-j326.jpg";
import diffJ316 from "@/assets/diffuser-j316.jpg";
import diffJh333l from "@/assets/diffuser-jh333l.jpg";
import diffSj300f from "@/assets/diffuser-sj300f.jpg";
import diffSj5000 from "@/assets/diffuser-sj5000.jpg";

export const Route = createFileRoute("/")({
  component: HomePage,
});

const fadeUp = {
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
};

const diffuserProducts = products.filter((p) => p.category === "diffusers");

function HomePage() {
  const featured = diffuserProducts.slice(0, 4);
  const hero = diffuserProducts.find((p) => p.slug === "j326") ?? diffuserProducts[0];

  const spaceTiles = [
    {
      eyebrow: "01 / Personal",
      title: "Bedrooms & studies",
      copy: "Compact, waterless diffusion for spaces up to 800 sq ft.",
      img: diffJd116,
      to: "/products/$slug" as const,
      slug: "j-d116",
    },
    {
      eyebrow: "02 / Residential",
      title: "Living rooms & lobbies",
      copy: "Sculptural floor and desktop units for the whole home.",
      img: diffJ316,
      to: "/products/$slug" as const,
      slug: "j316",
    },
    {
      eyebrow: "03 / Commercial",
      title: "Hotels & retail",
      copy: "HVAC-grade systems engineered for 8,000+ sq ft.",
      img: diffSj5000,
      to: "/products/$slug" as const,
      slug: "sj5000",
    },
  ];

  const steps = [
    { n: "I", title: "Choose your space", copy: "Personal, residential, or commercial — every room has a system." },
    { n: "II", title: "Select a scent", copy: "Sixteen signature compositions, hand-blended at our studio." },
    { n: "III", title: "Set & forget", copy: "Schedule diffusion by hour, by zone, by mood." },
  ];

  const lineup = [
    { img: diffJd116, label: "J-D116", sub: "Personal" },
    { img: diffJ326, label: "J326", sub: "Desktop" },
    { img: diffJ316, label: "J316", sub: "Tower" },
    { img: diffJh333l, label: "J-H333L", sub: "HVAC" },
    { img: diffSj300f, label: "SJ300F", sub: "Industrial" },
    { img: diffSj5000, label: "SJ5000", sub: "Flagship" },
  ];

  return (
    <div className="bg-bone min-h-screen">
      <Header transparentOnTop />

      {/* 1. Hero */}
      <section className="relative grid lg:grid-cols-2 min-h-[calc(100vh-120px)] overflow-hidden">
        <div className="relative order-2 lg:order-1 flex items-center justify-center p-12 lg:p-20" style={{ background: "var(--gradient-bone)" }}>
          <div className="absolute -top-40 -left-40 w-[500px] h-[500px] rounded-full opacity-40 blur-3xl pointer-events-none" style={{ background: "radial-gradient(circle, var(--champagne-light), transparent 70%)" }} />
          <div className="absolute inset-x-12 bottom-16 h-6 rounded-full opacity-30 blur-2xl" style={{ background: "var(--gradient-gold)" }} />
          <motion.img
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            src={hero.image}
            alt={hero.name}
            className="relative w-full max-w-[480px] h-auto object-contain float-slow"
          />
        </div>
        <div className="relative flex items-center px-6 lg:px-20 py-24 order-1 lg:order-2 bg-ivory">
          <motion.div {...fadeUp} className="max-w-[520px] relative">
            <p className="eyebrow mb-10 flex items-center gap-3">
              <span className="inline-block w-8 h-px bg-gold" />
              The AIRONÉ Collection
            </p>
            <h1
              className="font-display text-ink leading-[0.92]"
              style={{ fontSize: "clamp(56px, 9vw, 112px)" }}
            >
              The art of <em className="italic font-normal shimmer-gold">subtle</em> luxury.
            </h1>
            <p className="mt-10 text-smoke max-w-[400px]" style={{ fontSize: 16, lineHeight: 1.7 }}>
              Hand-engineered scent diffusion systems for personal, residential, and commercial spaces.
            </p>
            <div className="mt-12 flex flex-col items-start gap-5">
              <Link
                to="/collections/diffusers"
                className="group relative inline-flex items-center gap-3 px-8 py-4 bg-noir text-bone overflow-hidden transition-all duration-500 hover:shadow-gold-glow"
                style={{ fontSize: 12, letterSpacing: "0.22em", textTransform: "uppercase" }}
              >
                <span className="relative z-10">Shop diffusers</span>
                <span className="relative z-10 transition-transform duration-500 group-hover:translate-x-1">→</span>
                <span className="absolute inset-0 bg-gold opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </Link>
              <Link
                to="/scent-quiz"
                className="link-champagne text-smoke hover:text-ink"
                style={{ fontSize: 12, letterSpacing: "0.05em" }}
              >
                Not sure which? Take the 90-second quiz →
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
          <span className="text-bone/85">Cold-air diffusion</span>
          <span className="hidden sm:inline mx-8 text-champagne-light">◆</span>
          <span className="text-bone/85">Whisper silent</span>
          <span className="hidden sm:inline mx-8 text-champagne-light">◆</span>
          <span className="text-bone/85">Crafted in small batches</span>
        </div>
      </section>

      {/* 3. By Space */}
      <section className="py-24 lg:py-40">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
          <motion.div {...fadeUp} className="text-center mb-20">
            <p className="eyebrow mb-5">Shop by space</p>
            <h2 className="font-display text-ink leading-[1.05]" style={{ fontSize: "clamp(36px, 5vw, 64px)" }}>
              A system for every room.
            </h2>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {spaceTiles.map((t, i) => (
              <motion.div key={t.title} {...fadeUp} transition={{ ...fadeUp.transition, delay: i * 0.08 }}>
                <Link
                  to={t.to}
                  params={{ slug: t.slug }}
                  className="group block bg-ivory relative overflow-hidden transition-all duration-500 hover:shadow-elevated"
                >
                  <div className="aspect-[4/5] relative flex items-center justify-center p-12" style={{ background: "radial-gradient(ellipse at 50% 70%, var(--ivory) 0%, var(--bone) 100%)" }}>
                    <div className="absolute inset-x-12 bottom-12 h-3 rounded-full opacity-25 blur-xl" style={{ background: "var(--gradient-gold)" }} />
                    <img
                      src={t.img}
                      alt={t.title}
                      loading="lazy"
                      className="relative max-h-[70%] w-auto object-contain transition-transform duration-[700ms] ease-out group-hover:scale-[1.04]"
                    />
                    <p className="absolute top-6 left-6 eyebrow">{t.eyebrow}</p>
                  </div>
                  <div className="p-8 border-t border-ash">
                    <h3 className="font-display text-ink leading-tight" style={{ fontSize: 28 }}>
                      {t.title}
                    </h3>
                    <p className="mt-3 text-smoke" style={{ fontSize: 14, lineHeight: 1.6 }}>
                      {t.copy}
                    </p>
                    <span className="mt-6 inline-flex items-center gap-2 text-ink group-hover:text-champagne transition-colors" style={{ fontSize: 12, letterSpacing: "0.18em", textTransform: "uppercase" }}>
                      Explore <span className="transition-transform duration-500 group-hover:translate-x-1">→</span>
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Featured diffusers */}
      <section className="py-24 lg:py-40 bg-ivory">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
          <motion.div {...fadeUp} className="flex items-end justify-between mb-16 gap-8 flex-wrap">
            <div>
              <p className="eyebrow mb-5">The House</p>
              <h2 className="font-display text-ink leading-none" style={{ fontSize: "clamp(40px, 5vw, 64px)" }}>
                Quietly considered.
              </h2>
            </div>
            <Link to="/collections/diffusers" className="link-champagne text-ink" style={{ fontSize: 13 }}>
              View all diffusers →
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

      {/* 5. Editorial split — Featured product */}
      <section className="py-24 lg:py-40">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10 grid md:grid-cols-2 gap-12 lg:gap-24 items-center">
          <motion.div {...fadeUp} className="relative aspect-square flex items-center justify-center p-12" style={{ background: "var(--gradient-bone)" }}>
            <div className="absolute inset-x-12 bottom-12 h-4 rounded-full opacity-30 blur-xl" style={{ background: "var(--gradient-gold)" }} />
            <img src={diffJ316} alt="J316 Lobby Aroma Tower" loading="lazy" className="relative max-h-[80%] w-auto object-contain" />
          </motion.div>
          <motion.div {...fadeUp} className="max-w-[480px]">
            <p className="eyebrow mb-8">Featured · J316</p>
            <h2 className="font-display text-ink leading-[1.05]" style={{ fontSize: "clamp(36px, 4.5vw, 56px)" }}>
              Scent as architecture.
            </h2>
            <p className="mt-8 text-smoke" style={{ fontSize: 16, lineHeight: 1.7 }}>
              We approach diffusion the way an architect approaches a room — by what is taken away. The J316 Lobby Tower disappears into a space, leaving only the air it has changed.
            </p>
            <ul className="mt-10 space-y-4 text-ink" style={{ fontSize: 14 }}>
              {[
                "Coverage up to 3,000 sq ft",
                "Cold-air nebulizing technology",
                "Programmable by hour and zone",
              ].map((s) => (
                <li key={s} className="flex items-center gap-4">
                  <span className="w-6 h-px bg-champagne" />
                  {s}
                </li>
              ))}
            </ul>
            <div className="mt-12">
              <Link
                to="/products/$slug"
                params={{ slug: "j316" }}
                className="inline-flex items-center gap-3 px-8 py-4 border border-ink text-ink hover:bg-ink hover:text-bone transition-all duration-500"
                style={{ fontSize: 12, letterSpacing: "0.22em", textTransform: "uppercase" }}
              >
                View J316 <span>→</span>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 6. The lineup */}
      <section className="py-24 lg:py-32 bg-ivory border-y border-ash">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
          <motion.div {...fadeUp} className="mb-16 text-center">
            <p className="eyebrow mb-5">The lineup</p>
            <h2 className="font-display text-ink leading-none" style={{ fontSize: "clamp(32px, 4vw, 48px)" }}>
              Six instruments. One house.
            </h2>
          </motion.div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 lg:gap-6">
            {lineup.map((item, i) => (
              <motion.div
                key={item.label}
                {...fadeUp}
                transition={{ ...fadeUp.transition, delay: i * 0.05 }}
                className="group flex flex-col items-center text-center"
              >
                <div className="relative w-full aspect-square flex items-center justify-center p-6 bg-bone border border-ash/60 transition-all duration-500 hover:shadow-elevated">
                  <div className="absolute inset-x-6 bottom-4 h-2 rounded-full opacity-20 blur-md" style={{ background: "var(--gradient-gold)" }} />
                  <img
                    src={item.img}
                    alt={item.label}
                    loading="lazy"
                    className="relative max-h-[80%] w-auto object-contain transition-transform duration-[600ms] ease-out group-hover:scale-[1.06]"
                  />
                </div>
                <p className="mt-4 font-display text-ink" style={{ fontSize: 18 }}>{item.label}</p>
                <p className="text-smoke uppercase" style={{ fontSize: 10, letterSpacing: "0.18em" }}>{item.sub}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. How it works */}
      <section className="py-24 lg:py-40">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
          <motion.div {...fadeUp} className="text-center mb-20">
            <p className="eyebrow mb-5">The ritual</p>
            <h2 className="font-display text-ink leading-[1.05]" style={{ fontSize: "clamp(36px, 5vw, 56px)" }}>
              Three quiet steps.
            </h2>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-10 lg:gap-16">
            {steps.map((s, i) => (
              <motion.div key={s.n} {...fadeUp} transition={{ ...fadeUp.transition, delay: i * 0.1 }} className="text-center">
                <p className="font-display text-gold leading-none" style={{ fontSize: 64 }}>{s.n}</p>
                <div className="hairline-gold w-16 mx-auto my-6" />
                <h3 className="font-display text-ink leading-tight" style={{ fontSize: 26 }}>{s.title}</h3>
                <p className="mt-4 text-smoke mx-auto max-w-[280px]" style={{ fontSize: 14, lineHeight: 1.7 }}>{s.copy}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Quiz teaser */}
      <section className="relative bg-noir py-32 lg:py-48 overflow-hidden">
        <div className="absolute inset-0 opacity-40 pointer-events-none" style={{ background: "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(184,147,90,0.35), transparent 70%)" }} />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-px" style={{ background: "linear-gradient(90deg, transparent, var(--champagne), transparent)" }} />
        <motion.div {...fadeUp} className="relative text-center px-6">
          <p className="mb-8 uppercase" style={{ fontSize: 11, letterSpacing: "0.22em", color: "var(--champagne-light)" }}>◆ Find Your System ◆</p>
          <h2 className="font-display text-bone leading-[1.05] max-w-[900px] mx-auto" style={{ fontSize: "clamp(40px, 6vw, 72px)" }}>
            What does your space <em className="italic shimmer-gold">want to feel like?</em>
          </h2>
          <p className="mt-10 text-bone/70 max-w-[460px] mx-auto" style={{ fontSize: 15, lineHeight: 1.7 }}>
            Five questions, calibrated by our perfumers, to match you with the right diffuser and scent.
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

      {/* 9. Testimonials */}
      <section className="py-24 lg:py-40 bg-ivory">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
          <motion.div {...fadeUp} className="text-center mb-16">
            <p className="eyebrow mb-5">In rooms that matter</p>
            <h2 className="font-display text-ink leading-[1.05]" style={{ fontSize: "clamp(32px, 4vw, 48px)" }}>
              Trusted by the few.
            </h2>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
            {[
              { quote: "The J316 transformed our lobby. Guests ask about it before they ask for the room key.", who: "Mira Holt", role: "Aman Residences" },
              { quote: "Quiet, precise, beautiful object. It earns its place on the desk.", who: "Julien Caron", role: "Architect, Paris" },
              { quote: "We replaced three competing systems with one SJ5000. The air finally feels intentional.", who: "Sara Okonkwo", role: "Director, Atelier Studio" },
            ].map((t, i) => (
              <motion.figure key={t.who} {...fadeUp} transition={{ ...fadeUp.transition, delay: i * 0.08 }} className="bg-bone p-10 border border-ash/60">
                <p className="font-display italic text-ink leading-snug" style={{ fontSize: 22 }}>"{t.quote}"</p>
                <div className="hairline-gold w-12 my-6" />
                <figcaption>
                  <p className="text-ink" style={{ fontSize: 13 }}>{t.who}</p>
                  <p className="text-smoke uppercase mt-1" style={{ fontSize: 10, letterSpacing: "0.18em" }}>{t.role}</p>
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Newsletter */}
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
