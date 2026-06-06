import { AdaptacionError, adaptarTexto } from "@/lib/cerebras";
import {
  MODOS,
  type ModoAdaptacion,
  NIVELES,
  type NivelEducativo,
} from "@/types/adaptar";

const NIVELES_VALIDOS = Object.keys(NIVELES) as NivelEducativo[];
const MODOS_VALIDOS = Object.keys(MODOS) as ModoAdaptacion[];

function esNivel(value: unknown): value is NivelEducativo {
  return (
    typeof value === "string" && (NIVELES_VALIDOS as string[]).includes(value)
  );
}

function esModo(value: unknown): value is ModoAdaptacion {
  return (
    typeof value === "string" && (MODOS_VALIDOS as string[]).includes(value)
  );
}

function error(mensaje: string, status: number) {
  return Response.json({ error: mensaje }, { status });
}

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return error("El cuerpo de la solicitud no es un JSON válido.", 400);
  }

  if (typeof body !== "object" || body === null) {
    return error("El cuerpo de la solicitud es inválido.", 400);
  }

  const { texto, nivel, modos } = body as Record<string, unknown>;

  if (typeof texto !== "string" || texto.trim().length === 0) {
    return error("El texto a adaptar es obligatorio.", 400);
  }

  if (!esNivel(nivel)) {
    return error("El nivel educativo indicado no es válido.", 400);
  }

  if (!Array.isArray(modos) || modos.length === 0 || !modos.every(esModo)) {
    return error(
      "Tenés que elegir al menos un modo de adaptación válido.",
      400,
    );
  }

  try {
    const result = await adaptarTexto({ texto, nivel, modos });
    return Response.json(result);
  } catch (e) {
    if (e instanceof AdaptacionError) {
      return error(e.message, e.status);
    }
    return error("Error inesperado al adaptar el texto.", 500);
  }
}
