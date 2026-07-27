import { createFileRoute, Link } from "@tanstack/react-router";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { EditorialHeader } from "@/components/layout/EditorialHeader";

export const Route = createFileRoute("/samples")({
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
