"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useState } from "react";

import {
  CareerTabNav,
  CareerTabPanel,
} from "@/components/career/career-vertical-tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { CareerTabId } from "@/content/arquitectura";

export function CareerStickyLayout() {
  const [active, setActive] = useState<CareerTabId>("perfil");

  return (
    <section className="bg-background py-10 lg:py-12">
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-8 px-5 lg:grid-cols-[1fr_320px] lg:px-[52px]">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[220px_1fr]">
          <CareerTabNav active={active} onSelect={setActive} />
          <CareerTabPanel id={active} />
        </div>
        <aside id="sidebar-conversion" className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-lg border border-border bg-card p-5 shadow-md">
            <p className="text-xs font-bold uppercase tracking-wide text-primary">
              Admisiones abril 2027
            </p>
            <h3 className="mt-2 font-heading text-xl font-semibold text-foreground">
              Postula a Arquitectura
            </h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Completa tus datos y un asesor de admisión te contactará en 24–48 horas.
            </p>
            <form className="mt-4 space-y-3" action="#postular" id="postular">
              <div className="space-y-1.5">
                <Label htmlFor="sb-nombre">Nombre</Label>
                <Input id="sb-nombre" required placeholder="Tu nombre" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="sb-correo">Correo</Label>
                <Input id="sb-correo" type="email" required placeholder="tu@correo.com" />
              </div>
              <Button
                type="submit"
                variant="brand"
                className="w-full font-bold text-brand-foreground-on-muted"
              >
                Postula ahora
                <ArrowRight className="h-4 w-4" />
              </Button>
            </form>
            <Link
              href="#malla"
              className="mt-3 block text-center text-sm font-semibold text-primary hover:underline"
            >
              Ver requisitos de admisión
            </Link>
          </div>
        </aside>
      </div>
    </section>
  );
}
