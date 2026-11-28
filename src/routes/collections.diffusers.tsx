import { createFileRoute } from "@tanstack/react-router";
import { CollectionPage } from "@/components/collection/CollectionPage";
import { getProductsByCategory } from "@/lib/mock-data";

export const Route = createFileRoute("/collections/diffusers")({
  head: () => ({
    meta: [
      { title: "The System — Aironé Diffusers" },
      { name: "description", content: "The system behind the atmosphere. Four diffusion systems — Essential, Studio, Home, and Estate." },
      { property: "og:title", content: "The System — Aironé Diffusers" },
      { property: "og:description", content: "Four AIRONÉ diffusion systems — Essential, Studio, Home, and Estate." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => (
    <CollectionPage
      eyebrow="The System"
      title="The System."
      description="Four diffusion systems engineered to carry Aironé fragrance refills at the right volume — from personal spaces to whole-home HVAC."
      products={getProductsByCategory("diffusers")}
      breadcrumbLabel="The System"
      filterBy="space"
    />
  ),
});
