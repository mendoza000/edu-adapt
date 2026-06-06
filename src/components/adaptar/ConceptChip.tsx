"use client";

import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import type { ConceptoClave } from "@/types/adaptar";

export function ConceptChip({ concepto }: { concepto: ConceptoClave }) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <button
          type="button"
          className="inline-flex cursor-help items-center rounded-full border border-sage/30 bg-sage/10 px-3 py-1 text-sm font-medium text-sage transition-colors hover:bg-sage/20 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-sage/40"
        >
          {concepto.termino}
        </button>
      </TooltipTrigger>
      <TooltipContent className="max-w-xs text-center leading-snug">
        {concepto.definicion}
      </TooltipContent>
    </Tooltip>
  );
}
