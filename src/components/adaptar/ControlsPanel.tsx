"use client";

import { Loader2, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import {
  MODOS,
  type ModoAdaptacion,
  NIVELES,
  type NivelEducativo,
} from "@/types/adaptar";

const NIVEL_KEYS = Object.keys(NIVELES) as NivelEducativo[];
const MODO_KEYS = Object.keys(MODOS) as ModoAdaptacion[];

export function ControlsPanel({
  nivel,
  onNivelChange,
  modos,
  onModosChange,
  onAdaptar,
  loading,
  canAdaptar,
}: {
  nivel: NivelEducativo;
  onNivelChange: (nivel: NivelEducativo) => void;
  modos: ModoAdaptacion[];
  onModosChange: (modos: ModoAdaptacion[]) => void;
  onAdaptar: () => void;
  loading: boolean;
  canAdaptar: boolean;
}) {
  function toggleModo(modo: ModoAdaptacion) {
    onModosChange(
      modos.includes(modo) ? modos.filter((m) => m !== modo) : [...modos, modo],
    );
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-2">
        <span className="text-sm font-medium text-ink">Nivel educativo</span>
        <Select
          value={nivel}
          onValueChange={(v) => onNivelChange(v as NivelEducativo)}
          disabled={loading}
        >
          <SelectTrigger className="w-full bg-card shadow-sm">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {NIVEL_KEYS.map((key) => (
              <SelectItem key={key} value={key}>
                <span className="flex flex-col">
                  <span className="font-medium">
                    {NIVELES[key].label}
                    <span className="ml-1.5 text-xs text-muted-foreground">
                      {NIVELES[key].rango}
                    </span>
                  </span>
                </span>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <p className="text-xs text-muted-foreground">
          {NIVELES[nivel].descripcion}
        </p>
      </div>

      <fieldset className="flex flex-col gap-2" disabled={loading}>
        <legend className="mb-2 text-sm font-medium text-ink">
          ¿Qué querés generar?
        </legend>
        <div className="grid gap-2 sm:grid-cols-3">
          {MODO_KEYS.map((key) => {
            const active = modos.includes(key);
            return (
              <button
                key={key}
                type="button"
                aria-pressed={active}
                onClick={() => toggleModo(key)}
                className={cn(
                  "rounded-lg border p-3 text-left transition-all disabled:opacity-50",
                  active
                    ? "border-sage bg-sage/10 shadow-sm"
                    : "border-border bg-card hover:border-sage/40",
                )}
              >
                <span
                  className={cn(
                    "block text-sm font-medium",
                    active ? "text-sage" : "text-ink",
                  )}
                >
                  {MODOS[key].label}
                </span>
                <span className="mt-0.5 block text-xs text-muted-foreground">
                  {MODOS[key].descripcion}
                </span>
              </button>
            );
          })}
        </div>
      </fieldset>

      <div className="flex flex-col gap-1.5">
        <Button
          type="button"
          size="lg"
          onClick={onAdaptar}
          disabled={!canAdaptar || loading}
          className="w-full"
        >
          {loading ? (
            <>
              <Loader2 className="animate-spin" />
              Adaptando…
            </>
          ) : (
            <>
              <Sparkles />
              Adaptar texto →
            </>
          )}
        </Button>
        <p className="text-center text-xs text-muted-foreground">
          {modos.length === 0
            ? "Elegí al menos un tipo de resultado."
            : "Tarda unos ~3 segundos."}
        </p>
      </div>
    </div>
  );
}
