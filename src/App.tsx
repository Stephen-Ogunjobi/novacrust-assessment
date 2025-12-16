import { useState } from "react";
import CheckoutForm from "./pages/CheckoutForm";
import TransactionSuccess from "./pages/TransactionSuccess";

function App() {
  const [currentScreen, setCurrentScreen] = useState<"checkout" | "success">(
    "checkout"
  );

  const handleSubmit = () => {
    setCurrentScreen("success");
  };

  const handleGoHome = () => {
    setCurrentScreen("checkout");
  };

  return (
    <div className="min-h-screen bg-white">
      {currentScreen === "checkout" ? (
        <CheckoutForm onSubmit={handleSubmit} />
      ) : (
        <TransactionSuccess onGoHome={handleGoHome} />
      )}
    </div>
  );
}

export default App;
