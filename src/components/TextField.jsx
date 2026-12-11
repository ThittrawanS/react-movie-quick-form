export default function TextField({
  id,
  label,
  required = false,
  error,
  multiline = false,
  ...fieldProps
}) {
  const errorId = error ? `${id}-error` : undefined;
  const controlClassName = [
    "w-full rounded-lg border bg-white px-3 py-2.5 text-sm text-gray-900 outline-none placeholder:text-gray-400 dark:bg-slate-800 dark:text-gray-100 dark:placeholder:text-gray-500",
    error
      ? "border-red-400 focus:ring-2 focus:ring-red-100 dark:focus:ring-red-900"
      : "border-gray-300 focus:border-violet-400 focus:ring-2 focus:ring-violet-100 dark:border-slate-600 dark:focus:ring-violet-900",
  ].join(" ");

  const sharedProps = {
    id,
    "aria-invalid": Boolean(error) || undefined,
    "aria-describedby": errorId,
    required,
    ...fieldProps,
  };

  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-gray-900 dark:text-gray-100">
        {label}
        {required ? <span className="text-red-500"> *</span> : null}
      </label>
      {multiline ? (
        <textarea
          {...sharedProps}
          rows={fieldProps.rows ?? 4}
          className={`${controlClassName} min-h-28 resize-y`}
        />
      ) : (
        <input {...sharedProps} className={controlClassName} />
      )}
      {error ? (
        <p id={errorId} className="mt-1.5 text-sm text-red-500">
          {error}
        </p>
      ) : null}
    </div>
  );
}
