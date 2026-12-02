import Link from "next/link";

import { hrefOrPlaceholder } from "@/config/prototype";
import { ChevronDown, ExternalLink, Search, UserRound } from "lucide-react";

export function SiteTopbar() {
  return (
    <div className="hidden border-b border-border bg-background lg:block">
      <div className="mx-auto flex h-[53px] max-w-[1280px] items-center gap-5 px-[52px] py-2">
        <Link
          href="https://ute.edu.ec"
          className="inline-flex items-center gap-2 rounded-full p-2 text-sm font-semibold text-foreground hover:bg-muted"
        >
          Ir a UTE
          <ExternalLink className="h-4 w-4" aria-hidden />
        </Link>
        <span className="h-5 w-px bg-border" aria-hidden />
        <div className="flex flex-1 items-center">
          <Link
            href={hrefOrPlaceholder("/buscar")}
            className="flex h-9 w-full max-w-xs items-center gap-2 rounded border border-foreground px-3 text-sm shadow-sm transition-colors hover:bg-muted/40"
          >
            <Search className="h-5 w-5 shrink-0" aria-hidden />
            <span>Buscar</span>
          </Link>
        </div>
        <Link
          href={hrefOrPlaceholder("/biblioteca-cochrane")}
          className="text-sm font-semibold text-foreground hover:text-primary"
        >
          Biblioteca Cochrane
        </Link>
        <span className="h-5 w-px bg-border" aria-hidden />
        <button
          type="button"
          className="inline-flex items-center gap-2 rounded-full p-2 text-sm font-semibold text-foreground hover:bg-muted"
        >
          <UserRound className="h-4 w-4" aria-hidden />
          Mi UTE
          <ChevronDown className="h-4 w-4" aria-hidden />
        </button>
      </div>
    </div>
  );
}