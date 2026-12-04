"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { careerMeta } from "@/content/arquitectura";
import { cn } from "@/lib/utils";

const slides = [
  "/images/career/hero-gallery-1.jpg",
  "/images/career/hero-gallery-1.jpg",
];

export function CareerHeroFigma() {
  const [index, setIndex] = useState(0);

  return (
    <section className="border-b border-border bg-background">
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-10 px-5 py-10 lg:grid-cols-2 lg:gap-10 lg:px-[52px] lg:py-10">
        <div className="flex flex-col gap-6 pt-5">
          <Badge variant="info" className="w-fit rounded-md px-3 py-1 text-sm">
            {careerMeta.badge}
          </Badge>
          <div className="space-y-2">
            <h1 className="font-heading text-4xl font-semibold leading-tight text-foreground lg:text-5xl lg:leading-[1.15]">
              {careerMeta.title}
            </h1>
            <p className="text-lg text-foreground">{careerMeta.tagline}</p>
          </div>
          <div className="flex flex-wrap gap-4">
            <Button asChild size="lg" className="h-12">
              <Link href="#postular">
                Me interesa postular a esta carrera
                <ArrowRight className="h-5 w-5" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="h-12">
              <Link href="#facultad">
                Conoce más de la carrera en la Facultad
                <ExternalLink className="h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <div className="relative aspect-[3/2] w-full overflow-hidden rounded-lg bg-muted">
            <Image
              src={slides[index]!}
              alt=""
              fill
              className="object-cover"
              sizes="(max-width:1024px) 100vw, 50vw"
              priority
            />
          </div>
          <div className="flex items-center gap-3">
            <Button
              type="button"
              variant="outline"
              size="icon"
              className="border-primary text-primary opacity-50"
              onClick={() => setIndex((i) => (i === 0 ? slides.length - 1 : i - 1))}
              aria-label="Anterior"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button
              type="button"
              variant="outline"
              size="icon"
              className="border-primary text-primary"
              onClick={() => setIndex((i) => (i === slides.length - 1 ? 0 : i + 1))}
              aria-label="Siguiente"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
            <div className="flex gap-1.5">
              {slides.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`Imagen ${i + 1}`}
                  onClick={() => setIndex(i)}
                  className={cn(
                    "h-1.5 rounded-full transition-all",
                    i === index ? "w-6 bg-primary" : "w-5 bg-black/20",
                  )}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}