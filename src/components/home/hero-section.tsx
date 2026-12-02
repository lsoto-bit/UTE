import { SiteHeader } from "@/components/layout/site-header";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-ute-navy text-white">
      {/* Desktop: topbar + hero stack */}
      <div className="relative hidden min-h-[680px] lg:block">
        <SiteHeader overlay />
        <div
          className="absolute inset-0 bg-gradient-to-br from-[#0a57ad] via-[#052c58] to-[#041f3f]"
          aria-hidden
        />
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 20%, #5cbe4f 0%, transparent 45%), radial-gradient(circle at 80% 10%, #1a63b8 0%, transparent 40%)",
          }}
          aria-hidden
        />
        <div className="relative mx-auto flex max-w-[1280px] flex-col justify-end px-[52px] pb-16 pt-40">
          <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-white/80">
            Universidad UTE
          </p>
          <h1 className="max-w-2xl font-heading text-4xl font-semibold leading-tight md:text-5xl">
            Construimos el futuro con excelencia académica
          </h1>
          <p className="mt-4 max-w-xl text-lg text-white/85">
            Explora carreras, campus, admisión y vida universitaria en un solo
            lugar.
          </p>
        </div>
      </div>
      {/* Mobile: full-bleed banner */}
      <div className="relative min-h-[640px] lg:hidden">
        <SiteHeader overlay />
        <div
          className="absolute inset-0 bg-gradient-to-b from-[#0a57ad] to-[#052c58]"
          aria-hidden
        />
        <div className="relative flex min-h-[640px] flex-col justify-end px-5 pb-10 pt-24">
          <h1 className="font-heading text-3xl font-semibold leading-tight">
            Universidad UTE
          </h1>
          <p className="mt-3 text-base text-white/85">
            Tu camino empieza aquí: admisión, carreras y campus.
          </p>
        </div>
      </div>
    </section>
  );
}