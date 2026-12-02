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
          <h1 className="font-heading text-3xl font-semibold tracking-tight">
            Sistema de componentes UTE
          </h1>
        </div>
      </header>
      <main className="mx-auto max-w-5xl space-y-14 px-6 py-12">
        <section className="space-y-4">
          <h2 className="text-xl font-semibold">Button</h2>
          <div className="flex flex-wrap gap-3">
            <Button size="sm">Primary sm</Button>
            <Button>Primary md</Button>
            <Button variant="brand">Brand</Button>
            <Button variant="outline">Outline</Button>
          </div>
        </section>
        <section className="space-y-4">
          <h2 className="text-xl font-semibold">Badge</h2>
          <Badge>Default</Badge>
        </section>
        <section className="grid max-w-md gap-3">
          <Label htmlFor="buscar">Buscar</Label>
          <Input id="buscar" placeholder="Ej. Ingeniería" />
          <Select>
            <SelectTrigger>
              <SelectValue placeholder="Facultad" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="fau">FAU</SelectItem>
            </SelectContent>
          </Select>
        </section>
        <Tabs defaultValue="a">
          <TabsList>
            <TabsTrigger value="a">Tab A</TabsTrigger>
            <TabsTrigger value="b">Tab B</TabsTrigger>
          </TabsList>
          <TabsContent value="a">Contenido A</TabsContent>
          <TabsContent value="b">Contenido B</TabsContent>
        </Tabs>
      </main>
    </div>
  );
}