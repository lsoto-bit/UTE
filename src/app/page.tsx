import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function DesignSystemPage() {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-ute-navy text-white">
        <div className="mx-auto flex max-w-5xl flex-col gap-2 px-6 py-10">
          <p className="text-sm font-medium text-white/80">Oleada 0</p>
          <h1 className="text-3xl font-semibold tracking-tight">
            Sistema de componentes UTE
          </h1>
          <p className="max-w-2xl text-base text-white/85">
            Base shadcn + tokens Figma. Próximo paso: layout global y Home
            responsive.
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-5xl space-y-14 px-6 py-12">
        <section className="space-y-4">
          <h2 className="text-xl font-semibold">Button</h2>
          <div className="flex flex-wrap gap-3">
            <Button size="sm">Primary sm</Button>
            <Button>Primary md</Button>
            <Button size="lg">Primary lg</Button>
            <Button size="xl">Primary xl</Button>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button variant="outline">Outline</Button>
            <Button variant="brand">Brand</Button>
            <Button variant="brandOutline">Brand outline</Button>
            <Button variant="info">Info</Button>
            <Button variant="infoOutline">Info outline</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="link">Link</Button>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold">Badge</h2>
          <div className="flex flex-wrap gap-2">
            <Badge>Default</Badge>
            <Badge variant="secondary">Secondary</Badge>
            <Badge variant="brand">Marca</Badge>
            <Badge variant="success">Éxito</Badge>
            <Badge variant="info">Info</Badge>
            <Badge variant="outline">Outline</Badge>
            <Badge variant="muted">Muted</Badge>
          </div>
        </section>

        <section className="grid max-w-md gap-3">
          <h2 className="text-xl font-semibold">Input & Select</h2>
          <div className="grid gap-2">
            <Label htmlFor="buscar">Buscar</Label>
            <Input id="buscar" placeholder="Ej. Ingeniería en sistemas" />
          </div>
          <div className="grid gap-2">
            <Label>Facultad</Label>
            <Select>
              <SelectTrigger className="h-11">
                <SelectValue placeholder="Selecciona una facultad" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="fau">FAU</SelectItem>
                <SelectItem value="fic">FIC</SelectItem>
                <SelectItem value="fime">FIME</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold">Tabs</h2>
          <Tabs defaultValue="pregrado" className="max-w-lg">
            <TabsList className="w-full">
              <TabsTrigger value="pregrado">Pregrado</TabsTrigger>
              <TabsTrigger value="posgrado">Posgrado</TabsTrigger>
              <TabsTrigger value="tecnico">Técnico</TabsTrigger>
            </TabsList>
            <TabsContent value="pregrado" className="text-muted-foreground">
              Contenido de ejemplo — pregrado.
            </TabsContent>
            <TabsContent value="posgrado" className="text-muted-foreground">
              Contenido de ejemplo — posgrado.
            </TabsContent>
            <TabsContent value="tecnico" className="text-muted-foreground">
              Contenido de ejemplo — técnico.
            </TabsContent>
          </Tabs>
        </section>
      </main>
    </div>
  );
}