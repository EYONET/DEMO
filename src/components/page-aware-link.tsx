"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { resolveNavHref } from "@/lib/nav-links";
import type { NavLinkKey } from "@/lib/nav-links";

/** A link whose target depends on the current page (see `lib/nav-links.ts`). */
export default function PageAwareLink({
  to,
  className,
  children,
}: {
  to: NavLinkKey;
  className?: string;
  children: ReactNode;
}) {
  const pathname = usePathname();
  return (
    <Link className={className} href={resolveNavHref(to, pathname)}>
      {children}
    </Link>
  );
}
