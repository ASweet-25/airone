import { createFileRoute } from "@tanstack/react-router";
import { CollectionPage } from "@/components/collection/CollectionPage";
import { getProductsByCategory } from "@/lib/mock-data";

export const Route = createFileRoute("/collections/boutique")({
  head: () => ({
    meta: [
      { title: "Aironé Boutique Collection — In collaboration with Aroma Country" },
      { name: "description", content: "Four forthcoming Boutique compositions crafted in collaboration with Aroma Country. Names revealed at launch." },
      { property: "og:title", content: "Aironé Boutique Collection" },
      { property: "og:description", content: "In collaboration with Aroma Country. Four compositions, names coming soon." },
    ],
  }),
  component: () => (
    <CollectionPage
      eyebrow="Boutique Collection"
      title="In collaboration with Aroma Country."
      description="Four forthcoming Boutique compositions crafted with Aroma Country. Names and full profiles revealed at launch."
      products={getProductsByCategory("features")}
      breadcrumbLabel="Boutique"
    />
  ),
});
