import Filter from "../components/Filter";

type Course = {
  id: number;
  title: string;
  body: string;
};

export default async function CatalogPage() {
  const response = await fetch(
    "https://jsonplaceholder.typicode.com/posts",
    { next: { revalidate: 60 } }
  );

  if (!response.ok) {
    throw new Error("Не вдалося завантажити курси");
  }

  const courses: Course[] = await response.json();

  return (
    <section>
      <h1 className="section-title">Каталог онлайн-курсів</h1>
      <p>Обирай курс та починай навчання!</p>

      <Filter courses={courses} />
    </section>
  );
}
