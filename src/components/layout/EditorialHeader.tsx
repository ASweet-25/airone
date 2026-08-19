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
    <section className="relative bg-noir text-bone overflow-hidden">
      {/* gold ambient glows */}
      <div className="absolute inset-0 opacity-40 pointer-events-none">
        <div
          className="absolute -top-1/3 -left-1/4 w-[720px] h-[720px] rounded-full blur-3xl"
          style={{ background: "radial-gradient(circle, var(--champagne-deep), transparent 70%)" }}
        />
        <div
          className="absolute -bottom-1/2 -right-1/4 w-[640px] h-[640px] rounded-full blur-3xl"
          style={{ background: "radial-gradient(circle, var(--champagne), transparent 70%)" }}
        />
      </div>
      {/* gold hairlines */}
      <div className="hairline-gold absolute top-0 left-0 right-0" />
      <div className="hairline-gold absolute bottom-0 left-0 right-0" />

      <div className="relative mx-auto max-w-[1280px] px-6 lg:px-10 py-14 sm:py-20 lg:py-44">
        {eyebrow && (
          <p
            className="eyebrow mb-4 flex items-center gap-3 lg:mb-8"
            style={{ color: "var(--champagne-light)" }}
          >
            <span className="inline-block w-6 h-px bg-champagne lg:w-8" />
            {eyebrow}
          </p>
        )}
        <h1
          className="font-display leading-[1.05] shimmer-gold max-w-full"
          style={{ fontSize: "clamp(38px, 9vw, 96px)", color: "var(--champagne-light)" }}
        >
          {title.split(/(\s+)/).map((chunk, i, arr) => {
            const isLastWord = i === arr.length - 1 && chunk.trim().length > 0;
            return isLastWord ? (
              <em key={i} className="italic font-normal">{chunk}</em>
            ) : (
              <span key={i}>{chunk}</span>
            );
          })}
        </h1>
        {description && (
          <p
            className="mt-5 text-bone/70 max-w-[520px] lg:mt-10"
            style={{ fontSize: 15, lineHeight: 1.65 }}
          >
            {description}
          </p>
        )}
        {children && <div className="mt-7 lg:mt-10">{children}</div>}
      </div>

    </section>
  );
}
