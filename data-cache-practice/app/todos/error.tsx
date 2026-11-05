
"use client";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="p-8 text-center">
      <h2 className="mb-4 text-xl font-bold text-red-600">
        Не вдалося отримати дані!
      </h2>

      <p className="mb-4">{error.message}</p>

      <button
        onClick={() => reset()}
        className="rounded bg-blue-600 px-5 py-2 text-white"
      >
        Спробувати ще раз
      </button>
    </main>
  );
}
