import { useState } from "react";
import CurrencyInput from "../components/CurrencyInput";
import Dropdown from "../components/Dropdown";
import {
  cryptoOptions,
  fiatOptions,
  walletOptions,
  bankOptions,
} from "../constants/options";

interface CheckoutFormProps {
  onSubmit: () => void;
}

type TabType = "crypto-to-cash" | "cash-to-crypto" | "crypto-to-fiat";

interface FormErrors {
  payAmount?: string;
  receiveAmount?: string;
  wallet?: string;
  bank?: string;
}

export default function CheckoutForm({ onSubmit }: CheckoutFormProps) {
  const [activeTab, setActiveTab] = useState<TabType>("crypto-to-cash");
  const [payAmount, setPayAmount] = useState("1.00");
  const [receiveAmount, setReceiveAmount] = useState("1.00");
  const [selectedCrypto, setSelectedCrypto] = useState(cryptoOptions[0]);
  const [selectedFiat, setSelectedFiat] = useState(fiatOptions[0]);
  const [selectedWallet, setSelectedWallet] = useState<
    (typeof walletOptions)[0] | null
  >(null);
  const [selectedBank, setSelectedBank] = useState<
    (typeof bankOptions)[0] | null
  >(null);

  const [errors, setErrors] = useState<FormErrors>({});
  const [isLoading, setIsLoading] = useState(false);
  const [submitError, setSubmitError] = useState("");

  //form validation logics
  const validateForm = () => {
    const newErrors: FormErrors = {};

    if (!payAmount || parseFloat(payAmount) <= 0) {
      newErrors.payAmount = "Please enter a valid amount";
    }

    if (!receiveAmount || parseFloat(receiveAmount) <= 0) {
      newErrors.receiveAmount = "Please enter a valid amount";
    }

    if (!selectedWallet) {
      newErrors.wallet = "Please select a wallet";
    }

    if (!selectedBank) {
      newErrors.bank = "Please select a bank account";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  //submit button for conversion
  const handleSubmit = async () => {
    setSubmitError("");

    if (!validateForm()) {
      return;
    }

    setIsLoading(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      onSubmit();
    } catch {
      setSubmitError("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full max-w-xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <div className="flex justify-center mb-8">
        <div className="inline-flex bg-gray-100 rounded-full p-1">
          <button
            onClick={() => setActiveTab("crypto-to-cash")}
            className={`px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium transition-colors whitespace-nowrap ${
              activeTab === "crypto-to-cash"
                ? "bg-[#1a3a32] text-white"
                : "text-gray-600 hover:text-gray-800"
            }`}
          >
            Crypto to cash
          </button>
          <button
            onClick={() => setActiveTab("cash-to-crypto")}
            className={`px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium transition-colors whitespace-nowrap ${
              activeTab === "cash-to-crypto"
                ? "bg-[#1a3a32] text-white"
                : "text-gray-600 hover:text-gray-800"
            }`}
          >
            Cash to crypto
          </button>
          <button
            onClick={() => setActiveTab("crypto-to-fiat")}
            className={`px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium transition-colors whitespace-nowrap ${
              activeTab === "crypto-to-fiat"
                ? "bg-[#1a3a32] text-white"
                : "text-gray-600 hover:text-gray-800"
            }`}
          >
            Crypto to fiat loan
          </button>
        </div>
      </div>

      <div className="mb-4">
        <CurrencyInput
          label="You pay"
          amount={payAmount}
          onAmountChange={setPayAmount}
          currency={selectedCrypto}
          onCurrencyChange={setSelectedCrypto}
          currencyOptions={cryptoOptions}
          searchable
          error={errors.payAmount}
        />
      </div>

      <div className="mb-8">
        <CurrencyInput
          label="You receive"
          amount={receiveAmount}
          onAmountChange={setReceiveAmount}
          currency={selectedFiat}
          onCurrencyChange={setSelectedFiat}
          currencyOptions={fiatOptions}
          error={errors.receiveAmount}
        />
      </div>

      <Dropdown
        label="Pay from"
        placeholder="Select an option"
        options={walletOptions}
        value={selectedWallet}
        onChange={setSelectedWallet}
        error={errors.wallet}
      />

      <div className="mb-8">
        <Dropdown
          label="Pay to"
          placeholder="Select an option"
          options={bankOptions}
          value={selectedBank}
          onChange={setSelectedBank}
          error={errors.bank}
        />
      </div>

      {submitError && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-red-600 text-sm">{submitError}</p>
        </div>
      )}

      <button
        onClick={handleSubmit}
        disabled={isLoading}
        className="w-full bg-[#1a3a32] text-white py-4 rounded-full font-medium hover:bg-[#15302a] transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
      >
        {isLoading ? (
          <>
            <svg
              className="animate-spin h-5 w-5 text-white"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              ></circle>
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              ></path>
            </svg>
            Converting...
          </>
        ) : (
          "Convert now"
        )}
      </button>
    </div>
  );
}
