import type { ReactNode } from "react";

/**
 * Mobile-first product row: swipeable snap carousel on small screens,
 * a normal grid from `lg` up.
 */
export function SwipeRow({
  children,
  columns = 4,
  hint = true,
}: {
  children: ReactNode;
  columns?: 3 | 4;
  hint?: boolean;
}) {
  return (
    <div>
      <div
        className={`no-scrollbar -mx-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-2 sm:mx-0 sm:px-0 lg:grid lg:overflow-visible lg:gap-6 lg:pb-0 ${
          columns === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4"
        }`}
      >
        {Array.isArray(children)
          ? children.map((child, i) => (
              <div
                key={i}
                className="w-[68vw] max-w-[300px] shrink-0 snap-start sm:w-[44vw] lg:w-auto lg:max-w-none"
              >
                {child}
              </div>
            ))
          : children}
      </div>
      {hint && (
        <p
          className="mt-3 uppercase text-smoke lg:hidden"
          style={{ fontSize: 10, letterSpacing: "0.2em" }}
        >
          Swipe to browse →
        </p>
      )}
    </div>
  );
}
