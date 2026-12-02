"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useMemo, useState } from "react";

import { SiteHeader } from "@/components/layout/site-header";
import { Button } from "@/components/ui/button";
import { hrefOrPlaceholder } from "@/config/prototype";
import { HERO_SLIDE_COUNT, heroSlides } from "@/content/hero";
import { cn } from "@/lib/utils";

export function HeroSection() {
  const slideCount = heroSlides.length;
  const [activeSlide, setActiveSlide] = useState(0);
  const slide = heroSlides[activeSlide] ?? heroSlides[0]!;

  const title = useMemo(() => {
    if (typeof slide.title === "string") {
      return <span>{slide.title}</span>;
    }
    return (
      <>
        {slide.title.line1}
        {slide.title.line2 ? (
          <>
            <br />
            {slide.title.line2}
          </>
        ) : null}
      </>
    );
  }, [slide]);

  const prev = () => setActiveSlide((i) => (i === 0 ? slideCount - 1 : i - 1));
  const next = () => setActiveSlide((i) => (i === slideCount - 1 ? 0 : i + 1));

  const dotIndex = Math.min(activeSlide, HERO_SLIDE_COUNT - 1);

  return (
    <section className="relative overflow-hidden bg-ute-navy text-white">
      <div className="relative hidden min-h-[680px] lg:block">
        <SiteHeader overlay />
        <Image
          key={slide.desktopImage}
          src={slide.desktopImage}
          alt=""
          fill
          priority
          className="object-cover transition-opacity duration-500"
          sizes="100vw"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/20 to-black/50"
          aria-hidden
        />
        <div className="relative mx-auto flex min-h-[680px] max-w-[1280px] flex-col justify-end px-[52px] pb-16 pt-28">
          <div className="max-w-3xl space-y-4">
            <h1 className="font-heading text-4xl font-bold leading-[52px] tracking-tight md:text-5xl">
              {title}
            </h1>
            {slide.subtitle ? (
              <div className="space-y-1 text-lg text-white/90">
                {slide.subtitle.primary ? (
                  <p className="text-2xl font-normal">{slide.subtitle.primary}</p>
                ) : null}
                {slide.subtitle.secondary ? (
                  <p className="text-xl">{slide.subtitle.secondary}</p>
                ) : null}
              </div>
            ) : null}
            {slide.showAdmisionCta ? (
              <Button asChild variant="default" size="lg" className="mt-2">
                <Link href={hrefOrPlaceholder("/admision")}>
                  Admisión
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            ) : null}
          </div>
          <SliderControls
            className="mt-10 justify-end"
            active={dotIndex}
            total={HERO_SLIDE_COUNT}
            onPrev={prev}
            onNext={next}
            onSelect={(i) => setActiveSlide(Math.min(i, slideCount - 1))}
            onColor
          />
        </div>
      </div>

      <div className="relative min-h-[640px] lg:hidden">
        <SiteHeader overlay />
        <Image
          key={slide.mobileImage}
          src={slide.mobileImage}
          alt=""
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/35" aria-hidden />
        <div className="relative flex min-h-[640px] flex-col justify-end gap-5 px-5 pb-10 pt-24">
          <h1 className="font-heading text-[32px] font-bold leading-9">{title}</h1>
          {slide.subtitle ? (
            <div className="space-y-1 text-white">
              {slide.subtitle.primary ? (
                <p className="text-2xl leading-9">{slide.subtitle.primary}</p>
              ) : null}
              {slide.subtitle.secondary ? (
                <p className="text-xl leading-8">{slide.subtitle.secondary}</p>
              ) : null}
            </div>
          ) : null}
          {slide.showAdmisionCta ? (
            <Button asChild className="w-fit gap-2" size="lg">
              <Link href={hrefOrPlaceholder("/admision")}>
                Admisión
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          ) : null}
          <SliderControls
            active={dotIndex}
            total={HERO_SLIDE_COUNT}
            onPrev={prev}
            onNext={next}
            onSelect={(i) => setActiveSlide(Math.min(i, slideCount - 1))}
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
      <div
        className="ml-2 flex items-center gap-1.5"
        role="tablist"
        aria-label="Diapositivas"
      >
        {Array.from({ length: total }).map((_, i) => (
          <button
            key={i}
            type="button"
            role="tab"
            aria-selected={i === active}
            onClick={() => onSelect(i)}
            className={cn(
              "h-1.5 rounded-full transition-all",
              i === active ? "w-6 bg-primary" : "w-4 bg-white/50",
            )}
          />
        ))}
      </div>
    </div>
  );
}