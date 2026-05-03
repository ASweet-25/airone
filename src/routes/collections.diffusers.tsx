import { createFileRoute } from "@tanstack/react-router";
import { CollectionPage } from "@/components/collection/CollectionPage";
import { getProductsByCategory } from "@/lib/mock-data";

export const Route = createFileRoute("/collections/diffusers")({
  head: () => ({
    meta: [
      { title: "Diffusers — AIRONÉ" },
      { name: "description", content: "Reed and ceramic diffusers for rooms that hold conversation." },
    ],
  }),
  component: () => (
    <CollectionPage
      eyebrow="Diffusers"
      title="Slow-release scent."
      description="Reed and ceramic diffusers, hand-blended at our studio. Built to fill a room and fade gracefully."
      products={getProductsByCategory("diffusers")}
    />
  ),
});
