import Link from "next/link";
import {
  ArrowRight,
  CalendarClock,
  Download,
  GraduationCap,
  University,
  UserRound,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { careerFacts } from "@/content/arquitectura";
import { cn } from "@/lib/utils";

const iconMap = {
  graduation: GraduationCap,
  calendar: CalendarClock,
  contact: UserRound,
  university: University,
} as const;

export function CareerFactsBar() {
  return (
    <section className="border-b border-border bg-background">
      <div className="mx-auto max-w-[1280px] px-5 lg:px-[52px]">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="grid grid-cols-1 gap-0 sm:grid-cols-2 lg:col-span-9 lg:grid-cols-4 lg:border-r lg:border-border">
            {careerFacts.map((fact, i) => {
              const Icon = iconMap[fact.icon];
              return (
                <div
                  key={fact.label}
                  className={cn(
                    "flex gap-3 border-b border-border p-6",
                    i < careerFacts.length - 1 && "lg:border-r lg:border-border",
                  )}
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-black/5">
                    <Icon className="h-6 w-6 text-primary" aria-hidden />
                  </div>
                  <div className="text-sm leading-5">
                    <p className="text-muted-foreground">{fact.label}</p>
                    <p className="font-semibold text-foreground">{fact.value}</p>
                  </div>
                </div>
              );
            })}
          </div>
          <AccreditationCard />
        </div>
        <div className="flex flex-wrap gap-4 border-t border-border py-5">
          <Button asChild variant="outline" className="flex-1 sm:flex-none">
            <Link href="#ces">
              Resolución CES
              <Download className="h-4 w-4" />
            </Link>
          </Button>
          <Button asChild variant="outline" className="flex-1 sm:flex-none">
            <Link href="#brochure">
              Brochure
              <Download className="h-4 w-4" />
            </Link>
          </Button>
          <Button asChild variant="outline" className="flex-1 sm:flex-none">
            <Link href="#plan">
              Ver malla de la carrera
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

function AccreditationCard() {
  return (
    <div className="bg-ute-navy p-6 text-white lg:col-span-3">
      <p className="text-sm text-white/85">Acreditación internacional</p>
      <p className="mt-1 text-3xl font-semibold">6 años</p>
      <div className="my-3 h-px bg-white/30" />
      <Link
        href="#descargar"
        className="inline-flex items-center gap-2 text-sm font-semibold hover:underline"
      >
        Descargar
        <Download className="h-4 w-4" />
      </Link>
    </div>
  );
}