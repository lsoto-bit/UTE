"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import { hrefOrPlaceholder } from "@/config/prototype";
import { MainNavDesktop } from "@/components/layout/main-nav";
import { carrerasMegaMenu } from "@/content/mega-menu";
import { mainNavItems } from "@/content/navigation";
import { cn } from "@/lib/utils";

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

        <MainNavDesktop items={mainNavItems} />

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
                  <div key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="block rounded-lg px-2 py-3 text-base font-semibold hover:bg-muted"
                    >
                      {item.label}
                    </Link>
                    {item.label === "Carreras y Programas" ? (
                      <div className="mb-2 ml-3 flex flex-col border-l border-border pl-3">
                        <Link
                          href={carrerasMegaMenu.mainPage.href}
                          onClick={() => setOpen(false)}
                          className="rounded-lg px-2 py-2 text-sm font-medium text-primary hover:bg-muted"
                        >
                          {carrerasMegaMenu.mainPage.label}
                        </Link>
                        {carrerasMegaMenu.sidebarLinks.map((link) => (
                          <Link
                            key={link.href}
                            href={link.href}
                            onClick={() => setOpen(false)}
                            className="rounded-lg px-2 py-2 text-sm hover:bg-muted"
                          >
                            {link.label}
                          </Link>
                        ))}
                      </div>
                    ) : null}
                  </div>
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