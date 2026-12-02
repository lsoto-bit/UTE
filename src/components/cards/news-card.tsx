import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export type NewsCardData = {
  title: string;
  date: string;
  category: string;
  href: string;
  image: string;
};

export function NewsCard({
  title,
  date,
  category,
  href,
  image,
  className,
}: NewsCardData & { className?: string }) {
  return (
    <article
      className={cn(
        "relative flex w-[300px] shrink-0 flex-col overflow-hidden rounded-lg bg-background shadow-[0_1px_2px_-1px_rgba(0,0,0,0.1),0_1px_3px_0px_rgba(16,24,40,0.1)] lg:w-[376px]",
        className,
      )}
    >
      <div className="relative aspect-[280/373] w-full">
        <Image
          src={image}
          alt=""
          fill
          className="object-cover"
          sizes="(max-width: 768px) 300px, 376px"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-transparent to-black/20"
          aria-hidden
        />
      </div>
      <div className="absolute bottom-5 left-5 right-5 rounded-lg border border-border bg-background p-4 shadow-sm">
        <div className="mb-2 flex items-center justify-between gap-2">
          <Badge variant="info" className="shrink-0 text-xs">
            {category}
          </Badge>
          <time className="shrink-0 text-xs text-foreground">{date}</time>
        </div>
        <h3 className="mb-3 line-clamp-3 text-base font-semibold leading-6 text-foreground">
          {title}
        </h3>
        <Button asChild size="sm" className="ml-auto gap-1">
          <Link href={href}>
            Ver más
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
      </div>
    </article>
  );
}