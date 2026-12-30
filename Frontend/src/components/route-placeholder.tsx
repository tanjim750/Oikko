export function RoutePlaceholder({ title, description }: { title: string; description?: string }) {
  return (
    <main className="mx-auto flex min-h-[60vh] w-full max-w-5xl flex-col justify-center px-6 py-16">
      <p className="text-sm font-medium uppercase tracking-[0.18em] text-emerald-700">ঐক্য</p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl">{title}</h1>
      {description ? <p className="mt-4 max-w-2xl text-base leading-7 text-zinc-600">{description}</p> : null}
    </main>
  );
}
