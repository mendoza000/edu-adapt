import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { NIVELES, type NivelEducativo } from "@/types/adaptar";

const NIVEL_COLOR: Record<NivelEducativo, string> = {
  "primaria-baja": "bg-gold/15 text-gold",
  "primaria-alta": "bg-gold/15 text-gold",
  secundaria: "bg-sage/15 text-sage",
  dificultades: "bg-sage/15 text-sage",
};

export function LevelBadge({
  nivel,
  className,
}: {
  nivel: NivelEducativo;
  className?: string;
}) {
  const { label, rango } = NIVELES[nivel];
  return (
    <Badge
      variant="outline"
      className={cn("border-transparent", NIVEL_COLOR[nivel], className)}
    >
      {label} · {rango}
    </Badge>
  );
}
