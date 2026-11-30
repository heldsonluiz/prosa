import { AppShell } from "@prosa/ui";

export default function Page() {
  return (
    <AppShell title="Admin">
      <h1 className="max-w-2xl text-3xl font-semibold leading-tight sm:text-4xl">
        Prepare o conteúdo e organize a experiência do seu evento.
      </h1>
      <p className="mt-5 max-w-xl text-lg leading-relaxed text-stone-700">
        Estamos preparando este espaço. Em breve, você encontrará aqui os
        recursos do Prosa Admin.
      </p>
    </AppShell>
  );
}
