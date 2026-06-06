"use client";

import { useState } from "react";
import type {
  AdaptacionRequest,
  AdaptacionResult,
  AdaptacionState,
} from "@/types/adaptar";

const USE_MOCK = false;

const idleState: AdaptacionState = {
  status: "idle",
  result: null,
  error: null,
};

async function mockAdaptar(req: AdaptacionRequest): Promise<AdaptacionResult> {
  await new Promise((resolve) => setTimeout(resolve, 1500));
  const result: AdaptacionResult = {};
  if (req.modos.includes("texto-adaptado")) {
    result.textoAdaptado = `Versión adaptada (${req.nivel}) del texto:\n\n${req.texto.slice(0, 280)}…`;
  }
  if (req.modos.includes("preguntas")) {
    result.preguntas = [
      "¿De qué trata principalmente el texto?",
      "¿Qué palabra nueva aprendiste y qué significa?",
      "¿Por qué crees que pasó eso?",
    ];
  }
  if (req.modos.includes("conceptos")) {
    result.conceptosClave = [
      {
        termino: "Adaptación",
        definicion: "Ajustar algo para que sea más fácil de entender.",
      },
      {
        termino: "Comprensión",
        definicion: "Entender el sentido de lo que se lee.",
      },
    ];
  }
  return result;
}

export function useAdaptacion() {
  const [state, setState] = useState<AdaptacionState>(idleState);

  async function adaptar(req: AdaptacionRequest) {
    setState({ status: "loading", result: null, error: null });

    try {
      if (USE_MOCK) {
        const result = await mockAdaptar(req);
        setState({ status: "success", result, error: null });
        return;
      }

      const res = await fetch("/api/adaptar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(req),
      });

      const data = await res.json();

      if (!res.ok) {
        setState({
          status: "error",
          result: null,
          error:
            data?.error ?? "No pudimos adaptar el texto. Intentá de nuevo.",
        });
        return;
      }

      setState({
        status: "success",
        result: data as AdaptacionResult,
        error: null,
      });
    } catch {
      setState({
        status: "error",
        result: null,
        error:
          "Hubo un problema de conexión. Revisá tu red e intentá otra vez.",
      });
    }
  }

  function reset() {
    setState(idleState);
  }

  return { ...state, adaptar, reset };
}
