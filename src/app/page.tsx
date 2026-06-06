import { ClipboardPaste, GraduationCap, Sparkles } from "lucide-react";
import Link from "next/link";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { NIVELES, type NivelEducativo } from "@/types/adaptar";

const PASOS = [
  {
    icon: ClipboardPaste,
    titulo: "Pegá el texto",
    descripcion:
      "Copiá cualquier lectura, artículo o consigna y pegala tal cual. Sin formatos especiales.",
  },
  {
    icon: GraduationCap,
    titulo: "Elegí el nivel",
    descripcion:
      "Seleccioná el grado de tus estudiantes. EduAdapta ajusta el vocabulario y la estructura.",
  },
  {
    icon: Sparkles,
    titulo: "Obtené el resultado",
    descripcion:
      "En segundos recibís el texto adaptado, listo para llevar al aula. Cero configuración.",
  },
];

const EJEMPLO_ANTES =
  "La fotosíntesis es el proceso bioquímico mediante el cual los organismos autótrofos sintetizan compuestos orgánicos a partir de dióxido de carbono y agua, utilizando la energía lumínica captada por los pigmentos fotosintéticos, liberando oxígeno como subproducto de la reacción.";

const EJEMPLO_DESPUES =
  "Las plantas fabrican su propio alimento. Usan la luz del sol, el agua y el aire para crecer. Mientras lo hacen, sueltan el oxígeno que nosotros respiramos. Por eso las plantas son tan importantes para la vida.";

const niveles = Object.entries(NIVELES) as [
  NivelEducativo,
  (typeof NIVELES)[NivelEducativo],
][];

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <section className="mx-auto w-full max-w-3xl px-6 pt-20 pb-16 text-center sm:pt-28 sm:pb-24">
          <Badge className="mb-6 bg-sage/15 text-sage" variant="ghost">
            Para maestros, hecho con cariño
          </Badge>
          <h1 className="font-heading text-4xl leading-tight font-bold text-balance text-ink sm:text-5xl md:text-6xl">
            Adaptá cualquier texto para tus estudiantes en segundos
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-pretty text-muted-foreground">
            Pegá una lectura, elegí el nivel y obtené una versión a la medida de
            tu clase. Cero configuración, cero costo, resultado inmediato.
          </p>
          <div className="mt-10">
            <Button asChild size="lg" className="h-12 px-8 text-base">
              <Link href="/adaptar">Comenzar ahora — es gratis</Link>
            </Button>
          </div>
        </section>

        <section className="bg-card/40 py-16 sm:py-20">
          <div className="mx-auto w-full max-w-5xl px-6">
            <h2 className="text-center font-heading text-3xl font-semibold text-ink">
              Cómo funciona
            </h2>
            <p className="mx-auto mt-3 max-w-md text-center text-muted-foreground">
              Tres pasos. Nada más.
            </p>
            <ol className="mt-12 grid gap-6 sm:grid-cols-3">
              {PASOS.map((paso, index) => (
                <li key={paso.titulo}>
                  <Card className="h-full p-6 transition-shadow hover:shadow-md">
                    <div className="flex size-12 items-center justify-center rounded-full bg-rust/10 text-rust">
                      <paso.icon className="size-6" aria-hidden="true" />
                    </div>
                    <CardTitle className="mt-5 flex items-center gap-2 text-lg">
                      <span className="font-sans text-sm text-muted-foreground">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      {paso.titulo}
                    </CardTitle>
                    <CardDescription className="mt-2 leading-relaxed">
                      {paso.descripcion}
                    </CardDescription>
                  </Card>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="py-16 sm:py-20">
          <div className="mx-auto w-full max-w-5xl px-6">
            <h2 className="text-center font-heading text-3xl font-semibold text-ink">
              Niveles disponibles
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-center text-muted-foreground">
              Cada texto se adapta al lenguaje y la madurez del grupo.
            </p>
            <div className="mt-12 grid gap-6 sm:grid-cols-2">
              {niveles.map(([nivel, info]) => (
                <Card key={nivel} className="p-6">
                  <CardHeader className="p-0">
                    <CardTitle className="text-xl">{info.label}</CardTitle>
                    <Badge
                      className="mt-2 w-fit bg-gold/15 text-gold"
                      variant="ghost"
                    >
                      {info.rango}
                    </Badge>
                  </CardHeader>
                  <CardContent className="p-0">
                    <p className="leading-relaxed text-muted-foreground">
                      {info.descripcion}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-card/40 py-16 sm:py-20">
          <div className="mx-auto w-full max-w-5xl px-6">
            <h2 className="text-center font-heading text-3xl font-semibold text-ink">
              De un texto difícil a uno claro
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-center text-muted-foreground">
              El mismo contenido, adaptado para primaria.
            </p>
            <div className="mt-12 grid gap-6 md:grid-cols-2">
              <article className="rounded-xl border border-border bg-card p-6 ring-1 ring-foreground/5">
                <p className="text-sm font-medium tracking-wide text-muted-foreground uppercase">
                  Antes — texto original
                </p>
                <p className="mt-4 leading-relaxed text-ink/80">
                  {EJEMPLO_ANTES}
                </p>
              </article>
              <article className="rounded-xl border border-sage/40 bg-sage/5 p-6 ring-1 ring-sage/20">
                <p className="text-sm font-medium tracking-wide text-sage uppercase">
                  Después — adaptado a primaria
                </p>
                <p className="mt-4 leading-relaxed text-ink">
                  {EJEMPLO_DESPUES}
                </p>
              </article>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
