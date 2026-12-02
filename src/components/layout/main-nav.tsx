"use client";

import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { useCallback, useRef, useState } from "react";

import { MegaMenuPanel } from "@/components/layout/mega-menu-panel";
import { megaMenuByNavLabel } from "@/content/mega-menu";
import type { NavItem } from "@/content/navigation";
import { cn } from "@/lib/utils";

function NavMegaMenu({ item }: { item: NavItem }) {
  const config = megaMenuByNavLabel[item.label];
  const [open, setOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearCloseTimer = useCallback(() => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  }, []);

  const scheduleClose = useCallback(() => {
    clearCloseTimer();
    closeTimer.current = setTimeout(() => setOpen(false), 120);
  }, [clearCloseTimer]);

  const openMenu = useCallback(() => {
    clearCloseTimer();
    setOpen(true);
  }, [clearCloseTimer]);

  if (!config) return null;

  return (
    <div
      className="relative"
      onMouseEnter={openMenu}
      onMouseLeave={scheduleClose}
      onFocus={openMenu}
      onBlur={scheduleClose}
    >
      <button
        type="button"
        className={cn(
          "inline-flex items-center gap-2 rounded-lg p-2 text-left text-sm font-semibold text-white outline-none hover:bg-white/10",
          open && "bg-white/10",
        )}
        aria-expanded={open}
        aria-haspopup="true"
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
        <ChevronDown
          className={cn("h-3 w-3 shrink-0 transition-transform", open && "rotate-180")}
          aria-hidden
        />
      </button>
      {open ? (
        <div
          className="absolute left-0 top-full z-50 pt-3"
          onMouseEnter={openMenu}
          onMouseLeave={scheduleClose}
        >
          <div className="h-0 w-0 border-x-8 border-b-8 border-x-transparent border-b-background" />
          <MegaMenuPanel config={config} />
        </div>
      ) : null}
    </div>
  );
}

function NavItemButton({ item }: { item: NavItem }) {
  if (megaMenuByNavLabel[item.label]) {
    return <NavMegaMenu item={item} />;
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
