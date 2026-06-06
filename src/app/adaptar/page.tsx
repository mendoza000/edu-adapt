import type { Metadata } from "next";
import { AdaptarTool } from "@/components/adaptar/AdaptarTool";

export const metadata: Metadata = {
  title: "Adaptar texto",
  description:
    "Pegá un texto, elegí el nivel y obtené una versión adaptada con preguntas y conceptos clave.",
};

export default function AdaptarPage() {
  return (
    <main className="min-h-full bg-parchment">
      <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
        <header className="mb-8 flex flex-col gap-2 sm:mb-10">
          <h1 className="font-heading text-3xl text-ink sm:text-4xl">
            Adaptar un texto
          </h1>
          <p className="max-w-2xl text-base text-muted-foreground">
            Pegá cualquier noticia, cuento o capítulo, elegí el nivel de tus
            estudiantes y obtené en segundos una versión a su medida.
          </p>
        </header>

        <AdaptarTool />
      </div>
    </main>
  );
}
