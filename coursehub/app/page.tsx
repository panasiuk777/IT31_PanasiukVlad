
import Link from "next/link";

export default function Home() {
  return (
    <section className="hero">
      <h1>Ласкаво просимо до CourseHub!</h1>

      <p>
        Відкривай нові можливості разом із нашими онлайн-курсами.
        Обирай цікаві теми, навчайся та розвивай свої навички.
      </p>

      <Link href="/catalog" className="btn">
        Переглянути курси
      </Link>
    </section>
  );
}
