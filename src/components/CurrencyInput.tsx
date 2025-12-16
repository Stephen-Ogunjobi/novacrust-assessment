import { useState } from "react";

interface CurrencyOption {
  id: string;
  name: string;
  icon: string;
}

interface CurrencyInputProps {
  label: string;
  amount: string;
  onAmountChange: (value: string) => void;
  currency: CurrencyOption;
  onCurrencyChange: (option: CurrencyOption) => void;
  currencyOptions: CurrencyOption[];
  searchable?: boolean;
  error?: string;
}

export default function CurrencyInput({
  label,
  amount,
  onAmountChange,
  currency,
  onCurrencyChange,
  currencyOptions,
  searchable = false,
  error,
}: CurrencyInputProps) {
  const [showDropdown, setShowDropdown] = useState(false);
  const [search, setSearch] = useState("");

  const filteredOptions = searchable
    ? currencyOptions.filter((c) =>
        c.name.toLowerCase().includes(search.toLowerCase())
      )
    : currencyOptions;

  return (
    <div className={`border rounded-2xl p-4 ${error ? "border-red-400" : "border-gray-200"}`}>
      <label className="text-sm text-gray-500 mb-1 block">{label}</label>
      <div className="flex items-center justify-between">
        <input
          type="text"
          value={amount}
          onChange={(e) => onAmountChange(e.target.value)}
          className="text-2xl font-semibold w-full outline-none bg-transparent"
        />
        <div className="relative">
          <button
            type="button"
            onClick={() => setShowDropdown(!showDropdown)}
            className="flex items-center gap-2 border border-gray-200 rounded-full px-3 py-1.5 text-sm hover:bg-gray-50"
          >
            <span>{currency.icon}</span>
            <span>{currency.name}</span>
            <svg
              className="w-4 h-4"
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

          {showDropdown && (
            <div className="absolute right-0 top-full mt-2 bg-white border border-gray-200 rounded-xl shadow-lg z-10 w-48">
              {searchable && (
                <div className="p-2">
                  <div className="flex items-center border border-gray-200 rounded-lg px-3 py-2">
                    <svg
                      className="w-4 h-4 text-gray-400 mr-2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                      />
                    </svg>
                    <input
                      type="text"
                      placeholder="Search"
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      className="outline-none text-sm w-full"
                    />
                  </div>
                </div>
              )}
              <div className="max-h-48 overflow-y-auto">
                {filteredOptions.map((option) => (
                  <button
                    type="button"
                    key={option.id}
                    onClick={() => {
                      onCurrencyChange(option);
                      setShowDropdown(false);
                      setSearch("");
                    }}
                    className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 text-left"
                  >
                    <span className="text-lg">{option.icon}</span>
                    <span className="text-sm">{option.name}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
      {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
    </div>
  );
}

