import Image from "next/image";
import { ASSETS_AVAILABLE } from "@/lib/images";
import { Placeholder } from "./Placeholder";

type FigureProps = {
  src?: string;
  alt: string;
  /** Short label shown on the placeholder while no real image exists */
  label?: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
};

/**
 * Renders an optimized next/image when real assets are available,
 * otherwise a branded placeholder. Caller provides the sized,
 * position:relative wrapper.
 */
export function Figure({ src, alt, label, sizes, priority, className }: FigureProps) {
  if (ASSETS_AVAILABLE && src) {
    return (
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes ?? "(max-width: 768px) 100vw, 320px"}
        className={`object-cover ${className ?? ""}`}
        priority={priority}
      />
    );
  }
  return <Placeholder label={label ?? alt} />;
}
