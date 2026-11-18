
"use client";

import { useState } from "react";

type Course = {
  id: number;
  title: string;
  body: string;
};

export default function Filter({
  courses,
}: {
  courses: Course[];
}) {
  const [search, setSearch] = useState("");

  const filteredCourses = courses.filter((course) =>
    course.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <input
        className="search"
        type="text"
        placeholder="Пошук курсів..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <p>Знайдено курсів: {filteredCourses.length}</p>

      {filteredCourses.map((course) => (
        <article className="card" key={course.id}>
          <h2>{course.title}</h2>
          <p>{course.body}</p>
        </article>
      ))}

      {filteredCourses.length === 0 && (
        <p>Курсів за вашим запитом не знайдено.</p>
      )}
    </div>
  );
}
