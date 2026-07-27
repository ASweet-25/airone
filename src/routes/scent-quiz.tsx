import { createFileRoute, Link } from "@tanstack/react-router";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { EditorialHeader } from "@/components/layout/EditorialHeader";

export const Route = createFileRoute("/scent-quiz")({
  head: () => ({
    meta: [
      { title: "Scent Quiz — AIRONÉ" },
      { name: "description", content: "Find the composition that suits your space." },
    ],
  }),
  component: () => (
    <div className="bg-bone min-h-screen">
      <Header />
      <EditorialHeader
        eyebrow="Find Your Scent"
        title="Ninety seconds."
        description="A short series of questions, calibrated by our perfumers, to find the composition that suits you and the room you live in."
      >
        <Link to="/collections/signature" className="link-champagne text-champagne-light hover:text-champagne inline-block" style={{ fontSize: 14 }}>
          Begin →
        </Link>
      </EditorialHeader>
      <Footer />
    </div>
  ),
});
