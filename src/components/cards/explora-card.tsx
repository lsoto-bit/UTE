import Link from "next/link";
import type { LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

type ExploraCardProps = {
  title: string;
  description: string;
  href: string;
  icon: LucideIcon;
  layout?: "grid" | "stack";
  className?: string;
};

export function ExploraCard({
  title,
  description,
  href,
  icon: Icon,
  layout = "grid",
  className,
}: ExploraCardProps) {
  return (
    <Link
      href={href}
      className={cn(
        "group block overflow-hidden rounded-lg shadow-[0_1px_2px_rgba(0,0,0,0.1),0_1px_3px_rgba(16,24,40,0.1)] transition-shadow hover:shadow-md",
        className,
      )}
    >
      <article
        className={cn(
          "border-b-[5px] border-primary bg-background p-6",
          layout === "stack" ? "flex gap-4" : "flex h-full flex-col gap-4",
        )}
      >
        <div
          className={cn(
            "flex items-center justify-center rounded-lg bg-black/5 p-3 text-primary",
            layout === "stack" ? "shrink-0" : "w-fit",
          )}
        >
          <Icon className="h-6 w-6" aria-hidden />
        </div>
        <div className={cn("flex flex-col gap-4", layout === "stack" && "min-w-0")}>
          <h3 className="font-heading text-xl font-semibold leading-8 text-foreground">
            {title}
          </h3>
          <p
            className={cn(
              "text-base leading-6 text-foreground",
              layout === "grid" ? "min-h-36" : "line-clamp-3",
            )}
          >
            {description}
          </p>
        </div>
      </article>
    </Link>
  );
}