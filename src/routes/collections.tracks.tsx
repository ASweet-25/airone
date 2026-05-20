import { createFileRoute } from "@tanstack/react-router";
import { CollectionPage } from "@/components/collection/CollectionPage";
import { getProductsByCategory } from "@/lib/mock-data";

export const Route = createFileRoute("/collections/tracks")({
  head: () => ({
    meta: [
      { title: "AIRONÉ Collection — Tracks" },
      { name: "description", content: "Artistic scent compositions inspired by music, emotion, and atmosphere." },
    ],
  }),
  component: () => (
    <CollectionPage
      eyebrow="AIRONÉ Collection"
      title="Tracks."
      description="Artistic scent compositions inspired by music, emotion, and atmosphere. Four signature works, released as a collection."
      products={getProductsByCategory("tracks")}
      breadcrumbLabel="Collection / Tracks"
    />
  ),
});
