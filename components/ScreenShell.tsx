import { ReactNode } from 'react';

type ScreenShellProps = {
  title: string;
  subtitle: string;
  children: ReactNode;
};

export function ScreenShell({ title, subtitle, children }: ScreenShellProps) {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-md flex-col px-5 py-8">
      <header className="mb-6">
        <p className="text-sm font-medium uppercase tracking-[0.18em] text-rosewood/70">Yarn Whisperer</p>
        <h1 className="mt-2 text-3xl font-semibold text-rosewood">{title}</h1>
        <p className="mt-2 text-sm leading-relaxed text-stone-700">{subtitle}</p>
      </header>
      <section className="rounded-3xl bg-white/80 p-5 shadow-soft backdrop-blur-sm">{children}</section>
    </main>
  );
}
