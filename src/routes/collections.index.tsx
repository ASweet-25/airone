import { createFileRoute } from "@tanstack/react-router";
import { CollectionPage } from "@/components/collection/CollectionPage";
import { products } from "@/lib/mock-data";

export const Route = createFileRoute("/collections/")({
  head: () => ({
    meta: [
      { title: "All Collections — AIRONÉ" },
      { name: "description", content: "Signature fragrances and the diffusion systems engineered to carry them — the full house." },
      { property: "og:title", content: "All Collections — AIRONÉ" },
      { property: "og:description", content: "Explore AIRONÉ signature fragrances and diffusion systems." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => (
    <CollectionPage
      eyebrow="The House"
      title="All collections."
      description="Hand-poured fragrance, crafted in small batches at our studio."
      products={products}
    />
  ),
});
