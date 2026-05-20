import { createFileRoute } from "@tanstack/react-router";
import { CollectionPage } from "@/components/collection/CollectionPage";
import { getProductsByCategory } from "@/lib/mock-data";

export const Route = createFileRoute("/collections/features")({
  head: () => ({
    meta: [
      { title: "AIRONÉ Features — Curated Releases" },
      { name: "description", content: "Curated fragrance releases and collaborative scent experiences." },
    ],
  }),
  component: () => (
    <CollectionPage
      eyebrow="AIRONÉ Features"
      title="Curated releases."
      description="Curated fragrance releases and collaborative scent experiences from partner houses and ateliers."
      products={getProductsByCategory("features")}
      breadcrumbLabel="Features"
    />
  ),
});
