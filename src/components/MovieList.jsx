import RadioGroup from "./RadioGroup";

export default function MovieList({ movies, value, onChange, error }) {
  const errorId = error ? "movie-error" : undefined;
  const options = movies.map((movie) => ({
    value: movie.title,
    title: movie.title,
    year: movie.year,
    director: movie.director,
  }));

  return (
    <fieldset className="m-0 min-w-0 border-0 p-0" aria-describedby={errorId}>
      <legend className="mb-3 text-sm font-medium text-gray-900 dark:text-gray-100">
        เลือกหนังที่คุณชอบ
        <span className="text-red-500"> *</span>
      </legend>
      <div className={error ? "rounded-lg border border-red-400 p-3" : undefined}>
        <RadioGroup
          name="movie"
          options={options}
          value={value}
          onChange={onChange}
          renderOption={(option) => (
            <>
              <span className="font-semibold text-gray-900 dark:text-gray-100">
                {option.title} ({option.year})
              </span>
              <span className="mt-0.5 block font-normal text-gray-500 dark:text-gray-400">
                Director: {option.director}
              </span>
            </>
          )}
        />
      </div>
      {error ? (
        <p id={errorId} className="mt-1.5 text-sm text-red-500">
          {error}
        </p>
      ) : null}
    </fieldset>
  );
}
