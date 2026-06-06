export function Footer() {
  return (
    <footer className="border-t border-border/70 bg-parchment">
      <div className="mx-auto flex w-full max-w-5xl flex-col items-center gap-2 px-6 py-10 text-center">
        <p className="font-heading text-base text-ink">
          Hecho con ❤️ para maestros
        </p>
        <p className="text-sm text-muted-foreground">
          Adaptaciones generadas con Cerebras AI. Gratis, sin configuración.
        </p>
      </div>
    </footer>
  );
}
