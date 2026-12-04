"use client";

import { AdmissionHeader } from "@/components/career/admission-header";
import { CareerFactsBar } from "@/components/career/career-facts-bar";
import { CareerHeroBento } from "@/components/career/career-hero-bento";
import { CareerHeroFigma } from "@/components/career/career-hero-figma";
import { CareerMoreInfo } from "@/components/career/career-more-info";
import { CareerStickyLayout } from "@/components/career/career-sticky-sidebar";
import { CareerTabsSection } from "@/components/career/career-vertical-tabs";
import { FloatActionButton } from "@/components/layout/float-action-button";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteTopbar } from "@/components/layout/site-topbar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function CareerTestPage() {
  return (
    <div className="min-h-screen bg-background pb-20">
      <SiteTopbar />
      <AdmissionHeader />

      <div className="border-b border-border bg-muted/50">
        <div className="mx-auto max-w-[1280px] px-5 py-4 lg:px-[52px]">
          <p className="mb-3 text-sm text-muted-foreground">
            Test de ficha de carrera · maqueta Figma{" "}
            <span className="font-medium text-foreground">26918:159617</span>
          </p>
          <Tabs defaultValue="figma">
            <TabsList>
              <TabsTrigger value="figma">Layout Figma (HTML v1)</TabsTrigger>
              <TabsTrigger value="sidebar">Alt. sidebar sticky (HTML v2)</TabsTrigger>
            </TabsList>
            <TabsContent value="figma" className="mt-0 border-0 p-0">
              <CareerHeroFigma />
              <CareerFactsBar />
              <CareerTabsSection />
            </TabsContent>
            <TabsContent value="sidebar" className="mt-0 border-0 p-0">
              <CareerHeroBento />
              <CareerFactsBar />
              <CareerStickyLayout />
            </TabsContent>
          </Tabs>
        </div>
      </div>

      <CareerMoreInfo />
      <SiteFooter />
      <FloatActionButton />
    </div>
  );
}
