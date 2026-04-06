interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  options: Array<{ value: string; label: string }>;
}

export function Select({ label, error, id, options, ...props }: SelectProps) {
  return (
    <div className="space-y-2">
      {label && (
        <label htmlFor={id} className="block text-sm font-semibold text-slate-300">
          {label}
        </label>
      )}
      <select
        id={id}
        className={`w-full px-4 py-2.5 bg-slate-700 border-2 rounded-lg transition-all duration-200 text-white ${
          error
            ? "border-red-500 focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:border-red-500"
            : "border-slate-600 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500"
        }`}
        {...props}
      >
        <option value="" className="bg-slate-700">
          Select an option
        </option>
        {options.map((option) => (
          <option key={option.value} value={option.value} className="bg-slate-700">
            {option.label}
          </option>
        ))}
      </select>
      {error && (
        <div className="flex items-center space-x-2">
          <svg
            className="w-4 h-4 text-red-500"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path
              fillRule="evenodd"
              d="M18.101 12.93l-.9-1.465A5.5 5.5 0 1 0 5.64 5.757l1.464.9A7 7 0 1 1 18.1 12.93z"
            />
          </svg>
          <p className="text-sm text-red-500">{error}</p>
        </div>
      )}
    </div>
  );
}
