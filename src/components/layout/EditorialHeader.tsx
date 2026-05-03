import type { ReactNode } from "react";

export function EditorialHeader({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  children?: ReactNode;
}) {
  return (
    <section className="bg-ivory border-b border-ash">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10 py-24 lg:py-40">
        {eyebrow && <p className="eyebrow mb-6">{eyebrow}</p>}
        <h1
          className="font-display text-ink leading-[0.95]"
          style={{ fontSize: "clamp(48px, 8vw, 96px)" }}
        >
          {title}
        </h1>
        {description && (
          <p
            className="mt-8 text-smoke max-w-[480px]"
            style={{ fontSize: 16, lineHeight: 1.7 }}
          >
            {description}
          </p>
        )}
        {children}
      </div>
    </section>
  );
}
