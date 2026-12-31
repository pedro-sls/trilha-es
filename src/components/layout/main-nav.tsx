"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  // On phones the logo already leads to the map.
  { href: "/", label: "Mapa", className: "max-sm:hidden" },
  { href: "/sobre/", label: "Sobre", className: "" },
];

export function MainNav() {
  const pathname = usePathname();

  return (
    <nav aria-label="Principal" className="flex gap-1 text-sm font-semibold">
      {LINKS.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          aria-current={pathname === link.href ? "page" : undefined}
          className={`border-b-2 border-transparent px-1.5 py-2 hover:border-current aria-[current=page]:border-current ${link.className}`}
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );
}
