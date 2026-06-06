"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { useAdaptacion } from "@/hooks/useAdaptacion";
import type { ModoAdaptacion, NivelEducativo } from "@/types/adaptar";
import { ControlsPanel } from "./ControlsPanel";
import { ResultPanel } from "./ResultPanel";
import { TextInputPanel } from "./TextInputPanel";

export function AdaptarTool() {
  const [texto, setTexto] = useState("");
  const [nivel, setNivel] = useState<NivelEducativo>("primaria-alta");
  const [modos, setModos] = useState<ModoAdaptacion[]>(["texto-adaptado"]);
  const { status, result, error, adaptar, reset } = useAdaptacion();

  const loading = status === "loading";
  const canAdaptar = texto.trim().length >= 50 && modos.length > 0;

  function handleAdaptar() {
    if (!canAdaptar) return;
    adaptar({ texto: texto.trim(), nivel, modos });
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card className="shadow-sm">
        <CardContent className="flex flex-col gap-6 p-5 sm:p-6">
          <TextInputPanel
            value={texto}
            onChange={setTexto}
            disabled={loading}
          />
          <ControlsPanel
            nivel={nivel}
            onNivelChange={setNivel}
            modos={modos}
            onModosChange={setModos}
            onAdaptar={handleAdaptar}
            loading={loading}
            canAdaptar={canAdaptar}
          />
        </CardContent>
      </Card>

      <Card className="shadow-sm lg:sticky lg:top-6 lg:self-start">
        <CardContent className="p-5 sm:p-6">
          <ResultPanel
            state={{ status, result, error }}
            nivel={nivel}
            onReset={reset}
          />
        </CardContent>
      </Card>
    </div>
  );
}
