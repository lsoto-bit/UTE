import { FloatActionButton } from "@/components/layout/float-action-button";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteTopbar } from "@/components/layout/site-topbar";

export function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteTopbar />
      {children}
      <SiteFooter />
      <FloatActionButton />
    </div>
  );
}