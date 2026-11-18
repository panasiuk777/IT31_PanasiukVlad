
"use client";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="card">
      <h2>Сталася помилка!</h2>
      <p>Не вдалося завантажити каталог курсів.</p>
      <button className="btn" onClick={() => reset()}>
        Спробувати ще раз
      </button>
    </div>
  );
}
