import Link from "next/link";
import { Button } from "@/components/ui/button";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-parchment/85 backdrop-blur supports-[backdrop-filter]:bg-parchment/70">
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-6 py-4">
        <Link
          href="/"
          className="font-heading text-xl font-semibold tracking-tight text-ink transition-opacity hover:opacity-80"
        >
          📚 EduAdapta
        </Link>
        <Button asChild size="lg">
          <Link href="/adaptar">Comenzar</Link>
        </Button>
      </div>
    </header>
  );
}
