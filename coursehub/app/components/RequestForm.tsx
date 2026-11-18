
"use client";

import { useActionState } from "react";
import { registerCourse, type FormState } from "../actions";

const initialState: FormState = {
  success: false,
  message: "",
};

export default function RequestForm() {
  const [state, formAction, pending] = useActionState(
    registerCourse,
    initialState
  );

  return (
    <div>
      <form action={formAction} className="form">
        <label>Ваше ім'я:</label>
        <input
          type="text"
          name="name"
          placeholder="Введіть ім'я"
          required
        />

        <label>Email:</label>
        <input
          type="email"
          name="email"
          placeholder="example@gmail.com"
          required
        />

        <label>Назва курсу:</label>
        <input
          type="text"
          name="course"
          placeholder="Введіть назву курсу"
          required
        />

        <button className="btn" type="submit" disabled={pending}>
          {pending ? "Надсилання..." : "Зареєструватися"}
        </button>
      </form>

      {state.message && (
        <p className={state.success ? "success" : "error-message"}>
          {state.message}
        </p>
      )}
    </div>
  );
}

