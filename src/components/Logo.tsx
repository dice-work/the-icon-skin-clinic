import Image from "next/image";
import { site } from "@/lib/site";

/**
 * Responsive logo:
 * - large screens (lg+): full horizontal lockup (transparent PNG, reads well on white)
 * - small screens: compact square peacock badge (clearer at small sizes)
 */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center ${className}`}>
      {/*<Image*/}
      {/*  src="/images/logo/horizontal-logo.png"*/}
      {/*  alt={site.name}*/}
      {/*  width={256}*/}
      {/*  height={256}*/}
      {/*  priority*/}
      {/*  className="size-10 rounded-xl object-cover shadow-sm ring-1 ring-black/5 lg:hidden"*/}
      {/*/>*/}
      <Image
        src="/images/logo/logo.png"
        alt={site.name}
        width={1536}
        height={1024}
        priority
        className="h-14 w-auto block"
      />
    </span>
  );
}
