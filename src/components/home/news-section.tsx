"use client";

import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef } from "react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { newsItems } from "@/content/home";

export function NewsSection() {
  const scrollerRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: -1 | 1) => {
    const node = scrollerRef.current;
    if (!node) return;
    const amount = direction * (node.clientWidth * 0.85);
    node.scrollBy({ left: amount, behavior: "smooth" });
  };

  return (
    <section className="py-10 lg:py-16">
      <div className="mx-auto max-w-[1280px] px-5 lg:px-[52px]">
        <div className="flex items-end justify-between gap-4">
          <h2 className="font-heading text-3xl font-semibold lg:text-[40px]">
            Noticias
          </h2>
          <Button variant="link" className="hidden lg:inline-flex" asChild>
            <Link href="/noticias">Ver todas</Link>
          </Button>
        </div>

        <div className="relative mt-6 hidden lg:block">
          <div className="absolute -top-2 right-0 z-10 flex gap-2">
            <Button
              type="button"
              variant="outline"
              size="icon"
              onClick={() => scroll(-1)}
              aria-label="Anterior"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button
              type="button"
              variant="outline"
              size="icon"
              onClick={() => scroll(1)}
              aria-label="Siguiente"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
          <div
            ref={scrollerRef}
            className="flex gap-6 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {newsItems.map((item) => (
              <NewsCard
                key={item.href}
                {...item}
                className="min-w-[360px] flex-1"
              />
            ))}
          </div>
        </div>

        <div className="mt-5 space-y-4 lg:hidden">
          {newsItems.map((item) => (
            <NewsCard key={item.href} {...item} />
          ))}
          <Button variant="link" className="px-0" asChild>
            <Link href="/noticias">Ver todas las noticias</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

function NewsCard({
  title,
  excerpt,
  date,
  href,
  className,
}: (typeof newsItems)[number] & { className?: string }) {
  return (
    <Card className={className}>
      <CardContent className="p-0">
        <Link href={href} className="block overflow-hidden rounded-lg">
          <div
            className="aspect-[16/9] bg-gradient-to-br from-primary/30 to-ute-navy/80"
            aria-hidden
          />
          <div className="space-y-2 p-4">
            <p className="text-xs font-semibold text-muted-foreground">{date}</p>
            <h3 className="text-lg font-semibold leading-snug">{title}</h3>
            <p className="line-clamp-2 text-sm text-muted-foreground">
              {excerpt}
            </p>
          </div>
        </Link>
      </CardContent>
    </Card>
  );
}