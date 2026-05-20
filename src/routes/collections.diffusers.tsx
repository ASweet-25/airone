import { createFileRoute } from "@tanstack/react-router";
import { CollectionPage } from "@/components/collection/CollectionPage";
import { getProductsByCategory } from "@/lib/mock-data";

export const Route = createFileRoute("/collections/diffusers")({
  head: () => ({
    meta: [
      { title: "The System — AIRONÉ Diffusers" },
      { name: "description", content: "The hardware behind the atmosphere. Diffusion systems for personal, residential, and commercial spaces." },
    ],
  }),
  component: () => (
    <CollectionPage
      eyebrow="The System"
      title="The hardware."
      description="Six diffusion systems engineered to carry AIRONÉ scent — from personal spaces to industrial venues."
      products={getProductsByCategory("diffusers")}
      breadcrumbLabel="The System / Diffusers"
    />
  ),
});
