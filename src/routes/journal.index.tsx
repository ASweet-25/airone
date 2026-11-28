import { createFileRoute, Link } from "@tanstack/react-router";
import { BookOpen } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { EditorialHeader } from "@/components/layout/EditorialHeader";
import { journalArticles } from "@/lib/mock-data";

export const Route = createFileRoute("/journal/")({
  head: () => ({
    meta: [
      { title: "Journal — AIRONÉ" },
      { name: "description", content: "Letters on scent, materials, and quiet rooms." },
      { property: "og:title", content: "Journal — AIRONÉ" },
      { property: "og:description", content: "Letters on scent, materials, and quiet rooms from AIRONÉ." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => (
    <div className="bg-bone min-h-screen">
      <Header />
      <EditorialHeader
        eyebrow="Journal"
        title="Letters on scent."
        description="Field notes on materials, perfumers, and the quiet architecture of a fragrant room."
      />
      <section className="py-24 lg:py-32">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10 grid md:grid-cols-3 gap-10 lg:gap-14">
          {journalArticles.map((a) => (
            <Link key={a.slug} to="/journal/$slug" params={{ slug: a.slug }} className="group block">
              <div className="aspect-[4/5] overflow-hidden bg-ivory flex items-center justify-center text-champagne transition-transform duration-[600ms] ease-out group-hover:scale-[1.03]">
                <BookOpen size={64} strokeWidth={1} />
              </div>
              <p className="text-smoke mt-6" style={{ fontSize: 11 }}>{a.date}</p>
              <h3 className="font-display text-ink mt-3" style={{ fontSize: 24 }}>{a.title}</h3>
            </Link>
          ))}
        </div>
      </section>
      <Footer />
    </div>
  ),
});

