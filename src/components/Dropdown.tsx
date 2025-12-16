import { useState } from "react";

interface Option {
  id: string;
  name: string;
  icon: string;
}

interface DropdownProps {
  label: string;
  placeholder: string;
  options: Option[];
  value: Option | null;
  onChange: (option: Option) => void;
  error?: string;
}

export default function Dropdown({
  label,
  placeholder,
  options,
  value,
  onChange,
  error,
}: DropdownProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="mb-4">
      <label className="text-sm font-medium text-gray-700 mb-2 block">
        {label}
      </label>
      <div className="relative">
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className={`w-full flex items-center justify-between border rounded-2xl px-4 py-3.5 text-left hover:bg-gray-50 ${
            error ? "border-red-400" : "border-gray-200"
          }`}
        >
          {value ? (
            <div className="flex items-center gap-3">
              <span>{value.icon}</span>
              <span className="text-sm">{value.name}</span>
            </div>
          ) : (
            <span className="text-gray-400 text-sm">{placeholder}</span>
          )}
          <svg
            className={`w-4 h-4 text-gray-400 transition-transform ${
              isOpen ? "rotate-180" : ""
            }`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </button>

        {isOpen && (
          <div className="absolute left-0 right-0 top-full mt-2 bg-white border border-gray-200 rounded-xl shadow-lg z-10">
            {options.map((option) => (
                <button
                  type="button"
                  key={option.id}
                  onClick={() => {
                    onChange(option);
                    setIsOpen(false);
                  }}
                  className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 text-left"
                >
                  <span className="text-lg">{option.icon}</span>
                  <span className="text-sm">{option.name}</span>
                </button>
            ))}
          </div>
        )}
      </div>
      {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
    </div>
  );
}

