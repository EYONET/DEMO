import Image from "next/image";

/** The Crown badge logo, used next to the brand name in headers and footers. */
export default function BrandMark() {
  return (
    <span className="brand-mark brand-mark-logo" aria-hidden="true">
      <Image src="/logo.png" alt="" width={96} height={96} sizes="44px" />
    </span>
  );
}
