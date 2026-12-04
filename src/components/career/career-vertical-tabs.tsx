"use client";

import { useState } from "react";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  careerSemesters,
  careerTabContent,
  careerTabs,
  type CareerTabId,
} from "@/content/arquitectura";
import { cn } from "@/lib/utils";

export function CareerTabsSection({ className }: { className?: string }) {
  const [active, setActive] = useState<CareerTabId>("perfil");

  return (
    <section className={cn("bg-background py-10 lg:py-12", className)}>
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-8 px-5 lg:grid-cols-[264px_1fr] lg:px-[52px]">
        <CareerTabNav active={active} onSelect={setActive} />
        <CareerTabPanel id={active} />
      </div>
    </section>
  );
}

export function CareerTabNav({
  active,
  onSelect,
}: {
  active: CareerTabId;
  onSelect: (id: CareerTabId) => void;
}) {
  return (
    <nav className="flex flex-col" aria-label="Secciones de la carrera">
      {careerTabs.map((tab) => (
        <button
          key={tab.id}
          type="button"
          onClick={() => onSelect(tab.id)}
          className={cn(
            "border-b border-border px-5 py-4 text-left text-base transition-colors",
            active === tab.id
              ? "border-l-4 border-l-primary font-semibold text-foreground"
              : "font-normal text-muted-foreground hover:text-foreground",
          )}
        >
          {tab.label}
        </button>
      ))}
    </nav>
  );
}

export function CareerTabPanel({ id }: { id: CareerTabId }) {
  const panel = careerTabContent[id];

  return (
    <div className="min-h-[200px] pt-2 lg:pt-5">
      <h2 className="font-heading text-3xl font-semibold leading-tight text-foreground lg:text-4xl">
        {panel.title}
      </h2>
      <div className="mt-6 space-y-4 text-base leading-7 text-foreground">
        {panel.body.map((p) => (
          <p key={p.slice(0, 32)}>{p}</p>
        ))}
      </div>
      {panel.bullets?.length ? (
        <ul className="mt-6 list-disc space-y-2 pl-5 text-foreground">
          {panel.bullets.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      ) : null}
      {id === "plan" ? <MallaSemesters /> : null}
    </div>
  );
}

function MallaSemesters() {
  const first = careerSemesters[0]?.id ?? "s1";
  return (
    <div className="mt-10" id="malla">
      <Tabs defaultValue={first}>
        <TabsList className="h-auto flex-wrap gap-1 border-0 bg-transparent p-0">
          {careerSemesters.map((sem) => (
            <TabsTrigger
              key={sem.id}
              value={sem.id}
              className="rounded-full border border-border data-[state=active]:border-primary"
            >
              {sem.label}
            </TabsTrigger>
          ))}
        </TabsList>
        {careerSemesters.map((sem) => (
          <TabsContent
            key={sem.id}
            value={sem.id}
            className="mt-4 rounded-lg border border-border bg-muted/40 p-5"
          >
            <p className="text-sm font-semibold text-primary">{sem.project}</p>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {sem.courses.map((c) => (
                <li key={c} className="text-sm text-foreground">
                  {c}
                </li>
              ))}
            </ul>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}