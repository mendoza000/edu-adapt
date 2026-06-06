# 📚 EduAdapta — Adaptador de Material Educativo con IA
> Plan de desarrollo · Next.js + Cerebras AI + shadcn/ui + Tailwind CSS

---

## Visión del Proyecto

Herramienta web para profesores de escuelas públicas y comunitarias que les permite pegar cualquier texto (noticia, cuento, capítulo de historia) y obtener en segundos una versión adaptada al nivel de sus estudiantes, con preguntas de comprensión y conceptos clave — todo potenciado por la API gratuita de Cerebras.

**Usuario objetivo:** Profesores de primaria y secundaria con tiempo limitado.
**Propuesta de valor:** Cero configuración, cero costo, resultado inmediato.

---

## Stack Tecnológico

| Capa | Tecnología | Justificación |
|---|---|---|
| Framework | Next.js 14+ (App Router) | SSR, API Routes nativas, excelente DX |
| UI Components | shadcn/ui | Componentes accesibles y personalizables |
| Estilos | Tailwind CSS | Velocidad de desarrollo, consistencia |
| IA | Cerebras Inference API | Gratuita, ultra-rápida (llama3.1-8b o 70b) |
| Tipografía | Framer + Google Fonts | Diseño diferenciado, no genérico |
| Estado | React hooks (useState, useReducer) | Sin overhead innecesario |
| Deploy | Vercel | Zero-config, gratis en hobby tier |

---

## Diseño Visual — Dirección Estética

**Concepto:** *"Cuaderno de clase elevado"* — cálido, confiable, ligeramente editorial. No corporativo, no frío. Que un maestro de pueblo lo sienta hecho para él.

**Paleta de color:**
```
--color-parchment:   #F5F0E8   /* fondo principal, como papel envejecido */
--color-ink:         #1C1917   /* texto principal */
--color-rust:        #C2410C   /* acento primario, acción */
--color-sage:        #4A7C59   /* acento secundario, éxito/conceptos */
--color-mist:        #E2E8F0   /* fondos de tarjetas, separadores */
--color-gold:        #D97706   /* highlights, badges de nivel */
```

**Tipografía:**
- Display: `Playfair Display` (títulos, headings — da carácter editorial)
- Body: `Source Sans 3` (legible, humanista, ideal para lectura)

**Estilo general:** Bordes suaves, sombras sutiles tipo papel, íconos de Lucide. Nada de gradientes morados. Sensación de herramienta bien hecha, no de startup de Silicon Valley.

---

## Arquitectura de la Aplicación

```
eduadapta/
├── app/
│   ├── layout.tsx              # Layout raíz con fonts y metadata
│   ├── page.tsx                # Landing / Home (hero + CTA)
│   ├── adaptar/
│   │   └── page.tsx            # Herramienta principal
│   └── api/
│       └── adaptar/
│           └── route.ts        # API Route → Cerebras
├── components/
│   ├── ui/                     # shadcn components
│   ├── adaptar/
│   │   ├── TextInputPanel.tsx  # Panel izquierdo: input del texto
│   │   ├── ControlsPanel.tsx   # Selector de nivel, opciones
│   │   ├── ResultPanel.tsx     # Panel derecho: resultado IA
│   │   ├── LevelBadge.tsx      # Badge visual del nivel seleccionado
│   │   └── ConceptChip.tsx     # Chip para conceptos clave
│   └── layout/
│       ├── Header.tsx
│       └── Footer.tsx
├── lib/
│   ├── cerebras.ts             # Cliente y helpers para Cerebras API
│   └── prompts.ts              # Sistema de prompts por nivel/modo
├── types/
│   └── adaptar.ts              # Tipos: NivelEducativo, ModoAdaptacion, etc.
└── public/
    └── assets/
```

---

## Fases de Desarrollo

### Fase 0 — Setup del Proyecto *(~30 min)*

**Objetivo:** Proyecto base listo para desarrollar.

```bash
npx create-next-app@latest eduadapta \
  --typescript --tailwind --eslint --app --src-dir=false --import-alias="@/*"

cd eduadapta

# shadcn/ui
npx shadcn@latest init
npx shadcn@latest add button textarea select card badge tabs separator skeleton tooltip

# Dependencias adicionales
npm install lucide-react @cerebras/cerebras_cloud_sdk
```

**Tareas:**
- [ ] Inicializar proyecto Next.js 14+
- [ ] Configurar shadcn/ui (New York style, paleta custom)
- [ ] Instalar fuentes en `layout.tsx` (Playfair Display + Source Sans 3 via `next/font/google`)
- [ ] Configurar variables CSS en `globals.css`
- [ ] Crear `.env.local` con `CEREBRAS_API_KEY`
- [ ] Configurar `tailwind.config.ts` con colores del sistema de diseño
- [ ] Agregar `.env.local` al `.gitignore`

