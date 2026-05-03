import { createFileRoute } from "@tanstack/react-router";
import { CollectionPage } from "@/components/collection/CollectionPage";
import { getProductsByCategory } from "@/lib/mock-data";

export const Route = createFileRoute("/collections/scents")({
  head: () => ({
    meta: [
      { title: "Scents — AIRONÉ" },
      { name: "description", content: "Eau de parfum, perfume oils, and hand-poured candles." },
    ],
  }),
  component: () => (
    <CollectionPage
      eyebrow="Scents"
      title="To wear, to burn."
      description="Eau de parfum, concentrated oils, and hand-poured candles. Composed by perfumers, made in small batches."
      products={getProductsByCategory("scents")}
    />
  ),
});
