import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function CareerMoreInfo() {
  return (
    <section className="border-t border-border bg-muted/30 py-12">
      <div className="mx-auto grid max-w-[1280px] gap-10 px-5 lg:grid-cols-[2fr_1fr] lg:px-[52px]">
        <div className="space-y-5">
          <h2 className="font-heading text-3xl font-semibold text-foreground lg:text-4xl">
            ¿Necesitas más información?
          </h2>
          <p className="max-w-2xl text-muted-foreground">
            Aquí podrás revisar en detalle los contenidos, las rutas de admisión y los
            documentos oficiales de la carrera de Arquitectura.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button asChild variant="outline">
              <Link href="#brochure">
                Brochure de la carrera
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="#ces">
                Resolución CES
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="#malla">
                Plan de estudios
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
        <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
          <h3 className="text-xl font-semibold text-foreground">¿Te quedaron dudas?</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Déjanos tu correo y te enviamos la guía de admisión.
          </p>
          <form className="mt-4 space-y-3" action="#postular">
            <div className="space-y-2">
              <Label htmlFor="career-email">Correo electrónico</Label>
              <Input id="career-email" type="email" placeholder="tu@correo.com" required />
            </div>
            <Button type="submit" className="w-full">
              Enviar información
              <ArrowRight className="h-4 w-4" />
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}