**Entregable:** `npm run dev` funciona, diseño base aplicado.

---

### Fase 1 — Integración con Cerebras API *(~1 hora)*

**Objetivo:** La IA responde correctamente antes de tocar la UI.

#### `lib/cerebras.ts`
```typescript
import Cerebras from "@cerebras/cerebras_cloud_sdk";

const client = new Cerebras({ apiKey: process.env.CEREBRAS_API_KEY });

export async function adaptarTexto(params: {
  texto: string;
  nivel: NivelEducativo;
  modos: ModoAdaptacion[];
}): Promise<AdaptacionResult> {
  const completion = await client.chat.completions.create({
    model: "llama-3.3-70b",
    messages: [
      { role: "system", content: buildSystemPrompt(params.nivel) },
      { role: "user", content: buildUserPrompt(params) },
    ],
    temperature: 0.7,
    max_tokens: 2048,
  });
  // parsear respuesta JSON estructurada
}
```

#### `lib/prompts.ts` — Sistema de prompts

**Niveles educativos disponibles:**
| Nivel | Rango | Descripción |
|---|---|---|
| `primaria-baja` | Grados 1–3 | Oraciones muy cortas, palabras simples, ejemplos concretos |
| `primaria-alta` | Grados 4–6 | Vocabulario básico ampliado, analogías simples |
| `secundaria` | Grados 7–11 | Vocabulario académico moderado, estructura argumentativa |
| `dificultades` | Cualquier grado | Lenguaje simplificado, apoyo visual con emojis, pasos claros |

**Modos de output (combinables):**
- `texto-adaptado` — Reescritura del texto original
- `preguntas` — 3–5 preguntas de comprensión lectora
- `conceptos` — Lista de conceptos clave con definición breve

**Prompt base (sistema):**
```
Eres un asistente educativo especializado en adaptar textos para estudiantes colombianos.
Tu respuesta SIEMPRE debe ser un JSON válido con esta estructura:
{
  "textoAdaptado": "...",
  "preguntas": ["...", "..."],
  "conceptosClave": [{"termino": "...", "definicion": "..."}]
}
Incluye solo los campos que se te soliciten. No agregues texto fuera del JSON.
```

#### `app/api/adaptar/route.ts`
```typescript
import { NextRequest, NextResponse } from "next/server";
import { adaptarTexto } from "@/lib/cerebras";

export async function POST(req: NextRequest) {
  const body = await req.json();
  // validar input
  const result = await adaptarTexto(body);
  return NextResponse.json(result);
}
```

**Tareas:**
- [ ] Crear `lib/cerebras.ts` con cliente y función principal
- [ ] Crear `lib/prompts.ts` con builders por nivel y modo
- [ ] Definir tipos en `types/adaptar.ts`
- [ ] Crear API Route con validación básica de input
- [ ] Probar con curl o Thunder Client que la API responde correctamente
- [ ] Manejar errores: API key inválida, texto vacío, rate limit

**Entregable:** API Route devuelve JSON bien estructurado desde Cerebras.

---

### Fase 2 — Interfaz Principal *(~2–3 horas)*

**Objetivo:** La herramienta es funcional y usable de punta a punta.

**Layout general:** Split-panel en desktop (input izquierda, resultado derecha). Stack vertical en mobile.

#### Componentes a construir:

**`TextInputPanel.tsx`**
- `Textarea` grande (shadcn) con placeholder sugestivo
- Contador de caracteres (máx. recomendado: 3000)
- Botón para limpiar texto
- Indicador visual si el texto es muy corto (<50 chars)

**`ControlsPanel.tsx`**
- Selector de nivel (4 opciones con descripción breve y badge de color)
- Toggle group para modos de output (texto / preguntas / conceptos — al menos uno requerido)
- Botón principal "Adaptar texto →" (estado loading con spinner)
- Estimado de tiempo ("~3 segundos")

**`ResultPanel.tsx`**
- Estado vacío: ilustración SVG simple + texto motivacional
- Estado loading: skeleton animado
- Estado con resultado:
  - Sección "Texto adaptado" con tipografía legible, botón copiar
  - Sección "Preguntas de comprensión" (lista numerada, cada una con botón copiar individual)
  - Sección "Conceptos clave" (chips/badges con término + tooltip de definición)
- Botón "Exportar como TXT" (descarga simple)
- Botón "Nueva adaptación" (limpia todo)

