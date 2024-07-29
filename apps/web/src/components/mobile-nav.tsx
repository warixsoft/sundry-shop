"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const items = [
  { href: "/home", label: "Shelf" },
  { href: "/basket", label: "Basket" },
  { href: "/settings", label: "You" },
];

export function MobileNav() {
  const pathname = usePathname();
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-20 flex border-t border-sun-ink/10 bg-sun-cream md:hidden">
      {items.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className={cn("flex-1 py-3 text-center text-xs", pathname === item.href ? "text-sun-paprika" : "text-sun-ink/40")}
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );
}
