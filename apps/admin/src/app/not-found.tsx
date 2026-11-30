import Link from "next/link";
import { AppShell } from "@prosa/ui";

export default function NotFound() {
  return (
    <AppShell title="Admin">
      <h1 className="text-3xl font-semibold">Página não encontrada</h1>
      <p className="mt-4 text-lg text-stone-700">
        O endereço pode ter mudado ou não estar disponível.
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex min-h-11 items-center rounded-md bg-cyan-900 px-4 py-2 font-semibold text-white hover:bg-cyan-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-900"
      >
        Voltar ao início
      </Link>
    </AppShell>
  );
}
