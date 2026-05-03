import { createFileRoute } from "@tanstack/react-router";
import { CollectionPage } from "@/components/collection/CollectionPage";
import { getProductsByCategory } from "@/lib/mock-data";

export const Route = createFileRoute("/collections/gift-sets")({
  head: () => ({
    meta: [
      { title: "Gift Sets — AIRONÉ" },
      { name: "description", content: "Considered gifts. Discovery sets and curated pairs." },
    ],
  }),
  component: () => (
    <CollectionPage
      eyebrow="Gift Sets"
      title="Considered gifts."
      description="Discovery sets, curated pairs, and singular objects — wrapped in unbleached paper, sealed with wax."
      products={getProductsByCategory("gift-sets")}
    />
  ),
});
