"use client";

import Link from "next/link";
import { ArrowRight, ChevronRight, ExternalLink } from "lucide-react";

import type { MegaMenuConfig } from "@/content/mega-menu";
import { cn } from "@/lib/utils";

export function MegaMenuPanel({
  config,
  className,
}: {
  config: MegaMenuConfig;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "w-[min(1216px,calc(100vw-104px))] overflow-hidden rounded-sm bg-background shadow-[0_0_20px_rgba(0,0,0,0.18)]",
        className,
      )}
    >
      <div className="grid min-h-[360px] grid-cols-1 md:grid-cols-[minmax(220px,280px)_1fr_1fr]">
        <aside className="flex flex-col gap-4 bg-primary px-4 py-5 text-primary-foreground">
          <Link
            href={config.mainPage.href}
            className="flex items-center justify-between gap-2 border-b border-white/25 pb-2 text-base font-semibold hover:opacity-90"
          >
            {config.mainPage.label}
            <ArrowRight className="h-5 w-5 shrink-0" aria-hidden />
          </Link>
          <ul className="flex flex-col gap-1">
            {config.sidebarLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="flex items-center justify-between rounded px-2 py-2 text-sm hover:bg-white/10"
                >
                  {link.label}
                  <ChevronRight className="h-4 w-4 opacity-90" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </aside>

        {config.columns.map((column) => (
          <div key={column.title} className="border-t border-border p-5 md:border-t-0 md:border-l">
            <p className="mb-3 text-sm font-semibold text-foreground">{column.title}</p>
            <ul className="flex flex-col gap-1">
              {column.links.map((link) => (
                <li key={link.href + link.label}>
                  <Link
                    href={link.href}
                    className="group flex gap-3 rounded-md px-2 py-2 hover:bg-muted/60"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium text-foreground">{link.label}</p>
                      {link.description ? (
                        <p className="mt-0.5 line-clamp-2 text-sm text-muted-foreground">
                          {link.description}
                        </p>
                      ) : null}
                    </div>
                    {link.external ? (
                      <ExternalLink
                        className="mt-0.5 h-5 w-5 shrink-0 text-primary"
                        aria-hidden
                      />
                    ) : (
                      <ChevronRight
                        className="mt-0.5 h-5 w-5 shrink-0 text-primary opacity-80"
                        aria-hidden
                      />
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}