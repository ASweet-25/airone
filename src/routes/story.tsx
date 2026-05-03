import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { EditorialHeader } from "@/components/layout/EditorialHeader";

export const Route = createFileRoute("/story")({
  component: () => (
    <div className="bg-bone min-h-screen">
      <Header />
      <EditorialHeader eyebrow="The House" title="Founded in 2019, in a converted carpentry shop." description="Aironé began as a single candle, hand-poured for a friend's restaurant in Lyon. Today we compose in small batches from our atelier in the Marais." />
      <Footer />
    </div>
  ),
});
