export default function RadioGroup({
  name,
  options,
  value,
  onChange,
  renderOption,
}) {
  return (
    <div className="flex flex-col gap-4">
      {options.map((option) => (
        <label
          key={option.value}
          className="flex cursor-pointer items-start gap-3"
        >
          <input
            type="radio"
            name={name}
            value={option.value}
            checked={value === option.value}
            onChange={onChange}
            className="mt-1 h-4 w-4 accent-neutral-900"
          />
          <span className="min-w-0 text-sm leading-5">{renderOption(option)}</span>
        </label>
      ))}
    </div>
  );
}
