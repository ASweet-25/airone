import { createFileRoute, Link } from "@tanstack/react-router";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { EditorialHeader } from "@/components/layout/EditorialHeader";

export const Route = createFileRoute("/samples")({
  component: () => (
    <div className="bg-bone min-h-screen">
      <Header />
      <EditorialHeader eyebrow="Sample Pack" title="Five vials, $7." description="A curated discovery of the house. Five 2ml vials, deducted from your first full-size order.">
        <Link to="/products/$slug" params={{ slug: "the-discovery-set" }} className="link-champagne text-ink mt-12 inline-block" style={{ fontSize: 14 }}>
          Order the set →
        </Link>
      </EditorialHeader>
      <Footer />
    </div>
  ),
});
