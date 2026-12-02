import { ExploraCard } from "@/components/cards/explora-card";
import { exploraCards } from "@/content/home";

export function ExploraSection() {
  return (
    <section className="bg-muted/50 py-10 lg:py-16">
      <div className="mx-auto max-w-[1280px] px-5 lg:px-[52px]">
        <h2 className="font-heading text-3xl font-semibold text-foreground lg:text-[40px] lg:leading-[52px]">
          Explora la UTE
        </h2>
        <div className="mt-6 hidden grid-cols-1 gap-4 sm:grid-cols-2 lg:grid xl:grid-cols-3 xl:gap-6">
          {exploraCards.map((card) => (
            <ExploraCard key={card.href} {...card} layout="grid" />
          ))}
        </div>
        <div className="mt-5 flex flex-col gap-3 lg:hidden">
          {exploraCards.map((card) => (
            <ExploraCard key={card.href} {...card} layout="stack" />
          ))}
        </div>
      </div>
    </section>
  );
}