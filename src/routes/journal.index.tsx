import { createFileRoute, Link } from "@tanstack/react-router";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { EditorialHeader } from "@/components/layout/EditorialHeader";
import { journalArticles } from "@/lib/mock-data";
import journal1 from "@/assets/journal-1.jpg";
import journal2 from "@/assets/journal-2.jpg";
import journal3 from "@/assets/journal-3.jpg";

const imgs: Record<string, string> = { "/journal-1": journal1, "/journal-2": journal2, "/journal-3": journal3 };

export const Route = createFileRoute("/journal/")({
  head: () => ({
    meta: [
      { title: "Journal — AIRONÉ" },
      { name: "description", content: "Letters on scent, materials, and quiet rooms." },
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
              <div className="aspect-[4/5] overflow-hidden bg-ivory">
                <img src={imgs[a.image]} alt={a.title} loading="lazy" className="w-full h-full object-cover transition-transform duration-[600ms] ease-out group-hover:scale-[1.03]" />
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
