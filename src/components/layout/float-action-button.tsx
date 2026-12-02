import { MessageCircle } from "lucide-react";

import { Button } from "@/components/ui/button";

export function FloatActionButton() {
  return (
    <Button
      variant="brand"
      size="icon"
      className="fixed bottom-6 right-5 z-40 h-12 w-12 rounded-full shadow-lg lg:right-8"
      aria-label="Asistente"
    >
      <MessageCircle className="h-6 w-6" />
    </Button>
  );
}