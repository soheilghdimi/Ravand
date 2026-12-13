"use client";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="mx-auto flex min-h-[50vh] max-w-xl flex-col items-center justify-center px-5 py-16 text-center">
      <div className="mb-4 flex size-14 items-center justify-center rounded-2xl bg-rose-50 text-rose-600">
        <span className="text-2xl font-bold">!</span>
      </div>
      <h1 className="text-lg font-bold text-slate-800">
        بارگذاری این بخش با مشکل مواجه شد
      </h1>
      <p className="mt-2 text-sm leading-7 text-slate-500">
        ممکن است دسترسی به اطلاعات موقتاً برقرار نباشد. دوباره تلاش کنید.
      </p>
      {error.digest ? (
        <p className="mt-2 text-[10px] text-slate-400">
          شناسه خطا: {error.digest}
        </p>
      ) : null}
      <button
        type="button"
        onClick={() => reset()}
        className="mt-6 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:bg-primary-strong"
      >
        تلاش دوباره
      </button>
    </main>
  );
}
