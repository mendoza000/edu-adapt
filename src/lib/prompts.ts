import {
  type AdaptacionRequest,
  MODOS,
  NIVELES,
  type NivelEducativo,
} from "@/types/adaptar";

const TONO_POR_NIVEL: Record<NivelEducativo, string> = {
  "primaria-baja":
    "Usá oraciones cortísimas (máximo una idea por oración), palabras muy simples y ejemplos concretos del día a día. Evitá toda palabra difícil.",
  "primaria-alta":
    "Usá vocabulario básico ampliado y analogías simples. Las oraciones pueden ser un poco más largas, pero siempre claras.",
  secundaria:
    "Usá vocabulario académico moderado y una estructura argumentativa ordenada, manteniendo la claridad.",
  dificultades:
    "Usá lenguaje muy simple, dividí la información en pasos claros y numerados, y agregá emojis de apoyo (📌, ✅, 💡) para reforzar las ideas principales.",
};

export function buildSystemPrompt(nivel: NivelEducativo): string {
  const info = NIVELES[nivel];
  return [
    "Sos un asistente educativo experto en adaptar textos para que distintos estudiantes los comprendan.",
    `Estás adaptando contenido para el nivel "${info.label}" (${info.rango}): ${info.descripcion}`,
    TONO_POR_NIVEL[nivel],
    "",
    "REGLAS DE SALIDA (obligatorias):",
    'Respondé SIEMPRE con un único JSON válido con la forma { "textoAdaptado"?: string, "preguntas"?: string[], "conceptosClave"?: { "termino": string, "definicion": string }[] }.',
    "Incluí SOLO los campos que se te pidan explícitamente. No agregues campos extra.",
    "No escribas absolutamente nada fuera del JSON: ni explicaciones, ni saludos, ni bloques de código con fences.",
    "Todo el contenido debe estar en español.",
  ].join("\n");
}

export function buildUserPrompt(params: AdaptacionRequest): string {
  const { texto, modos } = params;
  const instrucciones: string[] = [];

  if (modos.includes("texto-adaptado")) {
    instrucciones.push(
      `- "textoAdaptado": reescribí el texto original adaptado al nivel indicado. ${MODOS["texto-adaptado"].descripcion}`,
    );
  }
  if (modos.includes("preguntas")) {
    instrucciones.push(
      '- "preguntas": un array de 3 a 5 preguntas de comprensión lectora sobre el texto.',
    );
  }
  if (modos.includes("conceptos")) {
    instrucciones.push(
      '- "conceptosClave": un array de los términos importantes del texto, cada uno como { "termino", "definicion" } con una definición breve y adaptada al nivel.',
    );
  }

  return [
    "Generá EXCLUSIVAMENTE los siguientes campos en el JSON de respuesta:",
    instrucciones.join("\n"),
    "",
    "TEXTO ORIGINAL:",
    texto,
  ].join("\n");
}
