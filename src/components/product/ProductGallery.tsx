import { useRef, useState } from "react";
import { IconPlaceholder } from "@/components/product/IconPlaceholder";
import type { ProductCategory } from "@/lib/mock-data";
import { ScentBackdrop } from "@/components/product/ScentBackdrop";
import { Button } from "@/components/ui/button";

/**
 * PDP gallery. Swipeable, snap-scrolling carousel with dots on mobile;
 * a stacked column on desktop.
 */
export function ProductGallery({
  gallery,
  name,
  category,
  useImages,
  slug,
  notesShort,
}: {
  gallery: string[];
  name: string;
  category: ProductCategory;
  useImages: boolean;
  slug: string;
  notesShort: string;
}) {
  const [active, setActive] = useState(0);
  const scroller = useRef<HTMLDivElement | null>(null);

  const onScroll = () => {
    const el = scroller.current;
    if (!el) return;
    const i = Math.round(el.scrollLeft / el.clientWidth);
    if (i !== active) setActive(i);
  };

  const goTo = (i: number) => {
    const el = scroller.current;
    if (!el) return;
    el.scrollTo({ left: i * el.clientWidth, behavior: "smooth" });
  };

  const Frame = ({ src, eager }: { src: string; eager: boolean }) => (
    <div
      className="product-frame relative flex aspect-[4/5] items-center justify-center overflow-hidden bg-ivory p-[3%]"
    >
      {category === "tracks" && <ScentBackdrop slug={slug} notesShort={notesShort} />}
      {useImages || src?.startsWith("/__l5e/") ? (
        <img
          src={src}
          alt={name}
          loading={eager ? "eager" : "lazy"}
          className={`h-full w-full object-contain ${category === "tracks" ? "scent-bottle" : ""}`}
        />
      ) : (
        <IconPlaceholder kind={category} size={160} />
      )}
    </div>
  );

  return (
    <div>
      {/* Mobile: swipe carousel */}
      <div className="lg:hidden">
        <div
          ref={scroller}
          onScroll={onScroll}
          className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto"
        >
          {gallery.map((src, i) => (
            <div key={i} className="w-full shrink-0 snap-center">
              <Frame src={src} eager={i === 0} />
            </div>
          ))}
        </div>
        {gallery.length > 1 && (
          <div className="mt-4 flex items-center justify-center gap-2">
            {gallery.map((_, i) => (
              <Button
                variant="ghost"
                key={i}
                onClick={() => goTo(i)}
                aria-label={`View image ${i + 1}`}
                aria-pressed={i === active}
                className="h-10 w-10 p-0"
              >
                <span className={`h-1.5 rounded-full transition-all duration-300 ${i === active ? "w-6 bg-champagne" : "w-1.5 bg-ash"}`} />
              </Button>
            ))}
          </div>
        )}
      </div>

      {/* Desktop: stacked */}
      <div className="hidden space-y-3 lg:block">
        {gallery.map((src, i) => (
          <Frame key={i} src={src} eager={i === 0} />
        ))}
      </div>
    </div>
  );
}
