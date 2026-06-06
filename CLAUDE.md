@AGENTS.md

# EduAdapta

Herramienta web para que profesores peguen un texto y obtengan una versión adaptada al nivel de sus estudiantes (más preguntas de comprensión y conceptos clave), usando la API gratuita de Cerebras. El plan de producto completo vive en `plan.md`.

> `plan.md` es la VISIÓN del producto, no el estado del código. Fue escrito asumiendo un stack distinto al instalado. Donde el plan y este archivo difieran, manda este archivo y el código real.

## Stack real (verificado, no el del plan)

- **Next.js 16.2.7** (App Router) — NO es Next 14. Tiene breaking changes vs. lo que cualquier IA tiene entrenado: leé `node_modules/next/dist/docs/` antes de tocar APIs de Next.
- **React 19.2.4** con **React Compiler activado** (`next.config.ts → reactCompiler: true`). No agregues `useMemo`/`useCallback` defensivos: el compiler memoiza por vos.
- **Tailwind CSS v4** — config CSS-first vía `@import "tailwindcss"` y `@theme inline` en `src/app/globals.css`. **NO existe `tailwind.config.ts`** ni lo crees; los tokens de diseño van en `@theme`.
- **Biome 2.2.0** para lint y format (NO ESLint ni Prettier). Dominios `next` y `react` activos.
- **Bun** como package manager (`bun.lock`). Usá `bun`/`bunx`, no `npm`/`npx`.
- **TypeScript** strict, alias `@/*` → `./src/*`.

## Estructura

- Código de app en **`src/app/`** (NO en `app/` en la raíz, como dice el plan).
- Según el plan, lo nuevo va así: `src/lib/` (cerebras + prompts), `src/types/`, `src/components/`.
- Aún no instalado: shadcn/ui, `lucide-react`, `@cerebras/cerebras_cloud_sdk`. Instalalos con `bun add` cuando arranque la Fase 0/1.

## Comandos

```bash
bun dev        # servidor de desarrollo
bun run build  # build de producción
bun run lint   # biome check
bun run format # biome format --write
```

## Reglas del proyecto

- **No corras `bun run build`** después de cambios salvo que se pida explícitamente.
- Antes de escribir código que use APIs de Next.js, leé la guía relevante en `node_modules/next/dist/docs/` (`01-app`, `03-architecture`, etc.) y respetá los avisos de deprecación.
- `CEREBRAS_API_KEY` va en `.env.local` (gitignored). Las llamadas a Cerebras viven solo en código server-side (`route.ts` / `src/lib/`), nunca en el cliente.
- Modelo Cerebras: **`gpt-oss-120b`** (verificado, en uso). El `llama-3.3-70b` del plan NO existe en esta cuenta — la key solo tiene acceso a `gpt-oss-120b` y `zai-glm-4.7` (confirmado vía `client.models.list()`). El modelo se configura en `src/lib/cerebras.ts`.
- La respuesta de la IA debe ser JSON estructurado (`textoAdaptado`, `preguntas`, `conceptosClave`) — ver tipos en `plan.md`.
