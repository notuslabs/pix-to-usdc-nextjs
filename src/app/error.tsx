"use client";

export default function Error({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <main className="mx-auto flex max-w-xl flex-col gap-3 px-4 py-10">
      <h1 className="text-lg font-semibold">Something failed</h1>
      <p className="text-sm text-red-700">{error.message}</p>
      <button className="self-start rounded border px-3 py-1 text-sm" onClick={reset}>
        Try again
      </button>
    </main>
  );
}