**Flujo UX:**
```
[Pegar texto] → [Seleccionar nivel] → [Elegir modos] → [Click "Adaptar"]
     ↓
[Skeleton 2–4 seg] → [Resultado aparece con fade-in suave]
     ↓
[Copiar / Exportar / Nueva adaptación]
```

**Tareas:**
- [ ] Construir layout split-panel responsive
- [ ] `TextInputPanel` con validaciones
- [ ] `ControlsPanel` con selector de nivel visual
- [ ] `ResultPanel` con 3 estados (vacío, loading, resultado)
- [ ] Hook `useAdaptacion` para orquestar fetch + estado
- [ ] Animaciones de entrada del resultado (fade + slide usando CSS transitions)
- [ ] Botón copiar al portapapeles (con feedback visual)
- [ ] Exportar como `.txt` con nombre descriptivo
- [ ] Responsive: funciona bien en mobile y tablet

**Entregable:** Flujo completo funciona sin errores. Un profesor puede usarla sin explicación.

---

### Fase 3 — Landing Page *(~1 hora)*

**Objetivo:** Página de entrada que explica la herramienta y dirige al CTA.

**Secciones:**

1. **Hero** — Headline impactante + subtítulo + CTA grande
   - `"Adapta cualquier texto para tus estudiantes en segundos"`
   - CTA: "Comenzar ahora — es gratis"

2. **Cómo funciona** — 3 pasos visuales con íconos
   - Pega el texto → Elige el nivel → Obtén el resultado

3. **Niveles disponibles** — Cards de los 4 niveles con ejemplo visual

4. **Ejemplo real** — Antes/después de un párrafo adaptado (estático, hardcodeado)

5. **Footer** — Créditos, "Hecho con ❤️ para maestros colombianos"

**Tareas:**
- [ ] Hero con tipografía Playfair Display grande
- [ ] Sección "Cómo funciona" con 3 pasos
- [ ] Cards de niveles
- [ ] Ejemplo antes/después visual
- [ ] Footer simple
- [ ] Transiciones suaves al hacer scroll (CSS scroll-behavior)

---

### Fase 4 — Pulido y Deploy *(~45 min)*

**Objetivo:** Listo para compartir con profesores reales.

**Tareas:**
- [ ] Metadata SEO en `layout.tsx` (título, descripción, og:image)
- [ ] Favicon apropiado (📚 emoji como favicon SVG)
- [ ] Manejo de errores visible al usuario (toast con shadcn Sonner)
- [ ] Variables de entorno en Vercel (CEREBRAS_API_KEY)
- [ ] Deploy en Vercel: `vercel --prod`
- [ ] Probar en mobile real
- [ ] Revisar accesibilidad básica (labels, contraste, focus)

---

## Tipos TypeScript

```typescript
// types/adaptar.ts

export type NivelEducativo =
  | "primaria-baja"
  | "primaria-alta"
  | "secundaria"
  | "dificultades";

export type ModoAdaptacion =
  | "texto-adaptado"
  | "preguntas"
  | "conceptos";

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
```

---

## Variables de Entorno

```bash
# .env.local
CEREBRAS_API_KEY=your_cerebras_api_key_here
```

Obtener API key gratuita en: https://cloud.cerebras.ai

---

## Modelo Cerebras Recomendado

Usar `llama-3.3-70b` para mejor calidad de adaptación pedagógica.
Fallback: `llama3.1-8b` si se necesita mayor velocidad.

La API de Cerebras es notablemente más rápida que OpenAI para inferencia — respuestas en ~1–3 segundos incluso con el modelo 70B.

---

## Estimado de Tiempo Total

| Fase | Tiempo estimado |
|---|---|
| Fase 0 — Setup | 30 min |
| Fase 1 — Cerebras API | 1 hora |
| Fase 2 — Interfaz principal | 2–3 horas |
| Fase 3 — Landing page | 1 hora |
| Fase 4 — Deploy | 45 min |
| **Total** | **~6 horas** |

---

## Posibles Extensiones Futuras

- **Historial local** — Guardar las últimas 10 adaptaciones en `localStorage`
- **Exportar a PDF** — Con estilos apropiados para imprimir y repartir en clase
- **Modo audio** — Text-to-speech del resultado adaptado (Web Speech API)
- **Sugerencias de actividades** — La IA sugiere actividades complementarias al texto
- **Multi-idioma** — Adaptar textos en inglés para clases de inglés
- **Compartir resultado** — URL única con el resultado (requeriría DB)

---

*Plan generado para EduAdapta · Proyecto de impacto social educativo*
