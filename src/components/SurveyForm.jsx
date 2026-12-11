import MovieList from "./MovieList";
import TextField from "./TextField";
import { RefreshIcon, SendIcon } from "./Icons";

export default function SurveyForm({
  movies,
  values,
  errors,
  onFieldChange,
  onSubmit,
  onReset,
}) {
  return (
    <form className="space-y-5" onSubmit={onSubmit} noValidate>
      <TextField
        id="name"
        name="name"
        label="ชื่อ"
        required
        placeholder="กรุณากรอกชื่อของคุณ"
        value={values.name}
        error={errors.name}
        onChange={onFieldChange}
      />
      <TextField
        id="email"
        name="email"
        type="email"
        label="อีเมล"
        required
        placeholder="example@email.com"
        autoComplete="email"
        value={values.email}
        error={errors.email}
        onChange={onFieldChange}
      />
      <MovieList
        movies={movies}
        value={values.movie}
        error={errors.movie}
        onChange={onFieldChange}
      />
      <div className="pt-6">
        <TextField
          id="comment"
          name="comment"
          label="ความคิดเห็นเกี่ยวกับหนัง"
          multiline
          placeholder="พิมพ์ความคิดเห็นของคุณที่นี่..."
          value={values.comment}
          onChange={onFieldChange}
        />
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm text-gray-800 hover:bg-gray-50 dark:border-slate-600 dark:bg-slate-800 dark:text-gray-100 dark:hover:bg-slate-700"
        >
          <RefreshIcon />
          รีเซ็ต
        </button>
        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-lg bg-violet-600 px-4 py-2 text-sm font-medium text-white hover:bg-violet-700"
        >
          <SendIcon />
          ส่งแบบสำรวจ
        </button>
      </div>
    </form>
  );
}
