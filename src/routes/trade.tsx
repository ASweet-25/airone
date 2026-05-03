import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { EditorialHeader } from "@/components/layout/EditorialHeader";

export const Route = createFileRoute("/trade")({
  component: () => (
    <div className="bg-bone min-h-screen">
      <Header />
      <EditorialHeader eyebrow="Trade" title="For hotels, retailers, ateliers." description="Wholesale, hospitality, and bespoke compositions for spaces with their own language." />
      <Footer />
    </div>
  ),
});
