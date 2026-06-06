"use client";

import { Eraser, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

const MAX_RECOMENDADO = 3000;
const MIN_UTIL = 50;

export function TextInputPanel({
  value,
  onChange,
  disabled,
}: {
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
}) {
  const count = value.length;
  const exceeded = count > MAX_RECOMENDADO;
  const tooShort = count > 0 && count < MIN_UTIL;

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <label htmlFor="texto-origen" className="text-sm font-medium text-ink">
          Texto original
        </label>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={() => onChange("")}
          disabled={disabled || count === 0}
        >
          <Eraser />
          Limpiar
        </Button>
      </div>

      <Textarea
        id="texto-origen"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        placeholder="Pegá acá la noticia, cuento o capítulo que querés adaptar…"
        className="min-h-64 resize-y bg-card leading-relaxed shadow-sm"
      />

      <div className="flex items-center justify-between text-xs">
        <span
          className={cn(
            "inline-flex items-center gap-1.5 text-muted-foreground",
            tooShort && "text-gold",
          )}
        >
          {tooShort && <Info className="size-3.5" />}
          {tooShort
            ? "Sumá un poco más de texto para una mejor adaptación."
            : "Pegá un fragmento claro y completo."}
        </span>
        <span
          className={cn(
            "tabular-nums text-muted-foreground",
            exceeded && "font-medium text-rust",
          )}
        >
          {count.toLocaleString("es")} / {MAX_RECOMENDADO.toLocaleString("es")}
        </span>
      </div>
    </div>
  );
}
