"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronDown, Menu } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import { hrefOrPlaceholder } from "@/config/prototype";
import { mainNavItems } from "@/content/navigation";
import { cn } from "@/lib/utils";

function NavMenuButton({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <button
      type="button"
      className={cn(
        "inline-flex items-center gap-2 rounded-lg p-2 text-left text-sm font-semibold text-white hover:bg-white/10",
        className,
      )}
    >
      {children}
      <ChevronDown className="h-3 w-3 shrink-0 opacity-90" aria-hidden />
    </button>
  );
}

export function SiteHeader({ overlay = true }: { overlay?: boolean }) {
  const [open, setOpen] = useState(false);

  return (
    <header
      className={cn(
        "z-20 w-full text-white",
        overlay
          ? "absolute inset-x-0 top-0 bg-[rgba(4,31,63,0.7)] backdrop-blur-[2px]"
          : "relative bg-ute-navy",
      )}
    >
      <div className="mx-auto flex max-w-[1280px] items-center justify-between px-5 py-4 lg:px-[52px] lg:py-6">
        <Link href="/" className="relative block h-10 w-14 shrink-0 lg:h-16 lg:w-20">
          <Image
            src="/images/ute-logo.svg"
            alt="Universidad UTE"
            fill
            className="object-contain object-left"
            priority
          />
        </Link>

        <nav className="hidden items-center gap-1 xl:flex" aria-label="Principal">
          {mainNavItems.map((item) => (
            <Link key={item.href} href={item.href} className="shrink-0">
              <NavMenuButton>
                {item.labelLines ? (
                  <span className="leading-5">
                    {item.labelLines[0]}
                    <br />
                    {item.labelLines[1]}
                  </span>
                ) : (
                  item.label
                )}
              </NavMenuButton>
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Button
            asChild
            variant="brand"
            size="lg"
            className="font-semibold text-[#1b3918]"
          >
            <Link href={hrefOrPlaceholder("/admision")}>Admisión</Link>
          </Button>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <Button asChild variant="brand" size="sm" className="font-semibold text-[#1b3918]">
            <Link href={hrefOrPlaceholder("/admision")}>Admisión</Link>
          </Button>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="text-white hover:bg-white/10"
                aria-label="Abrir menú"
              >
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="overflow-y-auto">
              <div className="mt-8 flex flex-col gap-1">
                {mainNavItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="rounded-lg px-2 py-3 text-base font-semibold hover:bg-muted"
                  >
                    {item.label}
                  </Link>
                ))}
                <Link
                  href="/buscar"
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-2 py-3 text-base font-semibold hover:bg-muted"
                >
                  Buscar
                </Link>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}