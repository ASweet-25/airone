import type { Product } from "@/lib/mock-data";

type ScentBackdropProps = Pick<Product, "slug" | "notesShort">;

const scentThemes: Record<string, string> = {
  "airone-no-1": "scent-citrus",
  "airone-no-2": "scent-woods",
  "airone-no-3": "scent-saffron",
  "airone-no-4": "scent-coastal",
};

/** Decorative notes stay tied to the catalog, never a second source of scent facts. */
export function ScentBackdrop({ slug, notesShort }: ScentBackdropProps) {
  const theme = scentThemes[slug];
  if (!theme) return null;

  return (
    <div aria-hidden="true" className={`scent-backdrop ${theme}`}>
      <div className="scent-wash" />
      <div className="scent-notes font-display">
        {notesShort.split("·").map((note) => (
          <span key={note.trim()}>{note.trim()}</span>
        ))}
      </div>
    </div>
  );
}