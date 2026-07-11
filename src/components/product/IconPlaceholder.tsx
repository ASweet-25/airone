import { Droplets, Sparkles, Wind, Gift, BookOpen, Image as ImageIcon } from "lucide-react";
import type { ProductCategory } from "@/lib/mock-data";

type Kind = ProductCategory | "journal" | "inspiration";

const ICONS: Record<Kind, typeof Droplets> = {
  tracks: Droplets,
  features: Sparkles,
  diffusers: Wind,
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
  const Icon = ICONS[kind] ?? ImageIcon;
  return (
    <div className={`w-full h-full flex items-center justify-center bg-ivory text-champagne ${className}`}>
      <Icon size={size} strokeWidth={1} />
    </div>
  );
}
