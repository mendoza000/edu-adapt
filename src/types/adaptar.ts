// Contrato compartido entre backend (Fase 1) y UI (Fase 2).
// Cualquier cambio acá impacta la API y el hook useAdaptacion — tratar como contrato estable.

export type NivelEducativo =
  | "primaria-baja"
  | "primaria-alta"
  | "secundaria"
  | "dificultades";

export type ModoAdaptacion = "texto-adaptado" | "preguntas" | "conceptos";

export interface ConceptoClave {
  termino: string;
  definicion: string;
}

export interface AdaptacionRequest {
  texto: string;
  nivel: NivelEducativo;
  modos: ModoAdaptacion[];
}

export interface AdaptacionResult {
  textoAdaptado?: string;
  preguntas?: string[];
  conceptosClave?: ConceptoClave[];
}

export interface AdaptacionState {
  status: "idle" | "loading" | "success" | "error";
  result: AdaptacionResult | null;
  error: string | null;
}

/**
 * Contrato HTTP de POST /api/adaptar:
 * - Request body: AdaptacionRequest (JSON)
 * - 200 → AdaptacionResult (JSON)
 * - Error → ApiError (JSON) con status:
 *     400 texto vacío/corto o `modos` vacío
 *     429 rate limit de Cerebras
 *     500 API key faltante/inválida u otro error
 */
export interface ApiError {
  error: string;
}

// Metadatos de presentación de cada nivel (para selector, badges, landing).
export const NIVELES: Record<
  NivelEducativo,
  { label: string; rango: string; descripcion: string }
> = {
  "primaria-baja": {
    label: "Primaria baja",
    rango: "Grados 1–3",
    descripcion: "Oraciones muy cortas, palabras simples, ejemplos concretos.",
  },
  "primaria-alta": {
    label: "Primaria alta",
    rango: "Grados 4–6",
    descripcion: "Vocabulario básico ampliado, analogías simples.",
  },
  secundaria: {
    label: "Secundaria",
    rango: "Grados 7–11",
    descripcion: "Vocabulario académico moderado, estructura argumentativa.",
  },
  dificultades: {
    label: "Dificultades de aprendizaje",
    rango: "Cualquier grado",
    descripcion:
      "Lenguaje simplificado, apoyo visual con emojis, pasos claros.",
  },
};

export const MODOS: Record<
  ModoAdaptacion,
  { label: string; descripcion: string }
> = {
  "texto-adaptado": {
    label: "Texto adaptado",
    descripcion: "Reescritura del texto original al nivel elegido.",
  },
  preguntas: {
    label: "Preguntas",
    descripcion: "3–5 preguntas de comprensión lectora.",
  },
  conceptos: {
    label: "Conceptos clave",
    descripcion: "Términos importantes con definición breve.",
  },
};
