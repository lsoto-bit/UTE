"use client";

import Link from "next/link";
import { ChevronDown } from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { hrefOrPlaceholder } from "@/config/prototype";
import type { NavItem } from "@/content/navigation";
import { cn } from "@/lib/utils";

const carrerasMenu = [
  { label: "Pregrado", href: hrefOrPlaceholder("/carreras-y-programas/pregrado") },
  { label: "Posgrado", href: hrefOrPlaceholder("/carreras-y-programas/posgrado") },
  { label: "Educación continua", href: hrefOrPlaceholder("/carreras-y-programas/continua") },
];

function NavItemButton({ item }: { item: NavItem }) {
  if (item.label.startsWith("Carreras")) {
    return (
      <DropdownMenu>
        <DropdownMenuTrigger
          className="inline-flex items-center gap-2 rounded-lg p-2 text-left text-sm font-semibold text-white outline-none hover:bg-white/10 data-[state=open]:bg-white/10"
        >
          {item.labelLines ? (
            <span className="leading-5">
              {item.labelLines[0]}
              <br />
              {item.labelLines[1]}
            </span>
          ) : (
            item.label
          )}
          <ChevronDown className="h-3 w-3 shrink-0" aria-hidden />
        </DropdownMenuTrigger>
        <DropdownMenuContent
          align="start"
          className="min-w-[220px] border-border bg-background text-foreground"
        >
          {carrerasMenu.map((link) => (
            <DropdownMenuItem key={link.href} asChild>
              <Link href={link.href}>{link.label}</Link>
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    );
  }

  return (
    <Link href={item.href} className="shrink-0">
      <span
        className={cn(
          "inline-flex items-center gap-2 rounded-lg p-2 text-sm font-semibold text-white hover:bg-white/10",
        )}
      >
        {item.labelLines ? (
          <span className="text-left leading-5">
            {item.labelLines[0]}
            <br />
            {item.labelLines[1]}
          </span>
        ) : (
          item.label
        )}
        <ChevronDown className="h-3 w-3 opacity-90" aria-hidden />
      </span>
    </Link>
  );
}

export function MainNavDesktop({ items }: { items: NavItem[] }) {
  return (
    <nav className="hidden items-center gap-1 xl:flex" aria-label="Principal">
      {items.map((item) => (
        <NavItemButton key={item.href} item={item} />
      ))}
    </nav>
  );
}