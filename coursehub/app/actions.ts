
"use server";

export type FormState = {
  success: boolean;
  message: string;
};

export async function registerCourse(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const name = String(formData.get("name") || "").trim();
  const email = String(formData.get("email") || "").trim();
  const course = String(formData.get("course") || "").trim();

  if (!name || !email || !course) {
    return {
      success: false,
      message: "Заповніть усі обов'язкові поля!",
    };
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailPattern.test(email)) {
    return {
      success: false,
      message: "Введіть правильну email-адресу!",
    };
  }

  return {
    success: true,
    message: `Вітаємо, ${name}! Ви успішно зареєструвалися на курс "${course}".`,
  };
}
