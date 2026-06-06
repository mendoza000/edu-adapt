import Cerebras, { APIError } from "@cerebras/cerebras_cloud_sdk";
import { buildSystemPrompt, buildUserPrompt } from "@/lib/prompts";
import type {
  AdaptacionRequest,
  AdaptacionResult,
  ConceptoClave,
  ModoAdaptacion,
} from "@/types/adaptar";

export class AdaptacionError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.name = "AdaptacionError";
    this.status = status;
  }
}

const apiKey = process.env.CEREBRAS_API_KEY;

const client = new Cerebras({ apiKey });

function extraerJson(content: string): unknown {
  const limpio = content.trim();
  const sinFences = limpio
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```$/i, "")
    .trim();

  try {
    return JSON.parse(sinFences);
  } catch {
    const inicio = sinFences.indexOf("{");
    const fin = sinFences.lastIndexOf("}");
    if (inicio === -1 || fin === -1 || fin <= inicio) {
      throw new AdaptacionError(
        "La IA devolvió una respuesta que no se pudo interpretar.",
        500,
      );
    }
    try {
      return JSON.parse(sinFences.slice(inicio, fin + 1));
    } catch {
      throw new AdaptacionError(
        "La IA devolvió una respuesta que no se pudo interpretar.",
        500,
      );
    }
  }
}

function normalizarResultado(
  data: unknown,
  modos: ModoAdaptacion[],
): AdaptacionResult {
  if (typeof data !== "object" || data === null) {
    throw new AdaptacionError(
      "La IA devolvió una respuesta con un formato inesperado.",
      500,
    );
  }

  const obj = data as Record<string, unknown>;
  const result: AdaptacionResult = {};

  if (
    modos.includes("texto-adaptado") &&
    typeof obj.textoAdaptado === "string"
  ) {
    result.textoAdaptado = obj.textoAdaptado;
  }

  if (modos.includes("preguntas") && Array.isArray(obj.preguntas)) {
    result.preguntas = obj.preguntas.filter(
      (p): p is string => typeof p === "string",
    );
  }

  if (modos.includes("conceptos") && Array.isArray(obj.conceptosClave)) {
    result.conceptosClave = obj.conceptosClave
      .filter(
        (c): c is ConceptoClave =>
          typeof c === "object" &&
          c !== null &&
          typeof (c as ConceptoClave).termino === "string" &&
          typeof (c as ConceptoClave).definicion === "string",
      )
      .map((c) => ({ termino: c.termino, definicion: c.definicion }));
  }

  return result;
}

export async function adaptarTexto(
  params: AdaptacionRequest,
): Promise<AdaptacionResult> {
  if (!apiKey) {
    throw new AdaptacionError(
      "Falta configurar la API key de Cerebras en el servidor.",
      500,
    );
  }

  try {
    const completion = await client.chat.completions.create({
      model: "gpt-oss-120b",
      temperature: 0.7,
      max_tokens: 2048,
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: buildSystemPrompt(params.nivel) },
        { role: "user", content: buildUserPrompt(params) },
      ],
    });

    const choices = (
      completion as {
        choices?: Array<{ message?: { content?: string | null } }>;
      }
    ).choices;
    const content = choices?.[0]?.message?.content ?? null;

    if (!content) {
      throw new AdaptacionError("La IA no devolvió ninguna respuesta.", 500);
    }

    return normalizarResultado(extraerJson(content), params.modos);
  } catch (error) {
    if (error instanceof AdaptacionError) {
      throw error;
    }

    if (error instanceof APIError) {
      if (error.status === 429) {
        throw new AdaptacionError(
          "Se alcanzó el límite de solicitudes. Esperá un momento e intentá de nuevo.",
          429,
        );
      }
      if (error.status === 401 || error.status === 403) {
        throw new AdaptacionError(
          "La API key de Cerebras es inválida o no tiene permisos.",
          500,
        );
      }
      throw new AdaptacionError(
        "Error al comunicarse con el servicio de IA.",
        500,
      );
    }

    throw new AdaptacionError("Error inesperado al adaptar el texto.", 500);
  }
}
