export default function LocaleLoading() {
  return (
    <div className="container-page py-16" aria-busy="true" aria-live="polite">
      <div className="h-3 w-24 animate-pulse rounded-full bg-elevated" />
      <div className="mt-5 h-10 w-2/3 max-w-xl animate-pulse rounded-2xl bg-elevated" />
      <div className="mt-3 h-4 w-1/2 max-w-md animate-pulse rounded-full bg-elevated" />
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <div key={index} className="surface-card h-56 animate-pulse bg-elevated/60" />
        ))}
      </div>
      <span className="sr-only">Loading…</span>
    </div>
  );
}
