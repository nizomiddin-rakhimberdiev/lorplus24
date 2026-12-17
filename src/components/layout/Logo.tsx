import Image from "next/image";
import Link from "next/link";

/** Raster logo extracted from the original SVG (vector requested from the client, see TO-CONFIRM). */
export function Logo({ homeHref, label, className }: { homeHref: string; label: string; className?: string }) {
  return (
    <Link href={homeHref} aria-label={label} className={`inline-flex min-h-11 items-center ${className ?? ""}`}>
      <Image
        src="/img/logo/logo.png"
        alt="LOR PLUS 24/7"
        width={480}
        height={110}
        priority
        sizes="(min-width: 1024px) 176px, 140px"
        className="h-8 w-auto lg:h-10"
      />
    </Link>
  );
}
