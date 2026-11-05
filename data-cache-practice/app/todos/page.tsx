
type Todo = {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
};

export default async function TodosPage() {
  const res = await fetch(
    "https://jsonplaceholder.typicode.com/todos?_limit=10",
    { next: { revalidate: 60 } }
  );

  if (!res.ok) {
    throw new Error("Помилка завантаження завдань");
  }

  const todos: Todo[] = await res.json();

  return (
    <main className="min-h-screen bg-gray-100 p-8">
      <div className="mx-auto max-w-3xl">
        <h1 className="mb-6 text-3xl font-bold text-gray-800">
          Список завдань
        </h1>

        <div className="space-y-4">
          {todos.map((todo) => (
            <article
              key={todo.id}
              className="rounded-lg bg-white p-5 shadow"
            >
              <h2 className="mb-2 text-lg font-semibold text-gray-800">
                {todo.id}. {todo.title}
              </h2>

              <p
                className={
                  todo.completed
                    ? "font-medium text-green-600"
                    : "font-medium text-red-600"
                }
              >
                Статус:{" "}
                {todo.completed ? "Виконано" : "Не виконано"}
              </p>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
