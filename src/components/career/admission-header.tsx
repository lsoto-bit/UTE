import Image from "next/image";
import Link from "next/link";
import { ChevronDown } from "lucide-react";

import { hrefOrPlaceholder } from "@/config/prototype";

const admissionNav = [
  "Carreras",
  "Posgrado",
  "Educación Continua",
  "Admisión",
  "Becas y financiamiento",
];

export function AdmissionHeader() {
  return (
    <header className="bg-ute-navy text-white">
      <div className="mx-auto flex max-w-[1280px] items-center gap-3 px-5 py-4 lg:px-[52px] lg:py-5">
        <Link href="/" className="relative block h-12 w-14 shrink-0 lg:h-14 lg:w-16">
          <Image
            src="/images/ute-logo.svg"
            alt="Universidad UTE"
            fill
            className="object-contain object-left"
            priority
          />
        </Link>
        <p className="font-heading text-lg font-semibold lg:text-xl">Admisión a la UTE</p>
      </div>
      <nav className="border-t border-white/25" aria-label="Admisión">
      <div className="mx-auto flex max-w-[1280px] flex-wrap items-center gap-4 px-5 py-3 lg:gap-6 lg:px-[52px]">
        {admissionNav.map((label) => (
          <Link
            key={label}
            href={hrefOrPlaceholder(`/admision/${label.toLowerCase().replace(/\s+/g, "-")}`)}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-white/95 hover:text-white"
          >
            {label}
            <ChevronDown className="h-4 w-4 opacity-90" aria-hidden />
          </Link>
        ))}
      </div>
      </nav>
    </header>
  );
}