import { createFileRoute } from "@tanstack/react-router";
import { CollectionPage } from "@/components/collection/CollectionPage";
import { getProductsByCategory } from "@/lib/mock-data";

export const Route = createFileRoute("/collections/diffusers")({
  head: () => ({
    meta: [
      { title: "The System — Aironé Diffusers" },
      { name: "description", content: "The system behind the atmosphere. Four diffusion systems — Essential, Studio, Home, and Estate." },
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
