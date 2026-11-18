
import RequestForm from "../components/RequestForm";

export default function FormPage() {
  return (
    <section>
      <h1 className="section-title">
        Реєстрація на онлайн-курс
      </h1>

      <div className="card">
        <p>
          Заповніть форму, щоб зареєструватися на обраний курс.
        </p>

        <RequestForm />
      </div>
    </section>
  );
}
