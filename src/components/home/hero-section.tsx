"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

import { SiteHeader } from "@/components/layout/site-header";
import { Button } from "@/components/ui/button";
import { heroHeadline } from "@/content/home";
import { cn } from "@/lib/utils";

const HERO_SLIDES = 6;

export function HeroSection() {
  const [activeSlide, setActiveSlide] = useState(0);

  const prev = () =>
    setActiveSlide((i) => (i === 0 ? HERO_SLIDES - 1 : i - 1));
  const next = () =>
    setActiveSlide((i) => (i === HERO_SLIDES - 1 ? 0 : i + 1));

  return (
    <section className="relative overflow-hidden bg-ute-navy text-white">
      <div className="relative hidden min-h-[680px] lg:block">
        <SiteHeader overlay />
        <Image
          src="/images/home/hero-desktop.jpg"
          alt=""
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/20 to-black/50"
          aria-hidden
        />
        <div className="relative mx-auto flex min-h-[680px] max-w-[1280px] flex-col justify-end px-[52px] pb-16 pt-28">
          <div className="max-w-2xl pr-0 lg:pr-20">
            <h1 className="font-heading text-4xl font-bold leading-[52px] tracking-tight md:text-5xl">
              {heroHeadline.line1}
              <br />
              {heroHeadline.line2}
            </h1>
          </div>
          <SliderControls
            className="mt-10 justify-end"
            active={activeSlide}
            total={HERO_SLIDES}
            onPrev={prev}
            onNext={next}
            onSelect={setActiveSlide}
            onColor
          />
        </div>
      </div>

      <div className="relative min-h-[640px] lg:hidden">
        <SiteHeader overlay />
        <Image
          src="/images/home/hero-mobile.jpg"
          alt=""
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/35" aria-hidden />
        <div className="relative flex min-h-[640px] flex-col justify-end px-5 pb-10 pt-24">
          <h1 className="font-heading text-3xl font-bold leading-tight">
            {heroHeadline.line1}
            <br />
            {heroHeadline.line2}
          </h1>
          <SliderControls
            className="mt-8 justify-start"
            active={activeSlide}
            total={HERO_SLIDES}
            onPrev={prev}
            onNext={next}
            onSelect={setActiveSlide}
            onColor
          />
        </div>
      </div>
    </section>
  );
}

function SliderControls({
  active,
  total,
  onPrev,
  onNext,
  onSelect,
  onColor,
  className,
}: {
  active: number;
  total: number;
  onPrev: () => void;
  onNext: () => void;
  onSelect: (index: number) => void;
  onColor?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <Button
        type="button"
        variant="outline"
        size="icon"
        onClick={onPrev}
        className={cn(
          "h-10 w-10 rounded-full border-white/70 bg-transparent text-white hover:bg-white/10",
          !onColor && "border-border text-foreground",
        )}
        aria-label="Anterior"
      >
        <ChevronLeft className="h-4 w-4" />
      </Button>
      <Button
        type="button"
        variant="outline"
        size="icon"
        onClick={onNext}
        className={cn(
          "h-10 w-10 rounded-full border-white/70 bg-transparent text-white hover:bg-white/10",
          !onColor && "border-border text-foreground",
        )}
        aria-label="Siguiente"
      >
        <ChevronRight className="h-4 w-4" />
      </Button>
      <div className="ml-2 flex items-center gap-1.5" role="tablist" aria-label="Diapositivas">
        {Array.from({ length: total }).map((_, i) => (
          <button
            key={i}
            type="button"
            role="tab"
            aria-selected={i === active}
            onClick={() => onSelect(i)}
            className={cn(
              "h-1.5 rounded-full transition-all",
              i === active
                ? "w-6 bg-primary"
                : "w-4 bg-white/50",
            )}
          />
        ))}
      </div>
    </div>
  );
}