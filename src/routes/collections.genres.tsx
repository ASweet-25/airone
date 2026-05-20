import { createFileRoute } from "@tanstack/react-router";
import { CollectionPage } from "@/components/collection/CollectionPage";
import { getProductsByCategory } from "@/lib/mock-data";

export const Route = createFileRoute("/collections/genres")({
  head: () => ({
    meta: [
      { title: "AIRONÉ Essentials — Genres" },
      { name: "description", content: "Everyday atmospheres designed to shape the feeling of a space." },
    ],
  }),
  component: () => (
    <CollectionPage
      eyebrow="AIRONÉ Essentials"
      title="Genres."
      description="Everyday atmospheres designed to shape the feeling of a space. Six scents, one for every room."
      products={getProductsByCategory("genres")}
      breadcrumbLabel="Essentials / Genres"
    />
  ),
});
