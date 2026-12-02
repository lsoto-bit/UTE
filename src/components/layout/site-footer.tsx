import Link from "next/link";

import { hrefOrPlaceholder } from "@/config/prototype";
import { footerColumns } from "@/content/navigation";

export function SiteFooter() {
  return (
    <footer className="bg-ute-navy text-white">
      <div className="mx-auto max-w-[1280px] px-5 py-12 lg:px-[52px] lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3">
            <p className="text-lg font-semibold">Universidad UTE</p>
            <p className="text-sm text-white/80">
              Prototipo navegable sin CMS — datos de demostración.
            </p>
          </div>
          {footerColumns.map((column) => (
            <div key={column.title} className="space-y-3">
              <p className="text-sm font-semibold uppercase tracking-wide text-white/90">
                {column.title}
              </p>
              <ul className="space-y-2 text-sm text-white/80">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="hover:text-white">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-10 flex flex-col gap-2 border-t border-white/15 pt-6 text-sm text-white/70 md:flex-row md:justify-between">
          <p>© {new Date().getFullYear()} Universidad UTE</p>
          <div className="flex flex-wrap gap-4">
            <Link
              href={hrefOrPlaceholder("/politica-de-privacidad")}
              className="hover:text-white"
            >
              Política de privacidad
            </Link>
            <Link
              href={hrefOrPlaceholder("/transparencia")}
              className="hover:text-white"
            >
              Transparencia
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}