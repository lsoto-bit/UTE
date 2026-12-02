import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import {
  vidaUniversitariaDesktop,
  vidaUniversitariaMobile,
} from "@/content/home";

export function VidaUniversitariaSection() {
  return (
    <section className="bg-muted/50 py-10 lg:py-16">
      <div className="mx-auto max-w-[1280px] px-5 lg:px-[52px]">
        <h2 className="font-heading text-2xl font-semibold lg:text-[40px] lg:leading-[52px]">
          Vida universitaria
        </h2>
        <div className="mt-6 hidden gap-6 lg:grid lg:grid-cols-2">
          {vidaUniversitariaDesktop.map((item) => (
            <SpotlightCard key={item.href} {...item} />
          ))}
        </div>
        <div className="mt-5 space-y-4 lg:hidden">
          {vidaUniversitariaMobile.map((item) => (
            <SpotlightCard key={item.href} {...item} compact />
          ))}
        </div>
      </div>
    </section>
  );
}

function SpotlightCard({
  title,
  description,
  cta,
  href,
  image,
  compact,
}: (typeof vidaUniversitariaDesktop)[number] & { compact?: boolean }) {
  return (
    <article className="overflow-hidden rounded-lg border border-border bg-background shadow-sm">
      <div className="relative aspect-[21/9] w-full">
        <Image
          src={image}
          alt=""
          fill
          className="object-cover"
          sizes="(max-width: 1024px) 100vw, 576px"
        />
      </div>
      <div className={compact ? "space-y-2 p-4" : "space-y-3 p-6"}>
        <h3 className="text-lg font-semibold leading-snug lg:text-xl">{title}</h3>
        <p className="text-sm text-muted-foreground lg:text-base">{description}</p>
        <Button asChild variant="default" size={compact ? "sm" : "lg"}>
          <Link href={href}>{cta}</Link>
        </Button>
      </div>
    </article>
  );
}