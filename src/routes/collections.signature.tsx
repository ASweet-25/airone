import { createFileRoute } from "@tanstack/react-router";
import { CollectionPage } from "@/components/collection/CollectionPage";
import { getProductsByCategory } from "@/lib/mock-data";

export const Route = createFileRoute("/collections/signature")({
  head: () => ({
    meta: [
      { title: "Aironé Signature — Fragrance No. 1 – No. 4" },
      { name: "description", content: "Four signature fragrance refills for the Aironé system — Modern Luxury, Timeless Woods, Lasting Impression, Coastal Retreat." },
      { property: "og:title", content: "Aironé Signature — Fragrance No. 1 – No. 4" },
      { property: "og:description", content: "Four signature fragrances for the home. Composed, restrained, unforgettable." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => (
    <CollectionPage
      eyebrow="Aironé Signature"
      title="The Signature line."
      description="Four signature fragrance refills for the Aironé system. Composed for the rooms that matter — living rooms, bedrooms, offices, and curated spaces."
      products={getProductsByCategory("tracks")}
      breadcrumbLabel="Signature"
    />
  ),
});
