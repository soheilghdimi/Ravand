const skeletonRows = Array.from({ length: 5 });

export default function Loading() {
  return (
    <div
      role="status"
      aria-label="در حال بارگذاری صفحه"
      aria-busy="true"
      className="mx-auto w-full max-w-7xl animate-pulse space-y-6 p-4 pb-24 sm:p-7 lg:pb-8"
    >
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="space-y-2">
          <div className="h-7 w-36 rounded-lg bg-slate-200" />
          <div className="h-3 w-64 max-w-full rounded bg-slate-100" />
        </div>
        <div className="h-10 w-32 rounded-xl bg-slate-200" />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <div key={index} className="rounded-2xl border border-border bg-white p-5">
            <div className="h-3 w-24 rounded bg-slate-100" />
            <div className="mt-5 h-7 w-32 rounded bg-slate-200" />
            <div className="mt-3 h-2 w-20 rounded bg-slate-100" />
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-border bg-white p-5 sm:p-6">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div className="h-5 w-36 rounded bg-slate-200" />
          <div className="h-10 w-52 rounded-xl bg-slate-100" />
        </div>
        <div className="space-y-3">
          {skeletonRows.map((_, index) => (
            <div key={index} className="grid grid-cols-4 gap-3 border-b border-slate-100 py-4 last:border-0">
              <div className="h-4 w-full rounded bg-slate-100" />
              <div className="h-4 w-4/5 rounded bg-slate-100" />
              <div className="h-4 w-3/5 rounded bg-slate-100" />
              <div className="h-4 w-2/3 rounded bg-slate-100" />
            </div>
          ))}
        </div>
      </div>
      <span className="sr-only">در حال بارگذاری…</span>
    </div>
  );
}
