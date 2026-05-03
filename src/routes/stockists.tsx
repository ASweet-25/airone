import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { EditorialHeader } from "@/components/layout/EditorialHeader";

export const Route = createFileRoute("/stockists")({
  component: () => (
    <div className="bg-bone min-h-screen">
      <Header />
      <EditorialHeader eyebrow="Stockists" title="Find us in person." description="A small list of the boutiques and concept stores where Aironé lives." />
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10 pb-32">
        <div className="aspect-[16/9] bg-ash flex items-center justify-center text-smoke">Map placeholder</div>
      </div>
      <Footer />
    </div>
  ),
});
