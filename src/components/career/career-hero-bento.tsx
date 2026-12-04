import Link from "next/link";
import { ArrowRight, Download } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { careerMeta } from "@/content/arquitectura";

export function CareerHeroBento() {
  return (
    <section className="border-b border-border bg-gradient-to-b from-muted to-background py-10 lg:py-12">
      <div className="mx-auto max-w-[1280px] px-5 lg:px-[52px]">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <nav
              aria-label="Breadcrumb"
              className="mb-4 flex flex-wrap items-center gap-2 text-xs font-medium text-muted-foreground"
            >
              <Link href="/" className="hover:text-primary">
                Inicio
              </Link>
              <span aria-hidden>›</span>
              <Link href="#admision" className="hover:text-primary">
                Admisiones
              </Link>
              <span aria-hidden>›</span>
              <span className="font-semibold text-foreground">{careerMeta.title}</span>
            </nav>
            <Badge variant="brand" className="mb-4 rounded-full px-4 py-1.5 text-xs uppercase tracking-wide">
              {careerMeta.taglineCampaign}
            </Badge>
            <h1 className="font-heading text-4xl font-bold tracking-tight text-ute-navy sm:text-5xl lg:text-[3.25rem] lg:leading-tight">
              {careerMeta.title}
            </h1>
            <p className="mt-2 text-lg font-semibold text-foreground">{careerMeta.heroHeadline}</p>
            <p className="mt-3 max-w-2xl text-muted-foreground">{careerMeta.heroLead}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button asChild variant="brand" size="lg" className="font-bold text-brand-foreground-on-muted">
                <Link href="#postular">
                  Postula en línea
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="#plan">
                  <Download className="h-4 w-4" />
                  Descargar malla PDF
                </Link>
              </Button>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3 lg:col-span-5">
            <BentoCard title="Taller vivo" text="Proyectos desde el semestre 1 con jurados externos." />
            <BentoCard title="Portafolio" text="Entregables digitales listos para ferias y prácticas." className="mt-6" />
            <BentoCard title="Campus" text="Laboratorios de maqueta y fabricación digital." className="col-span-2" />
          </div>
        </div>
      </div>
    </section>
  );
}

function BentoCard({
  title,
  text,
  className,
}: {
  title: string;
  text: string;
  className?: string;
}) {
  return (
    <div
      className={`rounded-lg border border-border bg-card p-4 shadow-sm ${className ?? ""}`}
    >
      <p className="font-semibold text-foreground">{title}</p>
      <p className="mt-1 text-sm text-muted-foreground">{text}</p>
    </div>
  );
}