"use client";

import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useRef, useState } from "react";

import { NewsCard } from "@/components/cards/news-card";
import { Button } from "@/components/ui/button";
import { hrefOrPlaceholder } from "@/config/prototype";
import { newsItems } from "@/content/home";
import { cn } from "@/lib/utils";

const DOTS = 5;

export function NewsSection() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [dot, setDot] = useState(0);

  const scroll = (direction: -1 | 1) => {
    const node = scrollerRef.current;
    if (!node) return;
    const card = node.querySelector("article");
    const step = card ? card.clientWidth + 24 : node.clientWidth * 0.9;
    node.scrollBy({ left: direction * step, behavior: "smooth" });
    setDot((d) =>
      Math.max(0, Math.min(DOTS - 1, d + (direction > 0 ? 1 : -1))),
    );
  };

  return (
    <section className="bg-[#f8f4ef] py-10 lg:py-16">
      <div className="mx-auto max-w-[1280px] px-5 lg:px-[52px]">
        <h2 className="font-heading text-3xl font-semibold text-foreground lg:text-[40px] lg:leading-[52px]">
          Noticias
        </h2>

        <div className="relative mt-8 hidden lg:block">
          <div
            ref={scrollerRef}
            className="flex gap-6 overflow-x-auto pb-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {newsItems.map((item) => (
              <NewsCard key={item.href} {...item} />
            ))}
          </div>
          <div className="flex items-center justify-between gap-4 border-t border-border/60 pt-4">
            <div className="flex items-center gap-3">
              <Button
                type="button"
                variant="outline"
                size="icon"
                className="rounded-full"
                onClick={() => scroll(-1)}
                aria-label="Noticias anteriores"
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button
                type="button"
                variant="outline"
                size="icon"
                className="rounded-full"
                onClick={() => scroll(1)}
                aria-label="Noticias siguientes"
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
              <div className="flex items-center gap-1.5">
                {Array.from({ length: DOTS }).map((_, i) => (
                  <span
                    key={i}
                    className={cn(
                      "h-1.5 rounded-full transition-all",
                      i === dot ? "w-6 bg-primary" : "w-4 bg-muted-foreground/30",
                    )}
                    aria-hidden
                  />
                ))}
              </div>
            </div>
            <Button variant="link" className="gap-1 text-primary" asChild>
              <Link href={hrefOrPlaceholder("/noticias")}>
                Ver todas las noticias
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>

        <div className="mt-6 space-y-6 lg:hidden">
          {newsItems.map((item) => (
            <NewsCard key={item.href} {...item} className="w-full max-w-none" />
          ))}
          <Button variant="link" className="gap-1 px-0 text-primary" asChild>
            <Link href={hrefOrPlaceholder("/noticias")}>
              Ver todas las noticias
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}