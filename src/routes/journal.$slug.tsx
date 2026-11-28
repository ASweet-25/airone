import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { EditorialHeader } from "@/components/layout/EditorialHeader";

export const Route = createFileRoute("/journal/$slug")({
  head: ({ params }) => {
    const title = params.slug.replace(/-/g, " ").replace(/\b\w/g, (c: string) => c.toUpperCase());
    const description = `${title}: an AIRONÉ journal study of scent, composition, and restraint.`;
    return { meta: [
      { title: `${title} — AIRONÉ Journal` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} — AIRONÉ Journal` },
      { property: "og:description", content: description },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ] };
  },
  component: () => {
    const { slug } = Route.useParams();
    const title = slug.replace(/-/g, " ").replace(/\b\w/g, (c: string) => c.toUpperCase());
    return (
      <div className="bg-bone min-h-screen">
        <Header />
        <EditorialHeader eyebrow="Journal · March 2026" title={title} />
        <article className="mx-auto max-w-[680px] px-6 py-24 space-y-6 text-ink" style={{ fontSize: 17, lineHeight: 1.8 }}>
          <p>The pour is the easiest part. The composition takes months.</p>
          <p>What follows is a study of restraint, of what we left out — and why the absence is the architecture.</p>
        </article>
        <Footer />
      </div>
    );
  },
});
