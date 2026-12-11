import { useState } from "react";
import ThemeToggle from "./components/ThemeToggle";
import movies from "./constants/movies";
import SurveyForm from "./components/SurveyForm";
import SurveySummary from "./components/SurveySummary";
import { FilmIcon } from "./components/Icons";
import { validateSurvey } from "./utils/validation";

const emptyForm = {
  name: "",
  email: "",
  movie: "",
  comment: "",
};

function App() {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [submission, setSubmission] = useState(null);

  function handleFieldChange(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  function handleReset() {
    setForm(emptyForm);
    setErrors({});
  }

  function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validateSurvey(form);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    setSubmission({
      name: form.name.trim(),
      email: form.email.trim(),
      movie: form.movie,
      comment: form.comment.trim(),
    });
  }

  function handleRestart() {
    setForm(emptyForm);
    setErrors({});
    setSubmission(null);
  }

  return (
    <main className="w-full max-w-[440px]">
      <section className="overflow-hidden rounded-xl bg-white shadow-[0_10px_40px_rgba(15,23,42,0.08)] dark:bg-slate-900 dark:shadow-[0_10px_40px_rgba(0,0,0,0.35)]">
        <header className="flex items-center gap-2.5 bg-gradient-to-r from-violet-700 to-violet-500 px-6 py-4 text-white">
          <FilmIcon />
          <h1 className="text-xl font-semibold tracking-tight">Movie Survey</h1>
          <div className="ml-auto">
            <ThemeToggle />
          </div>
        </header>
        <div className="px-6 py-6">
          {submission ? (
            <SurveySummary submission={submission} onRestart={handleRestart} />
          ) : (
            <SurveyForm
              movies={movies}
              values={form}
              errors={errors}
              onFieldChange={handleFieldChange}
              onSubmit={handleSubmit}
              onReset={handleReset}
            />
          )}
        </div>
      </section>
    </main>
  );
}

export default App;
