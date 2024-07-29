"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

export function Sidebar({ staff }: { staff: boolean }) {
  const pathname = usePathname();
  const items = [
    { href: "/home", label: "Shelf" },
    { href: "/basket", label: "Basket" },
    { href: "/settings", label: "You" },
  ];
  return (
    <aside className="hidden w-52 shrink-0 border-r border-sun-ink/10 bg-white px-4 py-8 md:flex md:flex-col">
      <Link href="/home" className="mb-10 font-serif text-xl text-sun-ink">
        Sundry
      </Link>
      <nav className="flex flex-col gap-2 text-sm">
        {items.map((item) => (
          <Link key={item.href} href={item.href} className={cn(pathname === item.href ? "text-sun-paprika" : "text-sun-ink/60")}>
            {item.label}
          </Link>
        ))}
        {staff ? (
          <Link href="/packing" className={cn("mt-6", pathname === "/packing" ? "text-sun-paprika" : "text-sun-ink/60")}>
            Packing
          </Link>
        ) : null}
      </nav>
    </aside>
  );
}
