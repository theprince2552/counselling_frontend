export const InputField = ({
  label,
  error,
  className = "",
  selectOptions,
  ...props
}) => {
  const isSelect = Array.isArray(selectOptions);

  return (
    <label className={`block space-y-2 ${className}`}>
      <span className="text-sm font-medium text-slate-200">{label}</span>
      {isSelect ? (
        <select
          className="w-full rounded-2xl border border-slate-700/80 bg-slate-950/60 px-4 py-3 text-slate-100 outline-none transition placeholder:text-slate-500 focus:border-sky-400 focus:ring-2 focus:ring-sky-400/30"
          {...props}
        >
          {selectOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      ) : (
        <input
          className="w-full rounded-2xl border border-slate-700/80 bg-slate-950/60 px-4 py-3 text-slate-100 outline-none transition placeholder:text-slate-500 focus:border-sky-400 focus:ring-2 focus:ring-sky-400/30"
          {...props}
        />
      )}
      {error ? <p className="text-sm text-rose-300">{error}</p> : null}
    </label>
  );
};
