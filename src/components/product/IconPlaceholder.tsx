import { Gift, BookOpen, Image as ImageIcon } from "lucide-react";
import type { ProductCategory } from "@/lib/mock-data";
import sampleScent from "@/assets/sample-scent.jpg";
import sampleBoutique from "@/assets/sample-boutique.jpg";
import sampleDiffuser from "@/assets/sample-diffuser.jpg";

type Kind = ProductCategory | "journal" | "inspiration";

const IMAGES: Partial<Record<Kind, string>> = {
  tracks: sampleScent,
  features: sampleBoutique,
  diffusers: sampleDiffuser,
};

const FALLBACK_ICONS: Partial<Record<Kind, typeof Gift>> = {
  "gift-sets": Gift,
  journal: BookOpen,
  inspiration: ImageIcon,
};

export function IconPlaceholder({
  kind,
  className = "",
  size = 48,
}: {
  kind: Kind;
  className?: string;
  size?: number;
}) {
  const img = IMAGES[kind];
  if (img) {
    return (
      <img
        src={img}
        alt=""
        loading="lazy"
        width={1024}
        height={1024}
        className={`w-full h-full object-contain ${className}`}
      />
    );
  }
  const Icon = FALLBACK_ICONS[kind] ?? ImageIcon;
  return (
    <div className={`w-full h-full flex items-center justify-center bg-ivory text-champagne ${className}`}>
      <Icon size={size} strokeWidth={1} />
    </div>
  );
}
