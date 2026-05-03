import { createFileRoute } from "@tanstack/react-router";
import { CollectionPage } from "@/components/collection/CollectionPage";
import { getProductsByCategory } from "@/lib/mock-data";

export const Route = createFileRoute("/collections/home-body")({
  head: () => ({
    meta: [
      { title: "Home & Body — AIRONÉ" },
      { name: "description", content: "Hand creams, bath oils, and quiet domestic objects." },
    ],
  }),
  component: () => (
    <CollectionPage
      eyebrow="Home & Body"
      title="Quiet domestic objects."
      description="Hand creams, bath oils, and the small things that change a room. Plant-based, unhurried."
      products={getProductsByCategory("home-body")}
    />
  ),
});
