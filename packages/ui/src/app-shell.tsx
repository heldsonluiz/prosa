import type { ReactNode } from "react";

type AppShellProps = {
  title: string;
  children: ReactNode;
};

// Só apresentação: este componente não conhece sessão, papéis ou banco de dados.
export function AppShell({ title, children }: AppShellProps) {
  return (
    <div className="min-h-dvh bg-stone-50 text-stone-950">
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-10 focus:rounded focus:bg-white focus:p-3 focus:outline-2 focus:outline-offset-2 focus:outline-cyan-900"
      >
        Pular para o conteúdo
      </a>
      <header className="border-b border-stone-200 bg-white">
        <div className="mx-auto flex max-w-5xl items-center gap-3 px-5 py-5">
          <a
            href="/"
            aria-label="Prosa — início"
            className="text-xl font-semibold tracking-tight focus-visible:rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-900"
          >
            Prosa
          </a>
          <span aria-hidden="true" className="text-stone-300">
            /
          </span>
          <span className="text-stone-700">{title}</span>
        </div>
      </header>
      <main
        id="conteudo"
        tabIndex={-1}
        className="mx-auto max-w-5xl px-5 py-12 focus:outline-none"
      >
        {children}
      </main>
    </div>
  );
}
