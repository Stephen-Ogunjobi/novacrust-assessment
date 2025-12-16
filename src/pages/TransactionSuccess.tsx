import { useState } from "react";
import logo from "../assets/novacrust-logo.webp";

interface TransactionSuccessProps {
  onGoHome: () => void;
}

export default function TransactionSuccess({
  onGoHome,
}: TransactionSuccessProps) {
  const [copied, setCopied] = useState(false);
  const transactionId = "NC123456789";

  const handleCopy = () => {
    navigator.clipboard.writeText(transactionId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-full max-w-xl mx-auto px-6 py-12 text-center">
      <div className="flex items-center justify-center mb-16">
        <img src={logo} alt="Novacrust" className="h-8" />
      </div>

      <div className="flex justify-center mb-6">
        <div className="w-20 h-20 bg-[#2d7a5f] rounded-full flex items-center justify-center">
          <svg
            className="w-10 h-10 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={3}
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>
      </div>

      <h1 className="text-2xl font-semibold text-gray-900 mb-2">
        Your transaction is processing.
      </h1>
      <p className="text-gray-500 mb-10">
        The recipient will receive it shortly.
      </p>

      <div className="bg-gray-50 rounded-2xl p-4 flex items-center justify-between mb-10">
        <span className="text-gray-500 text-sm">Transaction ID</span>
        <div className="flex items-center gap-2">
          <span className="font-medium text-gray-900">{transactionId}</span>
          <button
            onClick={handleCopy}
            className="text-gray-400 hover:text-gray-600 transition-colors"
            title={copied ? "Copied!" : "Copy to clipboard"}
          >
            {copied ? (
              <svg
                className="w-5 h-5 text-green-500"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            ) : (
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                />
              </svg>
            )}
          </button>
        </div>
      </div>

      <button
        onClick={onGoHome}
        className="text-[#1a3a32] font-medium hover:underline"
      >
        Go back to home
      </button>
    </div>
  );
}
