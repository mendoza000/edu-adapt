"use client";

import {
  AlertTriangle,
  BookOpen,
  Check,
  Copy,
  Download,
  RotateCcw,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import {
  type AdaptacionResult,
  type AdaptacionState,
  NIVELES,
  type NivelEducativo,
} from "@/types/adaptar";
import { ConceptChip } from "./ConceptChip";
import { LevelBadge } from "./LevelBadge";

async function copy(text: string, label: string) {
  try {
    await navigator.clipboard.writeText(text);
    toast.success(`${label} copiado`);
    return true;
  } catch {
    toast.error("No pudimos copiar. Probá manualmente.");
    return false;
  }
}

function CopyButton({
  text,
  label,
  size = "sm",
}: {
  text: string;
  label: string;
  size?: "sm" | "icon-sm";
}) {
  const [copied, setCopied] = useState(false);

  async function handle() {
    if (await copy(text, label)) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    }
  }

  return (
    <Button
      type="button"
      variant="ghost"
      size={size}
      onClick={handle}
      aria-label={`Copiar ${label.toLowerCase()}`}
    >
      {copied ? <Check className="text-sage" /> : <Copy />}
      {size === "sm" && (copied ? "Copiado" : "Copiar")}
    </Button>
  );
}

function buildTxt(result: AdaptacionResult, nivel: NivelEducativo) {
  const parts: string[] = [`Adaptación — ${NIVELES[nivel].label}`, ""];
  if (result.textoAdaptado) {
    parts.push("TEXTO ADAPTADO", "", result.textoAdaptado, "");
  }
  if (result.preguntas?.length) {
    parts.push("PREGUNTAS DE COMPRENSIÓN", "");
    result.preguntas.forEach((p, i) => {
      parts.push(`${i + 1}. ${p}`);
    });
    parts.push("");
  }
  if (result.conceptosClave?.length) {
    parts.push("CONCEPTOS CLAVE", "");
    result.conceptosClave.forEach((c) => {
      parts.push(`• ${c.termino}: ${c.definicion}`);
    });
  }
  return parts.join("\n").trim();
}

function exportTxt(result: AdaptacionResult, nivel: NivelEducativo) {
  const blob = new Blob([buildTxt(result, nivel)], {
    type: "text/plain;charset=utf-8",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `adaptacion-${nivel}.txt`;
  a.click();
  URL.revokeObjectURL(url);
}

function EmptyState() {
  return (
    <div className="flex h-full min-h-80 flex-col items-center justify-center gap-3 text-center">
      <span className="flex size-14 items-center justify-center rounded-full bg-sage/10 text-sage">
        <BookOpen className="size-7" />
      </span>
      <p className="font-heading text-xl text-ink">
        Tu adaptación aparecerá acá
      </p>
      <p className="max-w-xs text-sm text-muted-foreground">
        Pegá un texto, elegí el nivel y los resultados que querés, y dejá que
        EduAdapta haga su magia.
      </p>
    </div>
  );
}

function LoadingState() {
  return (
    <div className="flex flex-col gap-4">
      <Skeleton className="h-6 w-40" />
      <div className="flex flex-col gap-2.5">
        {[...Array(5)].map((_, i) => (
          <Skeleton
            // biome-ignore lint/suspicious/noArrayIndexKey: skeleton placeholder
            key={i}
            className="h-4"
            style={{ width: `${90 - i * 8}%` }}
          />
        ))}
      </div>
      <Skeleton className="mt-2 h-6 w-48" />
      <Skeleton className="h-16 w-full" />
    </div>
  );
}

function ErrorState({
  error,
  onRetry,
}: {
  error: string;
  onRetry: () => void;
}) {
  return (
    <div className="flex h-full min-h-80 flex-col items-center justify-center gap-3 text-center">
      <span className="flex size-14 items-center justify-center rounded-full bg-rust/10 text-rust">
        <AlertTriangle className="size-7" />
      </span>
      <p className="font-heading text-xl text-ink">No pudimos adaptarlo</p>
      <p className="max-w-xs text-sm text-muted-foreground">{error}</p>
      <Button type="button" variant="outline" size="sm" onClick={onRetry}>
        <RotateCcw />
        Intentar de nuevo
      </Button>
    </div>
  );
}

export function ResultPanel({
  state,
  nivel,
  onReset,
}: {
  state: AdaptacionState;
  nivel: NivelEducativo;
  onReset: () => void;
}) {
  if (state.status === "loading") return <LoadingState />;
  if (state.status === "error")
    return (
      <ErrorState
        error={state.error ?? "Error inesperado."}
        onRetry={onReset}
      />
    );
  if (state.status !== "success" || !state.result) return <EmptyState />;

  const { textoAdaptado, preguntas, conceptosClave } = state.result;

  return (
    <div className="flex animate-fade-in-up flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <LevelBadge nivel={nivel} />
        <div className="flex items-center gap-1.5">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => exportTxt(state.result as AdaptacionResult, nivel)}
          >
            <Download />
            Exportar TXT
          </Button>
          <Button type="button" variant="ghost" size="sm" onClick={onReset}>
            <RotateCcw />
            Nueva
          </Button>
        </div>
      </div>

      {textoAdaptado && (
        <section className="flex flex-col gap-2">
          <header className="flex items-center justify-between">
            <h3 className="font-heading text-lg text-ink">Texto adaptado</h3>
            <CopyButton text={textoAdaptado} label="Texto adaptado" />
          </header>
          <p className="rounded-lg bg-card p-4 text-[0.95rem] leading-relaxed whitespace-pre-wrap text-ink shadow-sm">
            {textoAdaptado}
          </p>
        </section>
      )}

      {preguntas?.length ? (
        <>
          {textoAdaptado && <Separator />}
          <section className="flex flex-col gap-2">
            <h3 className="font-heading text-lg text-ink">
              Preguntas de comprensión
            </h3>
            <ol className="flex flex-col gap-2">
              {preguntas.map((pregunta, i) => (
                <li
                  key={pregunta}
                  className="flex items-start gap-3 rounded-lg bg-card p-3 shadow-sm"
                >
                  <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-rust/10 text-xs font-semibold text-rust">
                    {i + 1}
                  </span>
                  <span className="flex-1 text-sm leading-relaxed text-ink">
                    {pregunta}
                  </span>
                  <CopyButton text={pregunta} label="Pregunta" size="icon-sm" />
                </li>
              ))}
            </ol>
          </section>
        </>
      ) : null}

      {conceptosClave?.length ? (
        <>
          {(textoAdaptado || preguntas?.length) && <Separator />}
          <section className="flex flex-col gap-3">
            <h3 className="font-heading text-lg text-ink">Conceptos clave</h3>
            <div className="flex flex-wrap gap-2">
              {conceptosClave.map((concepto) => (
                <ConceptChip key={concepto.termino} concepto={concepto} />
              ))}
            </div>
          </section>
        </>
      ) : null}
    </div>
  );
}
