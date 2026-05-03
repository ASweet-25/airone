import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { EditorialHeader } from "@/components/layout/EditorialHeader";

export const Route = createFileRoute("/account/")({
  component: () => (
    <div className="bg-bone min-h-screen">
      <Header />
      <EditorialHeader eyebrow="Account" title="Welcome back." description="Your orders, subscriptions, and saved compositions." />
      <Footer />
    </div>
  ),
});
