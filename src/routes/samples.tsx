import { createFileRoute, Link } from "@tanstack/react-router";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { EditorialHeader } from "@/components/layout/EditorialHeader";

export const Route = createFileRoute("/samples")({
  head: () => ({
    meta: [
      { title: "Signature Sampler — Four Vials, $48 | AIRONÉ" },
      { name: "description", content: "Discover the Aironé Signature line with four 2ml vials of No. 1 – No. 4, credited toward your first full-size order." },
      { property: "og:title", content: "Signature Sampler — Four Vials, $48 | AIRONÉ" },
      { property: "og:description", content: "Four 2ml vials of the Aironé Signature line, credited toward your first full-size order." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => (
    <div className="bg-bone min-h-screen">
      <Header />
      <EditorialHeader
        eyebrow="Signature Sampler"
        title="Four vials, $48."
        description="A curated discovery of the Aironé Signature line. Four 2ml vials of No. 1 – No. 4, deducted from your first full-size order."
      >
        <Link
          to="/products/$slug"
          params={{ slug: "the-signature-sampler" }}
          className="link-champagne text-champagne-light hover:text-champagne inline-block"
          style={{ fontSize: 14 }}
        >
          Order the set →
        </Link>
      </EditorialHeader>
      <Footer />
    </div>
  ),
});
